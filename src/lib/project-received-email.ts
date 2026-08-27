/**
 * Customer-facing confirmation for the NO-PAYMENT path (Custom /
 * "not sure" packages) — sent from /api/project-request right after
 * the internal notification, in the same request. Distinct from
 * payment-confirmation-email.ts on purpose: nothing here claims a
 * payment happened, because none did. This is what replaces the old
 * static, vague success-panel copy with something a customer who
 * just handed over real business details actually deserves.
 */
import { escapeHtml, stripHeaderInjection } from "@/lib/project-request-email";

interface ProjectReceivedInput {
  fullName: string;
  businessName: string;
  packageLabel: string;
  referenceId: string;
  /** True for "Custom" (scoped quote to follow); false for "unsure"
   * (SHENOVA will help them choose a package first). Changes only the
   * wording of what happens next — everything else is identical. */
  isScopedQuote: boolean;
}

export interface ConfirmationEmail {
  subject: string;
  html: string;
  text: string;
}

export function buildCustomerProjectReceivedEmail(
  input: ProjectReceivedInput
): ConfirmationEmail {
  const safeBusinessName = stripHeaderInjection(input.businessName) || "your project";
  const subject = `We've got your project details — ${safeBusinessName} (${input.referenceId})`;

  const nextStepCopy = input.isScopedQuote
    ? "We'll review what you shared and put together a scoped quote for your project — no charge yet. We'll follow up using your preferred contact method within 1–2 business days with the quote and next steps."
    : "We'll review what you shared and reach out using your preferred contact method within 1–2 business days to help you find the right package for your project. Nothing is charged until you decide to move forward.";

  const html = `<!doctype html>
<html>
  <body style="margin:0;padding:24px;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" style="width:100%;max-width:560px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">
      <tr>
        <td style="padding:24px 28px;background:#081426;">
          <p style="margin:0;color:#ffffff;font-size:16px;font-weight:700;">SHENOVA</p>
          <p style="margin:6px 0 0;color:#f8fafc;font-size:15px;">We've got your project details</p>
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
          )}</strong>. No payment has been collected — here's exactly what happens next.</p>
          <table role="presentation" style="width:100%;margin:20px 0;border-collapse:collapse;background:#f9fafb;border-radius:8px;overflow:hidden;">
            <tr><td style="padding:14px 16px;color:#6b7280;font-size:13px;">Interested in</td><td style="padding:14px 16px;text-align:right;color:#111827;font-size:14px;font-weight:600;">${escapeHtml(
              input.packageLabel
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
    "SHENOVA — We've got your project details",
    `Reference: ${input.referenceId}`,
    "",
    `Hi ${input.fullName},`,
    "",
    `Thanks for telling us about ${input.businessName}. No payment has been collected — here's exactly what happens next.`,
    "",
    `Interested in: ${input.packageLabel}`,
    `Reference: ${input.referenceId}`,
    "",
    "What happens next:",
    `  ${nextStepCopy}`,
    "",
    "Keep this email for your records. Questions? Just reply.",
  ].join("\n");

  return { subject, html, text };
}
