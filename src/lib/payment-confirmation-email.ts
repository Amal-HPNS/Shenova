/**
 * Emails for the PAID path only — sent exclusively from the verified
 * Stripe webhook handler (checkout.session.completed with
 * payment_status === "paid"), never from a success-page redirect or
 * any other event. This is the one place "payment successful" copy
 * is allowed to appear, which is why it's a separate module from the
 * always-fires "project submitted" notification in
 * project-request-email.ts.
 *
 * Two emails:
 *  - buildCustomerReceiptEmail — the professional confirmation the
 *    paying customer receives: what they bought, what happens next.
 *  - buildInternalPaymentConfirmedEmail — a short internal heads-up
 *    that a project already given full details (in the earlier
 *    "project submitted" email) has now actually been paid for.
 *    Deliberately does NOT repeat card/payment details — SHENOVA
 *    never has access to those anyway (Stripe Checkout is hosted),
 *    and the full project brief already went out separately.
 */
import { escapeHtml, htmlEscapeLines, stripHeaderInjection } from "@/lib/project-request-email";

interface ReceiptInput {
  fullName: string;
  email: string;
  businessName: string;
  packageLabel: string;
  amountFormatted: string;
  referenceId: string;
  careInterest: "yes" | "maybe" | "no" | "";
}

export interface ConfirmationEmail {
  subject: string;
  html: string;
  text: string;
}

function shell(bodyHtml: string): string {
  return `<!doctype html>
<html>
  <body style="margin:0;padding:24px;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" style="width:100%;max-width:560px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">
      ${bodyHtml}
    </table>
  </body>
</html>`;
}

function headerRow(title: string, subtitle?: string): string {
  return `<tr>
    <td style="padding:24px 28px;background:#081426;">
      <p style="margin:0;color:#ffffff;font-size:16px;font-weight:700;">SHENOVA</p>
      <p style="margin:6px 0 0;color:#f8fafc;font-size:15px;">${escapeHtml(title)}</p>
      ${subtitle ? `<p style="margin:4px 0 0;color:#a8b3c7;font-size:12px;font-family:monospace;">${escapeHtml(subtitle)}</p>` : ""}
    </td>
  </tr>`;
}

function bodyRow(html: string): string {
  return `<tr><td style="padding:24px 28px;color:#111827;font-size:14px;line-height:1.6;">${html}</td></tr>`;
}

function footerRow(): string {
  return `<tr>
    <td style="padding:0 28px 24px;">
      <p style="margin:0;color:#9ca3af;font-size:11px;">
        Questions about your project? Just reply to this email.
      </p>
    </td>
  </tr>`;
}

/** The paying customer's receipt/confirmation email. Sent only after
 * Stripe's webhook confirms payment_status === "paid" — see
 * /api/stripe/webhook. */
export function buildCustomerReceiptEmail(input: ReceiptInput): ConfirmationEmail {
  const safeBusinessName = stripHeaderInjection(input.businessName) || "your project";
  const subject = `Payment confirmed — ${safeBusinessName} is officially underway (${input.referenceId})`;

  const careNote =
    input.careInterest === "yes"
      ? `<p style="margin:16px 0 0;">You also told us you're interested in <strong>Website Care</strong> (ongoing hosting, updates, and support). We'll go over the details — including cost — before anything is added to your order.</p>`
      : input.careInterest === "maybe"
      ? `<p style="margin:16px 0 0;">You mentioned you might want <strong>Website Care</strong> after launch. We'll share the details when we're closer to that point — no obligation.</p>`
      : "";

  const html = shell(
    headerRow("Payment confirmed", input.referenceId) +
      bodyRow(
        `<p style="margin:0;">Hi ${escapeHtml(input.fullName)},</p>` +
          `<p style="margin:16px 0 0;">Thank you — your payment has been confirmed and your project for <strong>${escapeHtml(
            input.businessName
          )}</strong> is officially underway.</p>` +
          `<table role="presentation" style="width:100%;margin:20px 0;border-collapse:collapse;background:#f9fafb;border-radius:8px;overflow:hidden;">
            <tr><td style="padding:14px 16px;color:#6b7280;font-size:13px;">Package</td><td style="padding:14px 16px;text-align:right;color:#111827;font-size:14px;font-weight:600;">${escapeHtml(
              input.packageLabel
            )}</td></tr>
            <tr><td style="padding:0 16px 14px;color:#6b7280;font-size:13px;">Amount paid</td><td style="padding:0 16px 14px;text-align:right;color:#111827;font-size:14px;font-weight:600;">${escapeHtml(
              input.amountFormatted
            )}</td></tr>
            <tr><td style="padding:0 16px 14px;color:#6b7280;font-size:13px;">Reference</td><td style="padding:0 16px 14px;text-align:right;color:#111827;font-size:14px;font-family:monospace;">${escapeHtml(
              input.referenceId
            )}</td></tr>
          </table>` +
          `<p style="margin:0 0 8px;font-weight:600;color:#081426;">What happens next</p>` +
          `<ol style="margin:0;padding-left:20px;color:#111827;">
            <li style="margin-bottom:6px;">We'll review the project details you submitted.</li>
            <li style="margin-bottom:6px;">We'll reach out using your preferred contact method within 1–2 business days to confirm scope and, if needed, collect any remaining assets (logo, photos, content).</li>
            <li>We'll keep you updated as your site comes together.</li>
          </ol>` +
          careNote +
          `<p style="margin:20px 0 0;color:#6b7280;font-size:12px;">Keep this email as your receipt. If anything above looks off, just reply — we'll sort it out.</p>`
      ) +
      footerRow()
  );

  const text = [
    "SHENOVA — Payment confirmed",
    `Reference: ${input.referenceId}`,
    "",
    `Hi ${input.fullName},`,
    "",
    `Thank you — your payment has been confirmed and your project for ${input.businessName} is officially underway.`,
    "",
    `Package: ${input.packageLabel}`,
    `Amount paid: ${input.amountFormatted}`,
    `Reference: ${input.referenceId}`,
    "",
    "What happens next:",
    "  1. We'll review the project details you submitted.",
    "  2. We'll reach out using your preferred contact method within 1–2 business days to confirm scope and, if needed, collect any remaining assets (logo, photos, content).",
    "  3. We'll keep you updated as your site comes together.",
    "",
    "Keep this email as your receipt. Questions? Just reply.",
  ].join("\n");

  return { subject, html, text };
}

interface InternalPaymentConfirmedInput {
  fullName: string;
  businessName: string;
  packageLabel: string;
  amountFormatted: string;
  referenceId: string;
}

/** Short internal notice that a project already detailed in the
 * "project submitted" email has now been paid for. Never includes
 * card numbers or other sensitive payment data — SHENOVA never has
 * access to those with Stripe Checkout, and this email intentionally
 * carries only what's needed to match the payment to the earlier
 * project brief. */
export function buildInternalPaymentConfirmedEmail(
  input: InternalPaymentConfirmedInput
): ConfirmationEmail {
  const safeBusinessName = stripHeaderInjection(input.businessName) || "New request";
  const subject = `Payment received — ${safeBusinessName} (${input.referenceId})`;

  const html = shell(
    headerRow("Payment received", input.referenceId) +
      bodyRow(
        `<p style="margin:0;">${escapeHtml(input.fullName)} completed payment for <strong>${escapeHtml(
          input.packageLabel
        )}</strong> (${escapeHtml(input.amountFormatted)}).</p>` +
          `<p style="margin:12px 0 0;">Business: ${htmlEscapeLines(input.businessName)}</p>` +
          `<p style="margin:12px 0 0;color:#6b7280;font-size:13px;">Full project details were sent separately when the request was first submitted — search this inbox for reference ${escapeHtml(
            input.referenceId
          )}.</p>`
      )
  );

  const text = [
    "SHENOVA — Payment received",
    `Reference: ${input.referenceId}`,
    "",
    `${input.fullName} completed payment for ${input.packageLabel} (${input.amountFormatted}).`,
    `Business: ${input.businessName}`,
    "",
    `Full project details were sent separately when the request was first submitted — search for reference ${input.referenceId}.`,
  ].join("\n");

  return { subject, html, text };
}
