/**
 * Small HTML-email helpers shared by every email builder in this
 * project (inquiry notification, inquiry confirmation, and the
 * currently-dormant Stripe payment-confirmation emails). Moved out of
 * the old project-request-email.ts into its own module so builders
 * don't depend on each other for basic escaping utilities.
 */

/** Escapes the five HTML-significant characters so nothing a customer
 * types — including deliberately malicious markup — can render as an
 * element, attribute, or break out of its containing tag in an email
 * body. Applied to every piece of user-supplied text before it's
 * interpolated into HTML. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Strips characters that could inject extra headers/lines into a
 * Subject or Reply-To value (CR/LF). Email body text intentionally
 * does NOT go through this — its line breaks are wanted content, not
 * a header-injection risk once it's inside the HTML body. */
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
