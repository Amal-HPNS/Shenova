/**
 * Shared types, option lists, and validation for the /start Project
 * INQUIRY form. Kept separate from the components so the form and the
 * server-side validator (inquiry-validation.ts) can both import the
 * same source of truth.
 *
 * SHENOVA runs an inquiry-first sales process (see the architecture
 * report): submitting this form never charges anyone. It captures the
 * lead — a short, fast inquiry — SHENOVA reviews it and reaches out
 * personally, and everything more detailed (exact pages, features,
 * assets on hand, goals, timeline) is gathered in that follow-up
 * conversation, not upfront. This is a deliberate rebuild of what was
 * previously a 5-step, much more detailed form — see the report on
 * why: a long visible multi-step process was costing leads before
 * SHENOVA ever got the chance to talk to them.
 *
 * ONE screen, ~9 fields:
 *   Name, Business name, Phone, Email, Business type,
 *   Current website? (Yes/No, URL only if Yes),
 *   Package interest, Payment preference, an optional short message.
 *
 * The database and its server-side validator still accept every one
 * of the OLDER, more detailed fields (requestedPages, features,
 * assets, brandingStatus, designNotes, launchTimeframe, careInterest,
 * websiteGoals, serviceArea, projectDescription) — they're simply not
 * collected by this shorter public form anymore. Nothing was removed
 * from the schema or the API contract; a future internal/detailed
 * form (or SHENOVA's own follow-up tooling) can still populate them
 * against the exact same /api/inquiries endpoint. See
 * inquiry-validation.ts's comment for how that split works.
 */

export type ContactMethod = "email" | "text" | "phone" | "either";
export type WebsiteNeed = "new" | "redesign";
export type HasExistingWebsite = "yes" | "no";
export type PackageInterest = "starter" | "business" | "max" | "unsure";
export type PaymentPreference = "one_time" | "monthly" | "unsure";
export type Feature =
  | "contact-form"
  | "booking"
  | "payments"
  | "ecommerce"
  | "listings"
  | "gallery"
  | "menu"
  | "quote"
  | "other"
  | "not-sure";
export type Asset =
  | "logo"
  | "brand-colors"
  | "content"
  | "photos"
  | "product-info"
  | "existing-website"
  | "none";
export type CareInterest = "yes" | "maybe" | "no";
export type BrandingStatus = "existing" | "refresh" | "new";
export type LaunchTimeframe = "asap" | "few-weeks" | "flexible" | "specific";

export interface StartFormState {
  fullName: string;
  businessName: string;
  phone: string;
  email: string;
  businessType: string;

  hasExistingWebsite: HasExistingWebsite | "";
  /** Only meaningful (and only shown) when hasExistingWebsite === "yes". */
  existingWebsiteUrl: string;

  packageInterest: PackageInterest | "";
  paymentPreference: PaymentPreference | "";

  /** "Anything you'd like us to know?" — optional, short. Maps to the
   * database's additional_notes column. */
  message: string;
}

export const EMPTY_FORM_STATE: StartFormState = {
  fullName: "",
  businessName: "",
  phone: "",
  email: "",
  businessType: "",
  hasExistingWebsite: "",
  existingWebsiteUrl: "",
  packageInterest: "",
  paymentPreference: "",
  message: "",
};

// Bumped from v3 — the form's shape changed again (short inquiry, no
// steps), so an old draft sitting in a tab's sessionStorage is
// deliberately never restored into the new shape.
export const STORAGE_KEY = "shenova.start.inquiry.v4";

export const PACKAGE_OPTIONS: {
  value: PackageInterest;
  label: string;
  description: string;
}[] = [
  { value: "starter", label: "Starter", description: "Up to 3 pages" },
  { value: "business", label: "Business", description: "Up to 7 pages" },
  {
    value: "max",
    label: "Max",
    description:
      "The most complete package — larger sites, e-commerce, advanced integrations",
  },
  {
    value: "unsure",
    label: "Not Sure",
    description: "We'll help you find the right fit.",
  },
];

/** Copy deliberately avoids anything that reads as financing or an
 * installment plan — the Monthly Website Plan is a subscription for
 * continued use, not a way to pay off the site over time. See the
 * report's business-model section for the full explanation. */
export const PAYMENT_PREFERENCE_OPTIONS: {
  value: PaymentPreference;
  label: string;
  description: string;
}[] = [
  {
    value: "one_time",
    label: "One-Time",
    description: "Pay once for your website.",
  },
  {
    value: "monthly",
    label: "Monthly Website Plan",
    description: "A low monthly price to keep your website active.",
  },
  {
    value: "unsure",
    label: "Not Sure",
    description: "We'll help you decide when we talk.",
  },
];

export const HAS_EXISTING_WEBSITE_OPTIONS: {
  value: HasExistingWebsite;
  label: string;
}[] = [
  { value: "no", label: "No" },
  { value: "yes", label: "Yes" },
];

// --- The following option lists and types are no longer rendered by
// this short public form, but stay exported: inquiry-validation.ts
// still accepts (never requires) these fields so the database and API
// remain capable of the more detailed intake a future internal tool
// could send to the same endpoint — see this file's header comment
// and the report's "backend/database preservation" section. -----------

export const WEBSITE_NEED_OPTIONS: {
  value: WebsiteNeed;
  label: string;
  description: string;
}[] = [
  {
    value: "new",
    label: "A brand-new website",
    description: "I don't have a website yet.",
  },
  {
    value: "redesign",
    label: "Redesign my existing website",
    description: "I already have a site.",
  },
];

export const CONTACT_METHOD_OPTIONS: { value: ContactMethod; label: string }[] = [
  { value: "email", label: "Email" },
  { value: "text", label: "Text" },
  { value: "phone", label: "Phone" },
  { value: "either", label: "Phone or email" },
];

export const FEATURE_OPTIONS: { value: Feature; label: string }[] = [
  { value: "contact-form", label: "Contact form" },
  { value: "booking", label: "Booking / appointments" },
  { value: "payments", label: "Payments" },
  { value: "ecommerce", label: "Online store / e-commerce" },
  { value: "listings", label: "Product or service listings" },
  { value: "gallery", label: "Photo gallery" },
  { value: "menu", label: "Menu" },
  { value: "quote", label: "Quote request" },
  { value: "other", label: "Other" },
  { value: "not-sure", label: "Not sure yet" },
];

export const ASSET_OPTIONS: { value: Asset; label: string }[] = [
  { value: "logo", label: "Logo" },
  { value: "brand-colors", label: "Brand colors" },
  { value: "content", label: "Website text/content" },
  { value: "photos", label: "Photos" },
  { value: "product-info", label: "Product/service information" },
  { value: "existing-website", label: "Existing website" },
  { value: "none", label: "None yet" },
];

export const CARE_INTEREST_OPTIONS: { value: CareInterest; label: string }[] = [
  { value: "yes", label: "Yes, I'm interested" },
  { value: "maybe", label: "Maybe — tell me more" },
  { value: "no", label: "Not right now" },
];

export const BRANDING_STATUS_OPTIONS: {
  value: BrandingStatus;
  label: string;
  description: string;
}[] = [
  {
    value: "existing",
    label: "I have branding I want to keep",
    description: "Logo, colors, and style are set.",
  },
  {
    value: "refresh",
    label: "I have some branding, open to suggestions",
    description: "A starting point, not locked in.",
  },
  { value: "new", label: "Starting fresh", description: "No existing branding yet." },
];

export const LAUNCH_TIMEFRAME_OPTIONS: { value: LaunchTimeframe; label: string }[] = [
  { value: "asap", label: "As soon as possible" },
  { value: "few-weeks", label: "In the next few weeks" },
  { value: "flexible", label: "No rush — flexible" },
  { value: "specific", label: "I have a specific date in mind" },
];

// --- Shared validation helpers ----------------------------------------

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim());
}

export function isValidPhone(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7;
}

/**
 * Loose URL format check shared by the client and the server so
 * "valid" means exactly the same thing in both places. Accepts a bare
 * domain (no scheme) by retrying with an `https://` prefix, since
 * that's the shape most customers will actually type into this field.
 */
export function isValidUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  const candidates = /^https?:\/\//i.test(trimmed)
    ? [trimmed]
    : [`https://${trimmed}`];
  return candidates.some((candidate) => {
    try {
      const url = new URL(candidate);
      return url.hostname.includes(".");
    } catch {
      return false;
    }
  });
}

export type FieldErrors = Partial<Record<keyof StartFormState, string>>;

/**
 * Single validation pass for the whole (short) form — there's only
 * one screen now, so there's no per-step validator to split this
 * across anymore.
 */
export function validateInquiryForm(state: StartFormState): FieldErrors {
  const errors: FieldErrors = {};

  if (!state.fullName.trim()) errors.fullName = "Enter your name.";

  if (!state.businessName.trim())
    errors.businessName = "Enter your business name.";

  if (!state.phone.trim()) errors.phone = "Enter a phone number.";
  else if (!isValidPhone(state.phone)) errors.phone = "Enter a valid phone number.";

  if (!state.email.trim()) errors.email = "Enter your email address.";
  else if (!isValidEmail(state.email)) errors.email = "Enter a valid email address.";

  if (!state.businessType.trim())
    errors.businessType = "Tell us what kind of business it is.";

  if (!state.hasExistingWebsite)
    errors.hasExistingWebsite = "Choose an option.";

  if (state.hasExistingWebsite === "yes") {
    if (!state.existingWebsiteUrl.trim()) {
      errors.existingWebsiteUrl = "Enter your website URL.";
    } else if (!isValidUrl(state.existingWebsiteUrl)) {
      errors.existingWebsiteUrl = "Enter a valid website URL.";
    }
  }

  if (!state.packageInterest)
    errors.packageInterest = "Choose an option — \"not sure\" is fine.";

  if (!state.paymentPreference)
    errors.paymentPreference = "Choose an option — \"not sure yet\" is fine.";

  return errors;
}

export function hasErrors(errors: FieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

/** Look up a human-readable label for a stored option value — used to
 * render the confirmation screen and the notification emails. */
export function labelFor(
  options: { value: string; label: string }[],
  value: string
): string | undefined {
  return options.find((o) => o.value === value)?.label;
}
