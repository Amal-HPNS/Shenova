/**
 * Generates the single customer-facing identifier used across the
 * confirmation page, both customer and internal emails, and Stripe
 * metadata/client_reference_id. Deliberately never a database ID or a
 * raw Stripe session/payment-intent ID — those are internal, and one
 * of them (the session ID) is already exposed in the success URL for
 * Stripe's own redirect mechanics, which is a different concern from
 * "the ID we ask a customer to quote in an email."
 *
 * Format: "SHV-" + 6 random characters from a charset that excludes
 * visually-ambiguous characters (0/O, 1/I/L) so it reads and types
 * back correctly over the phone or from a screenshot.
 */
import { randomInt } from "crypto";

const CHARSET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
const LENGTH = 6;

export function generateReferenceId(): string {
  let suffix = "";
  for (let i = 0; i < LENGTH; i++) {
    suffix += CHARSET[randomInt(0, CHARSET.length)];
  }
  return `SHV-${suffix}`;
}
