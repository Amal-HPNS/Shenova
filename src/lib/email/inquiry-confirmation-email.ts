/**
 * Customer-facing confirmation for a submitted project inquiry — sent
 * from /api/inquiries right after the internal notification, in the
 * same request, only after the inquiry has already been saved to the
 * database. Applies to every package/payment-preference combination
 * now (there is no separate "paid" path): nothing here ever says
 * "payment confirmed," because no payment ever happens at this stage.
 */
import { escapeHtml, stripHeaderInjection } from "./html";

interface InquiryConfirmationInput {
  fullName: string;
  businessName: string;
  packageLabel: string;
  paymentPreferenceLabel: string;
  referenceId: string;
}

export interface ConfirmationEmail {
  subject: string;
  html: string;
  text: string;
}

export function buildInquiryConfirmationEmail(
  input: InquiryConfirmationInput
): ConfirmationEmail {
  const safeBusinessName = stripHeaderInjection(input.businessName) || "your project";
  const subject = `Your project inquiry has been received — ${safeBusinessName} (${input.referenceId})`;

  const nextStepCopy =
    "We'll review your project and contact you personally using your preferred contact method to discuss the details, timeline, pricing, and next steps. Nothing further is required from you right now.";

  const html = `<!doctype html>
<html>
  <body style="margin:0;padding:24px;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" style="width:100%;max-width:560px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">
      <tr>
        <td style="padding:24px 28px;background:#081426;">
          <p style="margin:0;color:#ffffff;font-size:16px;font-weight:700;">SHENOVA</p>
          <p style="margin:6px 0 0;color:#f8fafc;font-size:15px;">Your project inquiry has been received</p>
          <p style="margin:4px 0 0;color:#a8b3c7;font-size:12px;font-family:monospace;">${escapeHtml(
            input.referenceId
          )}</p>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px;color:#111827;font-size:14px;line-height:1.6;">
          <p style="margin:0;">Hi ${escapeHtml(input.fullName)},</p>
          <p style="margin:16px 0 0;">Thanks for telling us about <strong>${escapeHtml(
            input.businessName
          )}</strong>.</p>
          <p style="margin:12px 0 0;padding:12px 14px;border-radius:8px;background:#eef2ff;color:#3157f6;font-weight:600;">
            No payment has been taken today.
          </p>
          <table role="presentation" style="width:100%;margin:20px 0;border-collapse:collapse;background:#f9fafb;border-radius:8px;overflow:hidden;">
            <tr><td style="padding:14px 16px;color:#6b7280;font-size:13px;">Package interest</td><td style="padding:14px 16px;text-align:right;color:#111827;font-size:14px;font-weight:600;">${escapeHtml(
              input.packageLabel
            )}</td></tr>
            <tr><td style="padding:0 16px 14px;color:#6b7280;font-size:13px;">Payment preference</td><td style="padding:0 16px 14px;text-align:right;color:#111827;font-size:14px;">${escapeHtml(
              input.paymentPreferenceLabel
            )}</td></tr>
            <tr><td style="padding:0 16px 14px;color:#6b7280;font-size:13px;">Reference</td><td style="padding:0 16px 14px;text-align:right;color:#111827;font-size:14px;font-family:monospace;">${escapeHtml(
              input.referenceId
            )}</td></tr>
          </table>
          <p style="margin:0 0 8px;font-weight:600;color:#081426;">What happens next</p>
          <p style="margin:0;">${escapeHtml(nextStepCopy)}</p>
          <p style="margin:20px 0 0;color:#6b7280;font-size:12px;">Keep this email for your records. Questions in the meantime? Just reply.</p>
        </td>
      </tr>
      <tr>
        <td style="padding:0 28px 24px;">
          <p style="margin:0;color:#9ca3af;font-size:11px;">
            Questions about your project? Just reply to this email.
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = [
    "SHENOVA — Your project inquiry has been received",
    `Reference: ${input.referenceId}`,
    "",
    `Hi ${input.fullName},`,
    "",
    `Thanks for telling us about ${input.businessName}.`,
    "",
    "No payment has been taken today.",
    "",
    `Package interest: ${input.packageLabel}`,
    `Payment preference: ${input.paymentPreferenceLabel}`,
    `Reference: ${input.referenceId}`,
    "",
    "What happens next:",
    `  ${nextStepCopy}`,
    "",
    "Keep this email for your records. Questions? Just reply.",
  ].join("\n");

  return { subject, html, text };
}
