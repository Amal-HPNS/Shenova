/**
 * Shared types, option lists, and validation for the /start Project
 * Request form. Kept separate from the components so the step files and
 * the orchestrator can both import the same source of truth.
 *
 * Step shape (5 steps — the last two are "Review" and "Payment"):
 *   1. Your Business   — who they are, what business, where
 *   2. Your Website     — what they need, package, functionality
 *   3. Project Details  — description, assets, design notes, timeline, Care
 *   4. Review           — read-only summary + consent, before anything happens
 *   5. Payment           — Stripe Checkout redirect (Starter/Business) or
 *                          final submit with no charge (Custom/"not sure")
 */

export type ContactMethod = "email" | "text" | "phone";
export type WebsiteNeed = "new" | "redesign";
export type PackageInterest = "starter" | "business" | "custom" | "unsure";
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

/** Packages with a fixed, publicly-posted one-time price go through
 * real Stripe Checkout at that exact price. "Custom" is explicitly
 * "starting at $499" (scoped per project) and "unsure" has no chosen
 * package at all — neither has a price a server can safely charge
 * without a human setting the real scoped amount first, so both are
 * submitted as a request with no payment collected, same as today.
 * This is the single source of truth both the form and the server use
 * to decide which path a submission takes — see /api/checkout and
 * /api/project-request. */
export function isPayablePackage(
  pkg: PackageInterest | ""
): pkg is "starter" | "business" {
  return pkg === "starter" || pkg === "business";
}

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
  packageInterest: PackageInterest | "";
  features: Feature[];
  otherFeatureDetail: string;

  // Step 3 — Project Details
  projectDescription: string;
  assets: Asset[];
  brandingStatus: BrandingStatus | "";
  designNotes: string;
  launchTimeframe: LaunchTimeframe | "";
  careInterest: CareInterest | "";

  // Step 4 — Review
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
  packageInterest: "",
  features: [],
  otherFeatureDetail: "",

  projectDescription: "",
  assets: [],
  brandingStatus: "",
  designNotes: "",
  launchTimeframe: "",
  careInterest: "",

  agreedToTerms: false,
};

export const STORAGE_KEY = "shenova.start.request.v2";

export const STEPS = [
  { number: 1, label: "Your Business" },
  { number: 2, label: "Your Website" },
  { number: 3, label: "Project Details" },
  { number: 4, label: "Review" },
  { number: 5, label: "Payment" },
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
    description: "Starting from scratch.",
  },
  {
    value: "redesign",
    label: "Redesign my existing website",
    description: "I already have a site.",
  },
];

/** Prices here are display copy only — the server NEVER trusts a
 * client-supplied amount. The actual charge for Starter/Business is
 * computed server-side in src/lib/stripe.ts from these exact figures,
 * so this is the one place either would ever need to change. */
export const PACKAGE_OPTIONS: {
  value: PackageInterest;
  label: string;
  description: string;
}[] = [
  { value: "starter", label: "Starter — $150", description: "Up to 3 pages" },
  { value: "business", label: "Business — $299", description: "Up to 7 pages" },
  {
    value: "custom",
    label: "Custom — Starting at $499",
    description: "Advanced or larger projects. We'll follow up with a scoped quote before anything is charged.",
  },
  {
    value: "unsure",
    label: "I'm not sure — help me choose",
    description: "We'll help you find the right fit before anything is charged.",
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

/** Step 2 validation — what they need, and which package interests them. */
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

  if (!state.packageInterest)
    errors.packageInterest = "Choose an option — \"not sure\" is fine.";

  return errors;
}

/**
 * Step 3 is intentionally low-friction: nothing new added here is
 * marked "Required" in the brief, so there's nothing to block
 * submission on. Kept as a function (rather than an empty object) so
 * validation stays consistent and easy to extend later.
 */
export function validateStep3(): FieldErrors {
  return {};
}

/** Step 4 (Review) has exactly one requirement: the consent checkbox. */
export function validateStep4(state: StartFormState): FieldErrors {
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
