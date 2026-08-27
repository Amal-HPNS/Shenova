import { NextResponse } from "next/server";
import { Resend } from "resend";
import Stripe from "stripe";
import {
  buildCustomerReceiptEmail,
  buildInternalPaymentConfirmedEmail,
} from "@/lib/payment-confirmation-email";
import { getStripeClient } from "@/lib/stripe";

// Needs the raw request body for signature verification (below) and
// the Node runtime for both the Stripe SDK and Resend.
export const runtime = "nodejs";

/**
 * Best-effort in-memory de-duplication of processed Stripe events.
 * Stripe can and does redeliver the same webhook event (retries on a
 * non-2xx response, or just its own at-least-once delivery model), so
 * without this a slow-but-eventually-successful handler could send
 * the customer's payment confirmation email twice. Same honest
 * caveat as the rate limiters elsewhere in this codebase: this Map is
 * per-instance, not distributed, so it's a real defense against the
 * common case (a quick retry landing on the same warm instance) but
 * not a guarantee against every possible redelivery pattern. A fully
 * robust guarantee would need a shared store — see the "Data storage"
 * discussion in the final report for why that wasn't added here.
 */
const processedEventIds = new Set<string>();
const MAX_TRACKED_EVENTS = 2000;

function rememberProcessed(eventId: string) {
  processedEventIds.add(eventId);
  if (processedEventIds.size > MAX_TRACKED_EVENTS) {
    // Cheap unbounded-growth guard — drop the oldest half. Exact LRU
    // ordering doesn't matter here; this only needs to bound memory.
    const toDrop = processedEventIds.size - MAX_TRACKED_EVENTS / 2;
    let i = 0;
    for (const id of processedEventIds) {
      if (i >= toDrop) break;
      processedEventIds.delete(id);
      i++;
    }
  }
}

function formatAmount(cents: number, currency: string): string {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency.toUpperCase(),
    }).format(cents / 100);
  } catch {
    return `$${(cents / 100).toFixed(2)}`;
  }
}

async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  // The one hard rule for this whole handler: a redirect to the
  // success URL is NEVER proof of payment on its own — only this
  // server-verified webhook, checked against Stripe's own
  // payment_status, is. See /start/success/page.tsx for the
  // corresponding rule on the redirect side.
  if (session.payment_status !== "paid") {
    console.warn(
      "[stripe-webhook] checkout.session.completed with payment_status:",
      session.payment_status
    );
    return;
  }

  const referenceId =
    session.metadata?.reference_id || session.client_reference_id || "UNKNOWN";
  const businessName = session.metadata?.business_name || "your project";
  const fullName = session.metadata?.full_name || "there";
  const packageLabel = session.metadata?.package_label || "SHENOVA Website";
  const careInterest = (session.metadata?.care_interest as "yes" | "maybe" | "no" | "") || "";
  const email = session.customer_details?.email || session.customer_email;
  const amountFormatted = formatAmount(
    session.amount_total ?? Number(session.metadata?.amount_cents ?? 0),
    session.currency ?? "usd"
  );

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.NOTIFICATION_TO_EMAIL;

  if (!apiKey || !from) {
    console.error("[stripe-webhook] Missing RESEND_API_KEY or RESEND_FROM_EMAIL — cannot send payment confirmation emails.");
    return;
  }

  const resend = new Resend(apiKey);

  if (email) {
    const receipt = buildCustomerReceiptEmail({
      fullName,
      email,
      businessName,
      packageLabel,
      amountFormatted,
      referenceId,
      careInterest,
    });
    const { error } = await resend.emails.send({
      from,
      to: email,
      subject: receipt.subject,
      html: receipt.html,
      text: receipt.text,
    });
    if (error) {
      console.error("[stripe-webhook] Customer receipt send failed:", error.name, error.message);
    }
  } else {
    console.error("[stripe-webhook] No customer email on session — could not send receipt.", referenceId);
  }

  if (to) {
    const internal = buildInternalPaymentConfirmedEmail({
      fullName,
      businessName,
      packageLabel,
      amountFormatted,
      referenceId,
    });
    const { error } = await resend.emails.send({
      from,
      to,
      subject: internal.subject,
      html: internal.html,
      text: internal.text,
    });
    if (error) {
      console.error("[stripe-webhook] Internal payment-confirmed send failed:", error.name, error.message);
    }
  }
}

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = request.headers.get("stripe-signature");

  if (!secret) {
    console.error("[stripe-webhook] STRIPE_WEBHOOK_SECRET is not configured.");
    return NextResponse.json({ error: "Webhook not configured." }, { status: 500 });
  }
  if (!signature) {
    return NextResponse.json({ error: "Missing signature." }, { status: 400 });
  }

  // Raw text, not parsed JSON — Stripe's signature is computed over
  // the exact raw bytes, so anything that re-serializes the body
  // first (even a semantically-identical JSON.stringify) would fail
  // verification.
  const rawBody = await request.text();

  let event: Stripe.Event;
  try {
    const stripe = getStripeClient();
    event = stripe.webhooks.constructEvent(rawBody, signature, secret);
  } catch (err) {
    console.error("[stripe-webhook] Signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  if (processedEventIds.has(event.id)) {
    // Already handled this exact event — acknowledge without
    // reprocessing so Stripe stops retrying, but don't re-send email.
    return NextResponse.json({ received: true, duplicate: true });
  }

  try {
    if (event.type === "checkout.session.completed") {
      await handleCheckoutCompleted(event.data.object as Stripe.Checkout.Session);
    }
    rememberProcessed(event.id);
  } catch (err) {
    // Returning a 500 here tells Stripe to retry delivery — correct
    // for a transient failure (e.g. Resend hiccup), since we have not
    // marked this event as processed.
    console.error("[stripe-webhook] Handler error:", err);
    return NextResponse.json({ error: "Handler error." }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
