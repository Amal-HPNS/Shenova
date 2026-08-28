/**
 * Drizzle schema for the `inquiries` table — the single source of
 * truth for every SHENOVA project inquiry submitted through /start.
 *
 * Design notes (see the final report for the full rationale):
 *
 *  - The database is authoritative. Email (see src/lib/email/*) is a
 *    notification layer only — an inquiry is "successfully submitted"
 *    the moment this row commits, regardless of whether any email
 *    later succeeds or fails.
 *
 *  - `status` defaults to "inquiry_received" and is typed as a plain
 *    text column (constrained by the STATUS_VALUES/PAYMENT_* arrays
 *    below at the application layer, not a Postgres ENUM) so adding a
 *    future status is a one-line change here rather than a migration
 *    that alters a native enum type. None of these internal statuses
 *    are exposed publicly anywhere in the app today.
 *
 *  - Every field a customer actually submits is stored as its own
 *    typed column so the full inquiry can be reconstructed and
 *    queried directly with SQL — no single opaque JSON blob holding
 *    the real submission. `requestedFeatures` is the one deliberate
 *    exception: it's an open multi-select array with no independent
 *    query value of its own, so it's stored as jsonb.
 *
 *  - Payment fields (payment_method, payment_status, ...,
 *    stripe_customer_id, ...) are all nullable and unused by the
 *    current inquiry-first flow. They exist now so a future
 *    "approved project" payment stage can attach to the SAME row
 *    without a schema migration blocking that work later. See
 *    src/lib/payment-lifecycle.ts for the allowed value sets.
 */
import {
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
  unique,
} from "drizzle-orm/pg-core";

export const inquiries = pgTable(
  "inquiries",
  {
    id: serial("id").primaryKey(),

    // Server-generated, customer-facing identifier — see
    // src/lib/reference-id.ts. Never trusted from the client.
    referenceId: text("reference_id").notNull(),

    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),

    // --- Idempotency / duplicate-submit protection -----------------
    // A client-generated UUID minted once per form mount (see
    // start-form.ts) and sent with the submission. A unique index on
    // this column turns "the network retried my POST" or "I double-
    // clicked Submit" into a harmless no-op insert conflict instead of
    // a second lead — see /api/inquiries for how this is used.
    submissionToken: text("submission_token").notNull(),

    // --- Contact -----------------------------------------------------
    customerName: text("customer_name").notNull(),
    email: text("email").notNull(),
    phone: text("phone").notNull().default(""),
    preferredContactMethod: text("preferred_contact_method").notNull(),

    // --- Business ------------------------------------------------------
    businessName: text("business_name").notNull(),
    businessType: text("business_type").notNull(),
    serviceArea: text("service_area").notNull().default(""),

    // --- Website ---------------------------------------------------
    existingWebsiteUrl: text("existing_website_url").notNull().default(""),
    // "new" | "redesign" — whether they currently have a website.
    websiteType: text("website_type").notNull(),
    requestedPages: text("requested_pages").notNull().default(""),
    requestedFeatures: jsonb("requested_features")
      .$type<string[]>()
      .notNull()
      .default([]),
    otherFeatureDetail: text("other_feature_detail").notNull().default(""),

    // --- Project details ---------------------------------------------
    projectDescription: text("project_description").notNull().default(""),
    websiteGoals: text("website_goals").notNull().default(""),
    // Tri-state: "yes" | "no" | "unsure" — kept independent booleans
    // (rather than one combined field) so each is directly queryable.
    hasLogo: text("has_logo").notNull().default("unsure"),
    hasPhotos: text("has_photos").notNull().default("unsure"),
    hasContent: text("has_content").notNull().default("unsure"),
    brandingStatus: text("branding_status").notNull().default(""),
    designNotes: text("design_notes").notNull().default(""),
    launchTimeframe: text("launch_timeframe").notNull().default(""),
    careInterest: text("care_interest").notNull().default(""),
    additionalNotes: text("additional_notes").notNull().default(""),

    // --- Plan & payment preference (INTEREST ONLY — see section 13/14
    // of the architecture brief this schema implements: an inquiry is
    // never a binding purchase, and a "monthly" preference here never
    // creates a Stripe subscription by itself) ----------------------
    packageInterest: text("package_interest").notNull(), // starter | business | max | unsure
    paymentPreference: text("payment_preference").notNull(), // one_time | monthly | unsure

    // Server-computed snapshot of exactly what pricing the customer
    // saw for their selected package at submission time — see
    // buildPriceSnapshot in src/lib/pricing.ts. Null when
    // packageInterest is "unsure" (no package, no price to snapshot).
    displayedOneTimePrice: integer("displayed_one_time_price"),
    displayedMonthlyRegularPrice: integer("displayed_monthly_regular_price"),
    displayedMonthlySalePrice: integer("displayed_monthly_sale_price"),
    priceOfferCode: text("price_offer_code"),

    // --- Internal pipeline state (not exposed publicly) -------------
    status: text("status").notNull().default("inquiry_received"),
    internalNotes: text("internal_notes").notNull().default(""),

    // --- Future payment stage — nullable, unused today. See
    // src/lib/payment-lifecycle.ts for the allowed value sets. Kept on
    // the same row (rather than a separate table) deliberately: at
    // this project's scale, one inquiry maps to at most one eventual
    // payment arrangement, and keeping them together means the future
    // "approved project" work never has to write a join to answer
    // "what was this person quoted / how are they paying." ------------
    paymentMethod: text("payment_method"), // stripe | zelle | manual | other
    paymentStatus: text("payment_status").notNull().default("not_required_yet"),
    paymentStructure: text("payment_structure"), // one_time | monthly
    agreedPrice: integer("agreed_price"),
    agreedMonthlyPrice: integer("agreed_monthly_price"),
    stripeCustomerId: text("stripe_customer_id"),
    stripeCheckoutSessionId: text("stripe_checkout_session_id"),
    stripeSubscriptionId: text("stripe_subscription_id"),
    stripePaymentIntentId: text("stripe_payment_intent_id"),
    manualPaymentNote: text("manual_payment_note"),
    paidAt: timestamp("paid_at", { withTimezone: true }),

    // --- Best-effort delivery bookkeeping (email is a notification
    // layer only — these never gate whether the inquiry itself
    // "succeeded"; see /api/inquiries) --------------------------------
    internalEmailSentAt: timestamp("internal_email_sent_at", {
      withTimezone: true,
    }),
    customerEmailSentAt: timestamp("customer_email_sent_at", {
      withTimezone: true,
    }),

    honeypotTripped: boolean("honeypot_tripped").notNull().default(false),
  },
  (table) => [
    unique("inquiries_reference_id_unique").on(table.referenceId),
    unique("inquiries_submission_token_unique").on(table.submissionToken),
    index("inquiries_email_idx").on(table.email),
    index("inquiries_status_idx").on(table.status),
    index("inquiries_created_at_idx").on(table.createdAt),
  ]
);

export type InquiryRow = typeof inquiries.$inferSelect;
export type NewInquiryRow = typeof inquiries.$inferInsert;
