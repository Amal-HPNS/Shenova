/**
 * Shared types, option lists, and validation for the /start Project
 * INQUIRY form. Kept separate from the components so the step files
 * and the orchestrator can both import the same source of truth.
 *
 * SHENOVA runs an inquiry-first sales process (see the architecture
 * report): submitting this form never charges anyone. It records a
 * detailed project inquiry, SHENOVA reviews it and reaches out
 * personally, and only after both sides agree does any payment
 * conversation happen — entirely outside this form, later.
 *
 * Step shape (5 steps, all of them real form/review screens — there is
 * no payment step and nothing here ever calls Stripe):
 *   1. Your Business              — who they are, what business, where
 *   2. Your Website                — what they need, features, pages
 *   3. Project Details             — description, goals, assets, timeline
 *   4. Plan & Payment Preference   — package interest + how they'd
 *                                    prefer to pay (interest only —
 *                                    see isPayablePackage's removal
 *                                    note below)
 *   5. Review & Submit             — read-only summary + consent,
 *                                    explicit "no payment today" copy
 */

export type ContactMethod = "email" | "text" | "phone";
export type WebsiteNeed = "new" | "redesign";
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
  // Step 1 — Your Business
  fullName: string;
  email: string;
  phone: string;
  preferredContact: ContactMethod | "";
  businessName: string;
  businessType: string;
  serviceArea: string;

  // Step 2 — Your Website
  websiteNeed: WebsiteNeed | "";
  currentWebsiteUrl: string;
  requestedPages: string;
  features: Feature[];
  otherFeatureDetail: string;

  // Step 3 — Project Details
  projectDescription: string;
  websiteGoals: string;
  assets: Asset[];
  brandingStatus: BrandingStatus | "";
  designNotes: string;
  launchTimeframe: LaunchTimeframe | "";
  careInterest: CareInterest | "";
  additionalNotes: string;

  // Step 4 — Plan & Payment Preference (interest only — see
  // isPayablePackage's removal note in this file's history; nothing
  // here charges anyone or creates a Stripe subscription)
  packageInterest: PackageInterest | "";
  paymentPreference: PaymentPreference | "";

  // Step 5 — Review & Submit
  agreedToTerms: boolean;
}

export const EMPTY_FORM_STATE: StartFormState = {
  fullName: "",
  email: "",
  phone: "",
  preferredContact: "",
  businessName: "",
  businessType: "",
  serviceArea: "",

  websiteNeed: "",
  currentWebsiteUrl: "",
  requestedPages: "",
  features: [],
  otherFeatureDetail: "",

  projectDescription: "",
  websiteGoals: "",
  assets: [],
  brandingStatus: "",
  designNotes: "",
  launchTimeframe: "",
  careInterest: "",
  additionalNotes: "",

  packageInterest: "",
  paymentPreference: "",

  agreedToTerms: false,
};

// Bumped from v2 — the form's shape changed (new inquiry-first fields,
// no payment step), so a v2 draft sitting in an old tab's
// sessionStorage is deliberately never restored into the new shape.
export const STORAGE_KEY = "shenova.start.inquiry.v3";

export const STEPS = [
  { number: 1, label: "Your Business" },
  { number: 2, label: "Your Website" },
  { number: 3, label: "Project Details" },
  { number: 4, label: "Plan & Payment" },
  { number: 5, label: "Review & Submit" },
] as const;

export const CONTACT_METHOD_OPTIONS: { value: ContactMethod; label: string }[] = [
  { value: "email", label: "Email" },
  { value: "text", label: "Text" },
  { value: "phone", label: "Phone" },
];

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

/** Display names only — no prices baked in, since the price a
 * customer sees now depends on payment preference too (one-time vs.
 * monthly) and lives in src/lib/pricing.ts. Use PRICING_CONFIG (and
 * the Step 4 UI) wherever an actual dollar figure needs to be shown. */
export const PACKAGE_OPTIONS: {
  value: PackageInterest;
  label: string;
  description: string;
}[] = [
  { value: "starter", label: "Starter", description: "Up to 3 pages" },
  { value: "business", label: "Business", description: "Up to 7 pages" },
  { value: "max", label: "Max", description: "The most complete package — larger sites, e-commerce, advanced integrations" },
  {
    value: "unsure",
    label: "I'm not sure — help me choose",
    description: "We'll help you find the right fit. Nothing is charged today either way.",
  },
];

export const PAYMENT_PREFERENCE_OPTIONS: {
  value: PaymentPreference;
  label: string;
  description: string;
}[] = [
  {
    value: "one_time",
    label: "One-time payment",
    description: "Pay once for the build.",
  },
  {
    value: "monthly",
    label: "Monthly payment",
    description: "Spread the cost out over time.",
  },
  {
    value: "unsure",
    label: "Not sure yet",
    description: "We can go over the options when we talk.",
  },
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

export const CARE_INTEREST_OPTIONS: {
  value: CareInterest;
  label: string;
}[] = [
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
  {
    value: "new",
    label: "Starting fresh",
    description: "No existing branding yet.",
  },
];

export const LAUNCH_TIMEFRAME_OPTIONS: {
  value: LaunchTimeframe;
  label: string;
}[] = [
  { value: "asap", label: "As soon as possible" },
  { value: "few-weeks", label: "In the next few weeks" },
  { value: "flexible", label: "No rush — flexible" },
  { value: "specific", label: "I have a specific date in mind" },
];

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
 * domain like "yourbusiness.com" (no scheme) by retrying with an
 * `https://` prefix, since that's the shape most customers will
 * actually type into this field.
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
 * Step 1 validation. Only the fields explicitly marked "Required" in the
 * brief are enforced; Phone becomes required only when the customer picks
 * Text or Phone as their preferred contact method.
 */
export function validateStep1(state: StartFormState): FieldErrors {
  const errors: FieldErrors = {};

  if (!state.fullName.trim()) errors.fullName = "Enter your full name.";

  if (!state.email.trim()) errors.email = "Enter your email address.";
  else if (!isValidEmail(state.email))
    errors.email = "Enter a valid email address.";

  if (!state.preferredContact)
    errors.preferredContact = "Choose how we should reach you.";

  if (
    (state.preferredContact === "text" || state.preferredContact === "phone") &&
    !state.phone.trim()
  ) {
    errors.phone = "Enter a phone number so we can reach you this way.";
  } else if (state.phone.trim() && !isValidPhone(state.phone)) {
    errors.phone = "Enter a valid phone number.";
  }

  if (!state.businessName.trim())
    errors.businessName = "Enter your business name.";

  if (!state.businessType.trim())
    errors.businessType = "Tell us what kind of business it is.";

  return errors;
}

/** Step 2 validation — what they need for the website itself. Package
 * choice now lives in Step 4, not here. */
export function validateStep2(state: StartFormState): FieldErrors {
  const errors: FieldErrors = {};

  if (!state.websiteNeed)
    errors.websiteNeed = "Choose an option so we know where to start.";

  // Only a redesign has an existing site to point us to — a brand-new
  // website customer has nothing to enter here, so the field stays
  // untouched (and unrequired) unless "Redesign" is selected.
  if (state.websiteNeed === "redesign") {
    if (!state.currentWebsiteUrl.trim()) {
      errors.currentWebsiteUrl = "Enter your current website URL.";
    } else if (!isValidUrl(state.currentWebsiteUrl)) {
      errors.currentWebsiteUrl = "Enter a valid website URL.";
    }
  }

  return errors;
}

/**
 * Step 3 is intentionally low-friction: nothing here is marked
 * "Required" in the brief, so there's nothing to block submission on.
 * Kept as a function (rather than an empty object) so validation stays
 * consistent and easy to extend later.
 */
export function validateStep3(): FieldErrors {
  return {};
}

/** Step 4 — Plan & Payment Preference. Both are required: SHENOVA
 * needs to know at minimum "which package are you interested in" (an
 * explicit "not sure" is a fully valid, encouraged answer) and "how
 * would you prefer to pay" (an explicit "not sure yet" is likewise
 * valid) before the inquiry is complete enough to review. */
export function validateStep4(state: StartFormState): FieldErrors {
  const errors: FieldErrors = {};
  if (!state.packageInterest)
    errors.packageInterest = "Choose an option — \"not sure\" is fine.";
  if (!state.paymentPreference)
    errors.paymentPreference = "Choose an option — \"not sure yet\" is fine.";
  return errors;
}

/** Step 5 (Review & Submit) has exactly one requirement: the consent
 * checkbox, which itself makes explicit that no payment is being
 * taken today. */
export function validateStep5(state: StartFormState): FieldErrors {
  const errors: FieldErrors = {};
  if (!state.agreedToTerms) {
    errors.agreedToTerms = "Please confirm before continuing.";
  }
  return errors;
}

export function hasErrors(errors: FieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

/** Look up a human-readable label for a stored option value — used to
 * render the review summary from raw form state. */
export function labelFor(
  options: { value: string; label: string }[],
  value: string
): string | undefined {
  return options.find((o) => o.value === value)?.label;
}
