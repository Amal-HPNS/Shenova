/**
 * Builds the internal notification email for a validated project
 * request. Pure/synchronous and has no dependency on Resend or any
 * network call, so it's easy to unit-test or inspect independently of
 * whether email actually sends.
 */
import {
  ASSET_OPTIONS,
  BRANDING_STATUS_OPTIONS,
  CARE_INTEREST_OPTIONS,
  CONTACT_METHOD_OPTIONS,
  FEATURE_OPTIONS,
  LAUNCH_TIMEFRAME_OPTIONS,
  PACKAGE_OPTIONS,
  WEBSITE_NEED_OPTIONS,
  labelFor,
} from "@/lib/start-form";
import type { ProjectRequestData } from "@/lib/project-request-validation";

/** Escapes the five HTML-significant characters so nothing a customer
 * types — including deliberately malicious markup — can render as an
 * element, attribute, or break out of its containing tag in the
 * notification email. Applied to every piece of user-supplied text
 * before it's interpolated into the HTML body. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Strips characters that could inject extra headers/lines into a
 * Subject or Reply-To value (CR/LF). Email body text (projectDescription)
 * intentionally does NOT go through this — its line breaks are wanted
 * content, not a header-injection risk once it's inside the HTML body. */
export function stripHeaderInjection(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function htmlEscapeLines(value: string): string {
  // Preserve intentional line breaks in a textarea-sourced field by
  // escaping first, then converting newlines to <br> — never the other
  // order, or an injected "<br>" in the raw input would render as a
  // real line break instead of literal text.
  return escapeHtml(value).replace(/\n/g, "<br />");
}

function row(label: string, value: string): string {
  return `<tr><td style="padding:4px 12px 4px 0;color:#6b7280;font-size:13px;white-space:nowrap;vertical-align:top;">${escapeHtml(
    label
  )}</td><td style="padding:4px 0;color:#111827;font-size:14px;">${value}</td></tr>`;
}

function section(title: string, rowsHtml: string): string {
  return `
  <tr>
    <td style="padding:20px 24px 4px;">
      <p style="margin:0 0 8px;font-size:12px;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;color:#3157f6;">${escapeHtml(
        title
      )}</p>
      <table role="presentation" style="width:100%;border-collapse:collapse;">${rowsHtml}</table>
    </td>
  </tr>`;
}

function listLabels<T extends string>(
  values: T[],
  options: { value: T; label: string }[]
): string {
  if (values.length === 0) return "—";
  return values
    .map((v) => escapeHtml(labelFor(options, v) ?? v))
    .join(", ");
}

export interface NotificationEmail {
  subject: string;
  html: string;
  text: string;
}

export function buildNotificationEmail(
  data: ProjectRequestData,
  submittedAt: Date,
  referenceId: string,
  /** Short, honest one-line payment-status note for the internal
   * reader — e.g. "No payment collected — Custom/scoped package" or
   * "Payment pending — customer redirected to Stripe Checkout".
   * Never claims a payment succeeded; this email always fires before
   * (or entirely independent of) any Stripe webhook confirmation. */
  paymentNote: string
): NotificationEmail {
  const contactLabel = labelFor(CONTACT_METHOD_OPTIONS, data.preferredContact) ?? data.preferredContact;
  const websiteNeedLabel = labelFor(WEBSITE_NEED_OPTIONS, data.websiteNeed) ?? data.websiteNeed;
  const packageLabel = labelFor(PACKAGE_OPTIONS, data.packageInterest) ?? data.packageInterest;
  const brandingLabel = data.brandingStatus
    ? labelFor(BRANDING_STATUS_OPTIONS, data.brandingStatus) ?? data.brandingStatus
    : "—";
  const launchLabel = data.launchTimeframe
    ? labelFor(LAUNCH_TIMEFRAME_OPTIONS, data.launchTimeframe) ?? data.launchTimeframe
    : "—";
  const careLabel = data.careInterest
    ? labelFor(CARE_INTEREST_OPTIONS, data.careInterest) ?? data.careInterest
    : "—";
  const featuresLabel = listLabels(data.features, FEATURE_OPTIONS);
  const assetsLabel = listLabels(data.assets, ASSET_OPTIONS);
  const submittedLabel = submittedAt.toISOString();

  // Subject is derived from user-supplied businessName — strip any
  // CR/LF so it can't inject extra mail headers.
  const safeBusinessName = stripHeaderInjection(data.businessName) || "New request";
  const subject = `New Project Request — ${safeBusinessName} (${referenceId})`;

  const html = `<!doctype html>
<html>
  <body style="margin:0;padding:24px;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" style="width:100%;max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">
      <tr>
        <td style="padding:20px 24px;background:#081426;">
          <p style="margin:0;color:#ffffff;font-size:15px;font-weight:700;">SHENOVA — New Project Request</p>
          <p style="margin:4px 0 0;color:#a8b3c7;font-size:12px;font-family:monospace;">${escapeHtml(referenceId)}</p>
        </td>
      </tr>
      ${section(
        "Customer",
        row("Name", escapeHtml(data.fullName)) +
          row("Email", escapeHtml(data.email)) +
          row("Phone", data.phone ? escapeHtml(data.phone) : "—") +
          row("Preferred contact", escapeHtml(contactLabel))
      )}
      ${section(
        "Business",
        row("Business name", escapeHtml(data.businessName)) +
          row("Business type", escapeHtml(data.businessType)) +
          row("Service area", data.serviceArea ? escapeHtml(data.serviceArea) : "—")
      )}
      ${section(
        "Package Interest",
        row("Package", escapeHtml(packageLabel)) + row("Payment", escapeHtml(paymentNote))
      )}
      ${section(
        "Website Needs",
        row("What they need", escapeHtml(websiteNeedLabel)) +
          row(
            "Current website",
            data.currentWebsiteUrl ? escapeHtml(data.currentWebsiteUrl) : "—"
          ) +
          row("Functionality", featuresLabel) +
          row(
            "Other functionality detail",
            data.otherFeatureDetail ? escapeHtml(data.otherFeatureDetail) : "—"
          )
      )}
      ${section(
        "Project Description",
        row(
          "Description",
          data.projectDescription ? htmlEscapeLines(data.projectDescription) : "—"
        )
      )}
      ${section("Assets Already Available", row("Assets", assetsLabel))}
      ${section(
        "Design & Timeline",
        row("Branding status", escapeHtml(brandingLabel)) +
          row(
            "Design notes",
            data.designNotes ? htmlEscapeLines(data.designNotes) : "—"
          ) +
          row("Launch timeframe", escapeHtml(launchLabel))
      )}
      ${section("Website Care", row("Interested?", escapeHtml(careLabel)))}
      ${section("Submitted", row("Received at", escapeHtml(submittedLabel)))}
      <tr>
        <td style="padding:16px 24px 24px;">
          <p style="margin:0;color:#9ca3af;font-size:11px;">
            Reply directly to this email to respond to ${escapeHtml(data.fullName)} — Reply-To is set to their submitted address.
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = [
    "SHENOVA — New Project Request",
    `Reference: ${referenceId}`,
    "",
    "Customer",
    `  Name: ${data.fullName}`,
    `  Email: ${data.email}`,
    `  Phone: ${data.phone || "—"}`,
    `  Preferred contact: ${contactLabel}`,
    "",
    "Business",
    `  Business name: ${data.businessName}`,
    `  Business type: ${data.businessType}`,
    `  Service area: ${data.serviceArea || "—"}`,
    "",
    "Package Interest",
    `  Package: ${packageLabel}`,
    `  Payment: ${paymentNote}`,
    "",
    "Website Needs",
    `  What they need: ${websiteNeedLabel}`,
    `  Current website: ${data.currentWebsiteUrl || "—"}`,
    `  Functionality: ${data.features.length ? data.features.map((f) => labelFor(FEATURE_OPTIONS, f) ?? f).join(", ") : "—"}`,
    `  Other functionality detail: ${data.otherFeatureDetail || "—"}`,
    "",
    "Project Description",
    `  ${data.projectDescription || "—"}`,
    "",
    "Assets Already Available",
    `  ${data.assets.length ? data.assets.map((a) => labelFor(ASSET_OPTIONS, a) ?? a).join(", ") : "—"}`,
    "",
    "Design & Timeline",
    `  Branding status: ${brandingLabel}`,
    `  Design notes: ${data.designNotes || "—"}`,
    `  Launch timeframe: ${launchLabel}`,
    "",
    "Website Care",
    `  Interested?: ${careLabel}`,
    "",
    "Submitted",
    `  Received at: ${submittedLabel}`,
  ].join("\n");

  return { subject, html, text };
}
