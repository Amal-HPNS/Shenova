import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  isSuspiciouslyFast,
  validateInquiry,
  type InquiryData,
} from "@/lib/inquiry-validation";
import { buildInquiryNotificationEmail } from "@/lib/email/inquiry-notification-email";
import { generateReferenceId } from "@/lib/reference-id";
import { labelFor, PACKAGE_OPTIONS } from "@/lib/start-form";
import {
  buildLineItem,
  getSiteUrl,
  getStripeClient,
  isPayablePackage,
  PACKAGE_PRICES,
} from "@/lib/stripe";
import { buildPriceSnapshot, isPackageId } from "@/lib/pricing";

// DORMANT — not called from the public /start flow. See src/lib/stripe.ts's
// header comment. Preserved, working, for a future "approved project"
// payment stage.
//
// Stripe's SDK and Resend both need the Node.js runtime.
export const runtime = "nodejs";

const MAX_BODY_BYTES = 20_000;

// Same best-effort, single-instance in-memory limiter as
// /api/project-request — see that file for the full honest caveat
// about what this can and can't guarantee across serverless
// instances. Kept as an independent Map (not shared with the other
// route) since these are different endpoints with different abuse
// shapes — a burst here means someone hammering checkout creation,
// which is worth limiting on its own terms.
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  timestamps.push(now);
  requestLog.set(ip, timestamps);
  if (requestLog.size > 5000) {
    for (const [key, times] of requestLog) {
      if (times.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) {
        requestLog.delete(key);
      }
    }
  }
  return timestamps.length > RATE_LIMIT_MAX_REQUESTS;
}

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "unknown";
}

function jsonError(message: string, status: number) {
  return NextResponse.json({ ok: false, error: message }, { status });
}

/** Fires the SAME "project submitted" internal notification as the
 * no-payment path, and fires it BEFORE creating the Stripe session —
 * so SHENOVA always has the full project brief on file the moment a
 * customer starts checkout, even if they abandon it or the payment
 * later fails. This is deliberately a separate event from "payment
 * confirmed" (see payment-confirmation-email.ts), which only ever
 * fires from the verified webhook. */
async function sendProjectSubmittedEmail(
  data: InquiryData,
  referenceId: string
) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.NOTIFICATION_TO_EMAIL;

  if (!apiKey || !from || !to) {
    console.error(
      "[checkout] Missing required env var(s):",
      [
        !apiKey && "RESEND_API_KEY",
        !from && "RESEND_FROM_EMAIL",
        !to && "NOTIFICATION_TO_EMAIL",
      ]
        .filter(Boolean)
        .join(", ")
    );
    throw new Error("Email is not configured.");
  }

  const resend = new Resend(apiKey);
  const priceSnapshot = isPackageId(data.packageInterest)
    ? buildPriceSnapshot(data.packageInterest)
    : null;
  const { subject, html, text } = buildInquiryNotificationEmail(
    data,
    new Date(),
    referenceId,
    priceSnapshot
  );

  const { error } = await resend.emails.send({
    from,
    to,
    subject,
    html,
    text,
    replyTo: data.email,
  });

  if (error) {
    console.error("[checkout] Resend send failed:", error.name, error.message);
    throw new Error("Failed to send notification email.");
  }
}

export async function POST(request: Request) {
  const contentLength = request.headers.get("content-length");
  if (contentLength && Number(contentLength) > MAX_BODY_BYTES) {
    return jsonError("Request too large.", 413);
  }

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return jsonError("Too many requests. Please try again in a minute.", 429);
  }

  let rawBody: unknown;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) {
      return jsonError("Request too large.", 413);
    }
    rawBody = JSON.parse(text);
  } catch {
    return jsonError("Malformed request.", 400);
  }

  const result = validateInquiry(rawBody);

  if (result.kind === "bot") {
    // Same honeypot contract as /api/inquiries: a generic,
    // uninformative response so an automated filler gets no signal.
    return jsonError("Unable to start checkout.", 400);
  }

  if (result.kind === "invalid") {
    return jsonError(result.message, 400);
  }

  // The one check that actually decides whether real money moves.
  // isPayablePackage is re-checked here from the server-validated
  // data — never from anything the client separately claimed (there
  // is no separate "which price" field at all; the package interest
  // IS the price selector, and it's re-derived from scratch above).
  if (!isPayablePackage(result.data.packageInterest)) {
    return jsonError(
      "This package doesn't require payment — please use the project inquiry flow.",
      400
    );
  }

  if (isSuspiciouslyFast(rawBody as Record<string, unknown>)) {
    console.warn("[checkout] Submission arrived unusually fast after page load.");
  }

  const referenceId = generateReferenceId();

  try {
    await sendProjectSubmittedEmail(result.data, referenceId);
  } catch {
    return jsonError(
      "We couldn't start checkout right now. Please try again.",
      502
    );
  }

  const pkg = result.data.packageInterest;
  const packageLabel = labelFor(PACKAGE_OPTIONS, pkg) ?? pkg;
  const siteUrl = getSiteUrl();

  try {
    const stripe = getStripeClient();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [buildLineItem(pkg)],
      client_reference_id: referenceId,
      customer_email: result.data.email,
      success_url: `${siteUrl}/start/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/start/canceled`,
      metadata: {
        reference_id: referenceId,
        package: pkg,
        package_label: packageLabel,
        business_name: result.data.businessName,
        full_name: result.data.fullName,
        care_interest: result.data.careInterest,
        amount_cents: String(PACKAGE_PRICES[pkg].amountCents),
      },
    });

    if (!session.url) {
      throw new Error("Stripe did not return a Checkout URL.");
    }

    return NextResponse.json({ ok: true, url: session.url, referenceId });
  } catch (err) {
    // The project-submitted email already went out above — SHENOVA
    // still has the lead even though checkout itself failed to
    // start, which is the safer failure mode than the reverse.
    console.error("[checkout] Stripe session creation failed:", err);
    return jsonError(
      "We couldn't start checkout right now. Please try again, or contact us directly.",
      502
    );
  }
}
