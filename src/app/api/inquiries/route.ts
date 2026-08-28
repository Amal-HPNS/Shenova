import { NextResponse } from "next/server";
import { Resend } from "resend";
import { eq } from "drizzle-orm";
import {
  isSuspiciouslyFast,
  validateInquiry,
  deriveAssetTriStates,
  type InquiryData,
} from "@/lib/inquiry-validation";
import { buildInquiryNotificationEmail } from "@/lib/email/inquiry-notification-email";
import { buildInquiryConfirmationEmail } from "@/lib/email/inquiry-confirmation-email";
import { generateReferenceId } from "@/lib/reference-id";
import { labelFor, PACKAGE_OPTIONS, PAYMENT_PREFERENCE_OPTIONS } from "@/lib/start-form";
import { buildPriceSnapshot, isPackageId, type PriceSnapshot } from "@/lib/pricing";
import { getDb, isDatabaseConfigured } from "@/lib/db/client";
import { inquiries } from "@/lib/db/schema";

// The Resend SDK and the Postgres driver both need the Node.js runtime,
// not the Edge runtime.
export const runtime = "nodejs";

const MAX_BODY_BYTES = 20_000; // ~20KB — generous for this form, small enough to block abuse payloads.

// ---------------------------------------------------------------------
// Best-effort in-memory rate limiting — see the equivalent comment in
// the (now-removed) old /api/project-request route for the full
// honest caveat: single-instance only, not a distributed guarantee.
// The database's unique submission_token constraint (below) is the
// real defense against duplicate LEADS; this is only about request
// volume.
// ---------------------------------------------------------------------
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

function getResendConfig(): { apiKey: string; from: string } | null {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) return null;
  return { apiKey, from };
}

/** Best-effort — see the module comment on ordering. A failure here is
 * logged and swallowed; it NEVER un-saves the inquiry or changes the
 * response sent to the customer, because the database row (already
 * committed by the time this runs) is what actually matters. */
async function sendInternalNotification(
  data: InquiryData,
  referenceId: string,
  priceSnapshot: PriceSnapshot | null
): Promise<Date | null> {
  const config = getResendConfig();
  const to = process.env.NOTIFICATION_TO_EMAIL;

  if (!config || !to) {
    console.error(
      "[inquiries] Internal notification skipped — missing env var(s):",
      [
        !config?.apiKey && "RESEND_API_KEY",
        !config?.from && "RESEND_FROM_EMAIL",
        !to && "NOTIFICATION_TO_EMAIL",
      ]
        .filter(Boolean)
        .join(", ")
    );
    return null;
  }

  try {
    const resend = new Resend(config.apiKey);
    const { subject, html, text } = buildInquiryNotificationEmail(
      data,
      new Date(),
      referenceId,
      priceSnapshot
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
      console.error("[inquiries] Internal notification send failed:", error.name, error.message);
      return null;
    }
    return new Date();
  } catch (err) {
    console.error("[inquiries] Internal notification threw:", err);
    return null;
  }
}

/** Best-effort customer confirmation — same non-fatal contract as
 * sendInternalNotification. A customer who doesn't get this email
 * still has a real, saved inquiry; losing the confirmation copy is
 * unfortunate but never something to fail the request over. */
async function sendCustomerConfirmation(
  data: InquiryData,
  referenceId: string
): Promise<Date | null> {
  const config = getResendConfig();
  if (!config) return null;

  const packageLabel = labelFor(PACKAGE_OPTIONS, data.packageInterest) ?? data.packageInterest;
  const paymentPreferenceLabel =
    labelFor(PAYMENT_PREFERENCE_OPTIONS, data.paymentPreference) ?? data.paymentPreference;

  try {
    const resend = new Resend(config.apiKey);
    const { subject, html, text } = buildInquiryConfirmationEmail({
      fullName: data.fullName,
      businessName: data.businessName,
      packageLabel,
      paymentPreferenceLabel,
      referenceId,
    });
    const { error } = await resend.emails.send({
      from: config.from,
      to: data.email,
      subject,
      html,
      text,
    });
    if (error) {
      console.error(
        "[inquiries] Customer confirmation send failed:",
        error.name,
        error.message
      );
      return null;
    }
    return new Date();
  } catch (err) {
    console.error("[inquiries] Customer confirmation threw:", err);
    return null;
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
    // Generic success, nothing saved beyond the trap signal itself, no
    // indication to the caller that anything was detected — this is
    // what makes it a useful trap rather than a signal an automated
    // script can react to.
    return NextResponse.json({ ok: true, referenceId: generateReferenceId() });
  }

  if (result.kind === "invalid") {
    return jsonError(result.message, 400);
  }

  if (!isDatabaseConfigured()) {
    console.error("[inquiries] DATABASE_URL is not configured — cannot save inquiry.");
    return jsonError(
      "We're not able to save inquiries right now. Please try again shortly, or contact us directly.",
      503
    );
  }

  // Purely informational — the client controls this timestamp, so it
  // is never grounds to reject or silently swallow a legitimate
  // request.
  if (isSuspiciouslyFast(rawBody as Record<string, unknown>)) {
    console.warn("[inquiries] Submission arrived unusually fast after page load.");
  }

  const data = result.data;
  const { hasLogo, hasPhotos, hasContent } = deriveAssetTriStates(data.assets);
  const priceSnapshot = isPackageId(data.packageInterest)
    ? buildPriceSnapshot(data.packageInterest)
    : null;

  const db = getDb();

  // ---------------------------------------------------------------
  // Step 1: SAVE TO DATABASE — this is what makes the inquiry count.
  // The submission_token unique constraint is the real duplicate-
  // submit guard: a double-click or a retried network request sends
  // the SAME token twice, and the second insert simply finds the
  // already-saved row instead of creating a second lead.
  // ---------------------------------------------------------------
  let referenceId: string;
  let insertedNow = false;

  try {
    const existing = await db
      .select({ referenceId: inquiries.referenceId })
      .from(inquiries)
      .where(eq(inquiries.submissionToken, data.submissionToken))
      .limit(1);

    if (existing.length > 0) {
      // Same submission arriving again (double-click, client retry
      // after a slow/dropped response) — the inquiry already exists.
      // Treat this as a successful submission, not an error: the
      // customer should never see "something went wrong" for a
      // request that in fact already succeeded.
      referenceId = existing[0].referenceId;
    } else {
      referenceId = generateReferenceId();
      insertedNow = true;

      await db.insert(inquiries).values({
        referenceId,
        submissionToken: data.submissionToken,

        customerName: data.fullName,
        email: data.email,
        phone: data.phone,
        preferredContactMethod: data.preferredContact,

        businessName: data.businessName,
        businessType: data.businessType,
        serviceArea: data.serviceArea,

        existingWebsiteUrl: data.currentWebsiteUrl,
        websiteType: data.websiteNeed,
        requestedPages: data.requestedPages,
        requestedFeatures: data.features,
        otherFeatureDetail: data.otherFeatureDetail,

        projectDescription: data.projectDescription,
        websiteGoals: data.websiteGoals,
        hasLogo,
        hasPhotos,
        hasContent,
        brandingStatus: data.brandingStatus,
        designNotes: data.designNotes,
        launchTimeframe: data.launchTimeframe,
        careInterest: data.careInterest,
        additionalNotes: data.additionalNotes,

        packageInterest: data.packageInterest,
        paymentPreference: data.paymentPreference,

        displayedOneTimePrice: priceSnapshot?.oneTime ?? null,
        displayedMonthlyRegularPrice: priceSnapshot?.monthlyRegular ?? null,
        displayedMonthlySalePrice: priceSnapshot?.monthlySale ?? null,
        priceOfferCode: priceSnapshot?.offerCode ?? null,

        status: "inquiry_received",
      });
    }
  } catch (err) {
    // A unique-constraint race (two near-simultaneous requests with
    // the same token) lands here too — re-check rather than treating
    // it as a hard failure, since the row may well exist now.
    console.error("[inquiries] Database insert failed:", err);
    try {
      const existing = await db
        .select({ referenceId: inquiries.referenceId })
        .from(inquiries)
        .where(eq(inquiries.submissionToken, data.submissionToken))
        .limit(1);
      if (existing.length > 0) {
        referenceId = existing[0].referenceId;
      } else {
        return jsonError(
          "We couldn't save your inquiry right now. Please try again.",
          502
        );
      }
    } catch (err2) {
      console.error("[inquiries] Database re-check also failed:", err2);
      return jsonError(
        "We couldn't save your inquiry right now. Please try again.",
        502
      );
    }
  }

  // ---------------------------------------------------------------
  // Step 2 (best-effort, never fails the request): email is a
  // NOTIFICATION layer only. The inquiry above is already saved and
  // already counts as a success regardless of what happens below.
  // Skipped entirely on a duplicate resend (insertedNow === false) so
  // a double-click never sends two internal/customer emails either.
  // ---------------------------------------------------------------
  if (insertedNow) {
    const internalSentAt = await sendInternalNotification(data, referenceId, priceSnapshot);
    const customerSentAt = await sendCustomerConfirmation(data, referenceId);

    if (internalSentAt || customerSentAt) {
      const patch: Partial<typeof inquiries.$inferInsert> = { updatedAt: new Date() };
      if (internalSentAt) patch.internalEmailSentAt = internalSentAt;
      if (customerSentAt) patch.customerEmailSentAt = customerSentAt;
      try {
        await db
          .update(inquiries)
          .set(patch)
          .where(eq(inquiries.referenceId, referenceId));
      } catch (err) {
        // Bookkeeping only — never affects the response.
        console.error("[inquiries] Failed to record email send timestamps:", err);
      }
    }
  }

  return NextResponse.json({ ok: true, referenceId });
}
