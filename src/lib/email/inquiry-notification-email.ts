/**
 * Builds the internal SHENOVA notification email for a newly-saved
 * project inquiry. Pure/synchronous, no dependency on Resend or any
 * network call — easy to inspect independently of whether email
 * actually sends. Fires AFTER the inquiry has already been saved to
 * the database (see /api/inquiries) — this is a notification about a
 * row that already exists, never the thing that makes the inquiry
 * "count."
 *
 * Rewritten to match the CURRENT short public /start form exactly —
 * the previous version of this file covered the older, much longer
 * multi-step form (service area, requested pages, feature checklists,
 * assets on hand, branding status, design notes, launch timeframe,
 * Website Care interest...) and rendered mostly empty "—" rows for
 * everyone submitting through today's ~9-field form. Every one of
 * those older fields is still accepted by the API and still stored in
 * the database (see inquiry-validation.ts's header comment) for a
 * future more detailed intake tool — they're just no longer part of
 * what SHENOVA needs to see in this notification email, since nobody
 * fills them in today. Single-column stacked rows (label above value)
 * rather than the old side-by-side table, specifically for mobile
 * scannability — this email is read on a phone most of the time.
 */
import { PACKAGE_OPTIONS, PAYMENT_PREFERENCE_OPTIONS, labelFor } from "@/lib/start-form";
import type { InquiryData } from "@/lib/inquiry-validation";
import { escapeHtml, htmlEscapeLines, stripHeaderInjection } from "./html";

const BRAND_BLUE = "#3157f6";

/** tel: hrefs want just the digits (and a leading + for an explicit
 * country code) — no parens/dashes/spaces. Display text stays exactly
 * as the customer typed it; only the href is normalized. */
function toTelHref(phone: string): string {
  const trimmed = phone.trim();
  const hasPlus = trimmed.startsWith("+");
  const digits = trimmed.replace(/\D/g, "");
  return `tel:${hasPlus ? "+" : ""}${digits}`;
}

/** The current-website field accepts a bare domain ("yourbusiness.com")
 * as well as a full URL — see isValidUrl in start-form.ts, which
 * validates either shape. The href needs an explicit scheme either
 * way; the visible text stays exactly as submitted. */
function toWebsiteHref(url: string): string {
  const trimmed = url.trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

/** Pacific Time, spelled out — SHENOVA's Terms are governed by
 * California law and this is an internal-only email, so a fixed,
 * explicit zone beats an ambiguous server-local timestamp. */
function formatSubmittedAt(date: Date): string {
  const formatted = new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "America/Los_Angeles",
  }).format(date);
  return `${formatted} PT`;
}

/** One stacked label/value row. `valueHtml` is trusted (already
 * escaped/composed by the caller) so links can be embedded; plain
 * text values must be escaped before being passed in. */
function row(label: string, valueHtml: string): string {
  return `<tr><td style="padding:14px 24px;border-bottom:1px solid #eef0f3;">
    <p style="margin:0 0 3px;font-size:11px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:#8b93a3;">${escapeHtml(
      label
    )}</p>
    <p style="margin:0;font-size:16px;line-height:1.4;color:#111827;">${valueHtml}</p>
  </td></tr>`;
}

function link(href: string, text: string): string {
  return `<a href="${escapeHtml(
    href
  )}" style="color:${BRAND_BLUE};text-decoration:underline;">${escapeHtml(text)}</a>`;
}

export interface NotificationEmail {
  subject: string;
  html: string;
  text: string;
}

export function buildInquiryNotificationEmail(
  data: InquiryData,
  submittedAt: Date,
  referenceId: string
): NotificationEmail {
  const packageLabel = labelFor(PACKAGE_OPTIONS, data.packageInterest) ?? data.packageInterest;
  const paymentPreferenceLabel =
    labelFor(PAYMENT_PREFERENCE_OPTIONS, data.paymentPreference) ?? data.paymentPreference;
  const hasExistingWebsite = data.websiteNeed === "redesign";
  const submittedLabel = formatSubmittedAt(submittedAt);

  const safeBusinessName = stripHeaderInjection(data.businessName) || "New inquiry";
  const subject = `New Project Inquiry — ${safeBusinessName} (${referenceId})`;

  const existingWebsiteValueHtml = hasExistingWebsite
    ? `Yes — ${link(toWebsiteHref(data.currentWebsiteUrl), data.currentWebsiteUrl)}`
    : "No existing website";

  const notesValueHtml = data.additionalNotes
    ? htmlEscapeLines(data.additionalNotes)
    : `<span style="color:#9ca3af;">No additional notes</span>`;

  const rowsHtml = [
    row("Name", escapeHtml(data.fullName)),
    row("Phone", link(toTelHref(data.phone), data.phone)),
    row("Email", link(`mailto:${data.email}`, data.email)),
    row("Business name", escapeHtml(data.businessName)),
    row("Business type", escapeHtml(data.businessType)),
    row("Existing website", existingWebsiteValueHtml),
    row("Package", escapeHtml(packageLabel)),
    row("Payment preference", escapeHtml(paymentPreferenceLabel)),
    row("Customer notes", notesValueHtml),
    row("Submitted", escapeHtml(submittedLabel)),
  ].join("");

  const html = `<!doctype html>
<html>
  <body style="margin:0;padding:20px 12px;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" style="width:100%;max-width:520px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">
      <tr>
        <td style="padding:20px 24px;background:#081426;">
          <p style="margin:0;color:#ffffff;font-size:15px;font-weight:700;">SHENOVA — New Project Inquiry</p>
          <p style="margin:5px 0 0;color:#a8b3c7;font-size:13px;font-family:monospace;">${escapeHtml(
            referenceId
          )}</p>
        </td>
      </tr>
      <tr>
        <td style="padding:14px 24px 0;">
          <p style="margin:0;padding:10px 14px;border-radius:8px;background:#eef2ff;color:${BRAND_BLUE};font-size:12px;font-weight:600;">
            No payment has been taken. This is an inquiry only — review and follow up personally.
          </p>
        </td>
      </tr>
      <tr>
        <td style="padding:6px 0 0;">
          <table role="presentation" style="width:100%;border-collapse:collapse;">${rowsHtml}</table>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 24px 24px;">
          <p style="margin:0;color:#9ca3af;font-size:11px;">
            Reply directly to this email to respond to ${escapeHtml(
              data.fullName
            )} — Reply-To is set to their submitted address.
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = [
    "SHENOVA — New Project Inquiry",
    `Reference: ${referenceId}`,
    "No payment has been taken. This is an inquiry only — review and follow up personally.",
    "",
    `Name: ${data.fullName}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Business name: ${data.businessName}`,
    `Business type: ${data.businessType}`,
    `Existing website: ${hasExistingWebsite ? `Yes — ${data.currentWebsiteUrl}` : "No existing website"}`,
    `Package: ${packageLabel}`,
    `Payment preference: ${paymentPreferenceLabel}`,
    `Customer notes: ${data.additionalNotes || "No additional notes"}`,
    `Submitted: ${submittedLabel}`,
  ].join("\n");

  return { subject, html, text };
}
