/**
 * Allowed value sets for the future payment-stage columns on
 * `inquiries` (see src/lib/db/schema.ts). Nothing in the current
 * customer-facing inquiry flow writes any of these — they exist so a
 * future "approved project" payment stage has a well-typed place to
 * land without another schema migration. Kept as a standalone module
 * (rather than folded into pricing.ts or the schema file) so it's
 * obvious this is forward-looking scaffolding, not active logic.
 */

export const INQUIRY_STATUS_VALUES = [
  "inquiry_received",
  "reviewing",
  "contacted",
  "sample_prepared",
  "sample_sent",
  "approved",
  "awaiting_payment",
  "paid",
  "in_progress",
  "completed",
  "declined",
  "canceled",
] as const;
export type InquiryStatus = (typeof INQUIRY_STATUS_VALUES)[number];

export const PAYMENT_METHOD_VALUES = ["stripe", "zelle", "manual", "other"] as const;
export type PaymentMethod = (typeof PAYMENT_METHOD_VALUES)[number];

export const PAYMENT_STATUS_VALUES = [
  "not_required_yet",
  "awaiting_payment",
  "paid",
  "partially_paid",
  "failed",
  "refunded",
  "canceled",
] as const;
export type PaymentStatus = (typeof PAYMENT_STATUS_VALUES)[number];

export const PAYMENT_STRUCTURE_VALUES = ["one_time", "monthly"] as const;
export type PaymentStructure = (typeof PAYMENT_STRUCTURE_VALUES)[number];
