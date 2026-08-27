import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  isSuspiciouslyFast,
  validateProjectRequest,
  type ProjectRequestData,
} from "@/lib/project-request-validation";
import { buildNotificationEmail } from "@/lib/project-request-email";
import { buildCustomerProjectReceivedEmail } from "@/lib/project-received-email";
import { generateReferenceId } from "@/lib/reference-id";
import { isPayablePackage, labelFor, PACKAGE_OPTIONS } from "@/lib/start-form";

// The Resend SDK needs the Node.js runtime, not the Edge runtime.
export const runtime = "nodejs";

const MAX_BODY_BYTES = 20_000; // ~20KB — generous for this form, small enough to block abuse payloads.

// ---------------------------------------------------------------------
// Best-effort in-memory rate limiting
// ---------------------------------------------------------------------
// This is a coarse, honest-about-its-limits defense, not a guarantee.
// On Vercel, each serverless function invocation can run in its own
// isolated instance with its own memory — there is no shared state
// across instances by default, and a cold start resets this Map
// entirely. In practice that means:
//   - It WILL stop a burst of rapid submissions that lands on the same
//     warm instance (the common case for a single bad actor hammering
//     the endpoint in a short window).
//   - It will NOT reliably stop a distributed or slow-paced abuser
//     whose requests get spread across multiple instances/cold starts.
// A real guarantee would need a shared store (Vercel KV/Upstash Redis,
// etc.), which is paid infrastructure this phase deliberately doesn't
// add. The honeypot is stateless and DOES apply uniformly regardless
// of which instance handles the request, so it carries the real
// abuse-prevention weight here — this limiter is a same-instance
// bonus, not the primary defense. (The page-load-timestamp check is
// informational only — it's client-supplied and never trusted as a
// security control; see isSuspiciouslyFast.)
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

  // Opportunistic cleanup so this Map can't grow without bound over an
  // instance's lifetime.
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
  // Standard on Vercel; may contain a comma-separated chain if the
  // request passed through multiple proxies, so take the first entry.
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "unknown";
}

function jsonError(message: string, status: number) {
  return NextResponse.json({ ok: false, error: message }, { status });
}

function getResendConfig(): { apiKey: string; from: string } | null {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) return null;
  return { apiKey, from };
}

async function sendNotificationEmail(
  data: ProjectRequestData,
  referenceId: string,
  paymentNote: string
) {
  const config = getResendConfig();
  const to = process.env.NOTIFICATION_TO_EMAIL;

  if (!config || !to) {
    // Never log the values themselves — only which are missing, and
    // only server-side (this never reaches the client response).
    console.error(
      "[project-request] Missing required env var(s):",
      [
        !config?.apiKey && "RESEND_API_KEY",
        !config?.from && "RESEND_FROM_EMAIL",
        !to && "NOTIFICATION_TO_EMAIL",
      ]
        .filter(Boolean)
        .join(", ")
    );
    throw new Error("Email is not configured.");
  }

  const resend = new Resend(config.apiKey);
  const { subject, html, text } = buildNotificationEmail(
    data,
    new Date(),
    referenceId,
    paymentNote
  );

  const { error } = await resend.emails.send({
    from: config.from,
    to,
    subject,
    html,
    text,
    // Never spoof From as the customer's address — reply-to is the
    // correct, provider-compliant way to let a reply reach them.
    replyTo: data.email,
  });

  if (error) {
    // Resend's ErrorResponse includes a message/name, but not the API
    // key or any request secret — safe to log server-side for
    // debugging without ever forwarding it to the client.
    console.error("[project-request] Resend send failed:", error.name, error.message);
    throw new Error("Failed to send notification email.");
  }
}

/** Best-effort — a failure here never fails the request. The customer
 * already has a submitted project on file (the internal email above
 * is what actually matters operationally); losing their confirmation
 * copy is unfortunate but not something to 502 over. */
async function sendCustomerReceivedEmail(
  data: ProjectRequestData,
  referenceId: string,
  isScopedQuote: boolean
) {
  const config = getResendConfig();
  if (!config) return;

  const packageLabel = labelFor(PACKAGE_OPTIONS, data.packageInterest) ?? data.packageInterest;
  const resend = new Resend(config.apiKey);
  const { subject, html, text } = buildCustomerProjectReceivedEmail({
    fullName: data.fullName,
    businessName: data.businessName,
    packageLabel,
    referenceId,
    isScopedQuote,
  });

  try {
    const { error } = await resend.emails.send({
      from: config.from,
      to: data.email,
      subject,
      html,
      text,
    });
    if (error) {
      console.error(
        "[project-request] Customer confirmation send failed:",
        error.name,
        error.message
      );
    }
  } catch (err) {
    console.error("[project-request] Customer confirmation send threw:", err);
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

  const result = validateProjectRequest(rawBody);

  if (result.kind === "bot") {
    // Generic success, no email sent, no indication to the caller
    // that anything was detected — this is what makes it a useful
    // trap rather than a signal an automated script can react to.
    return NextResponse.json({ ok: true });
  }

  if (result.kind === "invalid") {
    return jsonError(result.message, 400);
  }

  // This endpoint never collects payment — Starter/Business have a
  // fixed, publicly-posted price and must go through /api/checkout's
  // real Stripe Checkout instead. Rejecting them here (rather than
  // silently accepting) closes off the obvious bypass: a request
  // straight to this endpoint claiming a payable package would
  // otherwise "complete" a purchase with nothing charged.
  if (isPayablePackage(result.data.packageInterest)) {
    return jsonError(
      "This package requires payment — please use the checkout flow.",
      400
    );
  }

  // Purely informational — the client controls this timestamp, so it
  // is never grounds to reject or silently swallow a legitimate
  // request. Logged only so an unusually fast submission is visible
  // if anyone's ever looking, with nothing personally identifying.
  if (isSuspiciouslyFast(rawBody as Record<string, unknown>)) {
    console.warn("[project-request] Submission arrived unusually fast after page load.");
  }

  const referenceId = generateReferenceId();
  const isScopedQuote = result.data.packageInterest === "custom";
  const paymentNote = isScopedQuote
    ? "No payment collected — Custom package, scoped quote to follow"
    : "No payment collected — customer wants help choosing a package";

  try {
    await sendNotificationEmail(result.data, referenceId, paymentNote);
  } catch {
    // Internal error details (Resend error names/messages, missing
    // env vars) are logged server-side above and never included here.
    return jsonError(
      "We couldn't send your request right now. Please try again.",
      502
    );
  }

  // Best-effort, never blocks the response — see the function's own
  // comment for why a failure here doesn't 502 the request.
  await sendCustomerReceivedEmail(result.data, referenceId, isScopedQuote);

  return NextResponse.json({ ok: true, referenceId });
}
