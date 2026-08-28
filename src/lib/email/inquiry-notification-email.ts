/**
 * Builds the internal SHENOVA notification email for a newly-saved
 * project inquiry. Pure/synchronous, no dependency on Resend or any
 * network call — easy to unit-test or inspect independently of
 * whether email actually sends. Fires AFTER the inquiry has already
 * been saved to the database (see /api/inquiries) — this email is a
 * notification about a row that already exists, never the thing that
 * makes the inquiry "count."
 */
import {
  ASSET_OPTIONS,
  BRANDING_STATUS_OPTIONS,
  CARE_INTEREST_OPTIONS,
  CONTACT_METHOD_OPTIONS,
  FEATURE_OPTIONS,
  LAUNCH_TIMEFRAME_OPTIONS,
  PACKAGE_OPTIONS,
  PAYMENT_PREFERENCE_OPTIONS,
  WEBSITE_NEED_OPTIONS,
  labelFor,
} from "@/lib/start-form";
import type { InquiryData } from "@/lib/inquiry-validation";
import type { PriceSnapshot } from "@/lib/pricing";
import { escapeHtml, htmlEscapeLines, stripHeaderInjection } from "./html";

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

function formatPriceContext(snapshot: PriceSnapshot | null): string {
  if (!snapshot) return "—";
  const parts = [`One-time: $${snapshot.oneTime}`];
  if (snapshot.monthlySale != null) {
    parts.push(
      `Monthly: $${snapshot.monthlySale}/mo (sale — regularly $${snapshot.monthlyRegular}/mo)`
    );
  } else {
    parts.push(`Monthly: $${snapshot.monthlyRegular}/mo`);
  }
  return parts.join(" · ");
}

export interface NotificationEmail {
  subject: string;
  html: string;
  text: string;
}

export function buildInquiryNotificationEmail(
  data: InquiryData,
  submittedAt: Date,
  referenceId: string,
  priceSnapshot: PriceSnapshot | null
): NotificationEmail {
  const contactLabel = labelFor(CONTACT_METHOD_OPTIONS, data.preferredContact) ?? data.preferredContact;
  const websiteNeedLabel = labelFor(WEBSITE_NEED_OPTIONS, data.websiteNeed) ?? data.websiteNeed;
  const packageLabel = labelFor(PACKAGE_OPTIONS, data.packageInterest) ?? data.packageInterest;
  const paymentPreferenceLabel =
    labelFor(PAYMENT_PREFERENCE_OPTIONS, data.paymentPreference) ?? data.paymentPreference;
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
  const priceContext = formatPriceContext(priceSnapshot);

  const safeBusinessName = stripHeaderInjection(data.businessName) || "New inquiry";
  const subject = `New Project Inquiry — ${safeBusinessName} (${referenceId})`;

  const html = `<!doctype html>
<html>
  <body style="margin:0;padding:24px;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" style="width:100%;max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">
      <tr>
        <td style="padding:20px 24px;background:#081426;">
          <p style="margin:0;color:#ffffff;font-size:15px;font-weight:700;">SHENOVA — New Project Inquiry</p>
          <p style="margin:4px 0 0;color:#a8b3c7;font-size:12px;font-family:monospace;">${escapeHtml(referenceId)}</p>
        </td>
      </tr>
      <tr>
        <td style="padding:14px 24px 0;">
          <p style="margin:0;padding:10px 14px;border-radius:8px;background:#eef2ff;color:#3157f6;font-size:12px;font-weight:600;">
            No payment has been taken. This is an inquiry only — review and follow up personally.
          </p>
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
        "Plan & Payment Preference",
        row("Package interest", escapeHtml(packageLabel)) +
          row("Payment preference", escapeHtml(paymentPreferenceLabel)) +
          row("Listed pricing shown", escapeHtml(priceContext))
      )}
      ${section(
        "Website Needs",
        row("What they need", escapeHtml(websiteNeedLabel)) +
          row(
            "Current website",
            data.currentWebsiteUrl ? escapeHtml(data.currentWebsiteUrl) : "—"
          ) +
          row("Pages requested", data.requestedPages ? escapeHtml(data.requestedPages) : "—") +
          row("Functionality", featuresLabel) +
          row(
            "Other functionality detail",
            data.otherFeatureDetail ? escapeHtml(data.otherFeatureDetail) : "—"
          )
      )}
      ${section(
        "Project Description & Goals",
        row(
          "Description",
          data.projectDescription ? htmlEscapeLines(data.projectDescription) : "—"
        ) +
          row(
            "Goals for the website",
            data.websiteGoals ? htmlEscapeLines(data.websiteGoals) : "—"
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
      ${section(
        "Anything Else",
        row("Notes", data.additionalNotes ? htmlEscapeLines(data.additionalNotes) : "—")
      )}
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
    "SHENOVA — New Project Inquiry",
    `Reference: ${referenceId}`,
    "No payment has been taken. This is an inquiry only — review and follow up personally.",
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
    "Plan & Payment Preference",
    `  Package interest: ${packageLabel}`,
    `  Payment preference: ${paymentPreferenceLabel}`,
    `  Listed pricing shown: ${priceContext}`,
    "",
    "Website Needs",
    `  What they need: ${websiteNeedLabel}`,
    `  Current website: ${data.currentWebsiteUrl || "—"}`,
    `  Pages requested: ${data.requestedPages || "—"}`,
    `  Functionality: ${data.features.length ? data.features.map((f) => labelFor(FEATURE_OPTIONS, f) ?? f).join(", ") : "—"}`,
    `  Other functionality detail: ${data.otherFeatureDetail || "—"}`,
    "",
    "Project Description & Goals",
    `  Description: ${data.projectDescription || "—"}`,
    `  Goals: ${data.websiteGoals || "—"}`,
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
    "Anything Else",
    `  ${data.additionalNotes || "—"}`,
    "",
    "Submitted",
    `  Received at: ${submittedLabel}`,
  ].join("\n");

  return { subject, html, text };
}
