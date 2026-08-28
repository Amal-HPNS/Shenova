/**
 * Server-side validation for POST /api/inquiries.
 *
 * The browser already validates with validateStep1..validateStep5 from
 * ./start-form, but that's UX only — nothing stops a request from
 * hitting the API directly with arbitrary JSON. Everything here treats
 * the request body as `unknown` and re-derives a trusted
 * InquiryData from scratch, reusing the same option lists and types
 * from start-form.ts so client and server can't silently drift apart.
 *
 * This replaces the old project-request-validation.ts (no-payment-only
 * path) now that every submission through /start is an inquiry — there
 * is no separate payable-package/Stripe branch to gate here anymore.
 */
import {
  ASSET_OPTIONS,
  BRANDING_STATUS_OPTIONS,
  CARE_INTEREST_OPTIONS,
  CONTACT_METHOD_OPTIONS,
  FEATURE_OPTIONS,
  LAUNCH_TIMEFRAME_OPTIONS,
  PACKAGE_OPTIONS,
  PAYMENT_PREFERENCE_OPTIONS,
  WEBSITE_NEED_OPTIONS,
  isValidEmail,
  isValidPhone,
  isValidUrl,
  type Asset,
  type BrandingStatus,
  type CareInterest,
  type ContactMethod,
  type Feature,
  type LaunchTimeframe,
  type PackageInterest,
  type PaymentPreference,
  type WebsiteNeed,
} from "@/lib/start-form";

// Generous but finite caps so a malicious or malformed payload can't
// bloat the notification email or the request body indefinitely. Well
// above anything a real customer would type in any single field.
const MAX = {
  fullName: 200,
  email: 254,
  phone: 40,
  businessName: 200,
  businessType: 200,
  serviceArea: 200,
  currentWebsiteUrl: 500,
  requestedPages: 500,
  otherFeatureDetail: 500,
  projectDescription: 5000,
  websiteGoals: 2000,
  designNotes: 2000,
  additionalNotes: 2000,
  submissionToken: 100,
} as const;

const MAX_ARRAY_ITEMS = 20;

/** Tri-state used for "do you already have a logo/photos/content" —
 * derived server-side from the `assets` multi-select rather than three
 * separate form fields (see the final report for why), but modeled
 * here as its own type since it's what actually gets stored per
 * column on the inquiries table. */
export type TriState = "yes" | "no" | "unsure";

export interface InquiryData {
  fullName: string;
  email: string;
  phone: string;
  preferredContact: ContactMethod;
  businessName: string;
  businessType: string;
  serviceArea: string;

  websiteNeed: WebsiteNeed;
  currentWebsiteUrl: string;
  requestedPages: string;
  features: Feature[];
  otherFeatureDetail: string;

  projectDescription: string;
  websiteGoals: string;
  assets: Asset[];
  brandingStatus: BrandingStatus | "";
  designNotes: string;
  launchTimeframe: LaunchTimeframe | "";
  careInterest: CareInterest | "";
  additionalNotes: string;

  packageInterest: PackageInterest;
  paymentPreference: PaymentPreference;

  /** Client-generated idempotency token — see submissionToken's
   * comment on the schema. Required so /api/inquiries can de-duplicate
   * a retried or double-clicked submission. */
  submissionToken: string;
}

export type ValidationResult =
  | { kind: "bot" }
  | { kind: "invalid"; message: string }
  | { kind: "valid"; data: InquiryData };

/** Trims a value that's expected to be a string, coercing anything
 * else (missing field, wrong type, object, number...) to "" rather
 * than throwing — untrusted input, so a malformed field just becomes
 * empty instead of a 500. */
function str(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

/** Keeps only array items that are strings AND appear in the allowed
 * option list, silently dropping anything else (unknown values,
 * wrong types, a non-array). This is deliberately a filter, not a
 * hard rejection — an old client sending one stale option value
 * shouldn't fail someone's entire submission. */
function sanitizeOptionArray<T extends string>(
  value: unknown,
  allowed: readonly { value: T }[]
): T[] {
  if (!Array.isArray(value)) return [];
  const allowedSet = new Set(allowed.map((o) => o.value));
  const out: T[] = [];
  for (const item of value) {
    if (typeof item !== "string") continue;
    if (!allowedSet.has(item as T)) continue;
    if (!out.includes(item as T)) out.push(item as T);
    if (out.length >= MAX_ARRAY_ITEMS) break;
  }
  return out;
}

function isKnownOption<T extends string>(
  value: string,
  allowed: readonly { value: T }[]
): value is T {
  return allowed.some((o) => o.value === value);
}

/**
 * The one bot signal this treats as a real, blocking verdict: an
 * invisible honeypot field that no sighted or assistive-tech user can
 * ever reach, so a non-empty value here is essentially proof of an
 * automated filler. Stateless (no shared store needed), so it applies
 * identically across any number of serverless instances, unlike the
 * IP rate limiter in route.ts.
 */
export function isLikelyBot(body: Record<string, unknown>): boolean {
  return typeof body.honeypot === "string" && body.honeypot.trim() !== "";
}

/**
 * The client-reported page-load timestamp is NOT trustworthy as a
 * security control — it's just a number the caller sends, so anyone
 * writing a real bot can set it to whatever makes their request look
 * legitimate. This function exists only to flag the naive case (a
 * script that POSTs directly without ever reading the field) for
 * server-side visibility. Deliberately never used to reject or
 * silently swallow a request.
 */
export function isSuspiciouslyFast(body: Record<string, unknown>): boolean {
  const loadedAt = body.loadedAt;
  if (typeof loadedAt !== "number" || !Number.isFinite(loadedAt)) return false;
  const elapsed = Date.now() - loadedAt;
  return elapsed >= 0 && elapsed < 300;
}

/** Derives the three has_logo/has_photos/has_content tri-state values
 * from the validated `assets` multi-select. "none" is an explicit "no"
 * signal for everything; an empty selection (nothing chosen either
 * way) is "unsure" rather than "no" — a customer who skipped the
 * question hasn't told us they lack these things. */
export function deriveAssetTriStates(assets: Asset[]): {
  hasLogo: TriState;
  hasPhotos: TriState;
  hasContent: TriState;
} {
  if (assets.length === 0) {
    return { hasLogo: "unsure", hasPhotos: "unsure", hasContent: "unsure" };
  }
  const explicitlyNone = assets.includes("none");
  return {
    hasLogo: assets.includes("logo") ? "yes" : explicitlyNone ? "no" : "unsure",
    hasPhotos: assets.includes("photos") ? "yes" : explicitlyNone ? "no" : "unsure",
    hasContent: assets.includes("content") ? "yes" : explicitlyNone ? "no" : "unsure",
  };
}

/**
 * The trust boundary for POST /api/inquiries. Re-derives every field
 * from scratch from `unknown` input — never trusts client-computed
 * values — and applies exactly the rules the frontend's step
 * validators also apply, so "valid" means the same thing everywhere.
 */
export function validateInquiry(body: unknown): ValidationResult {
  if (typeof body !== "object" || body === null) {
    return { kind: "invalid", message: "Malformed request." };
  }
  const b = body as Record<string, unknown>;

  if (isLikelyBot(b)) return { kind: "bot" };

  const fullName = str(b.fullName, MAX.fullName);
  const email = str(b.email, MAX.email);
  const phone = str(b.phone, MAX.phone);
  const preferredContactRaw = str(b.preferredContact, 20);
  const businessName = str(b.businessName, MAX.businessName);
  const businessType = str(b.businessType, MAX.businessType);
  const serviceArea = str(b.serviceArea, MAX.serviceArea);

  const websiteNeedRaw = str(b.websiteNeed, 20);
  const currentWebsiteUrl = str(b.currentWebsiteUrl, MAX.currentWebsiteUrl);
  const requestedPages = str(b.requestedPages, MAX.requestedPages);
  const features = sanitizeOptionArray<Feature>(b.features, FEATURE_OPTIONS);
  const otherFeatureDetail = str(b.otherFeatureDetail, MAX.otherFeatureDetail);

  const projectDescription = str(b.projectDescription, MAX.projectDescription);
  const websiteGoals = str(b.websiteGoals, MAX.websiteGoals);
  const assets = sanitizeOptionArray<Asset>(b.assets, ASSET_OPTIONS);
  const brandingStatusRaw = str(b.brandingStatus, 20);
  const designNotes = str(b.designNotes, MAX.designNotes);
  const launchTimeframeRaw = str(b.launchTimeframe, 20);
  const careInterestRaw = str(b.careInterest, 20);
  const additionalNotes = str(b.additionalNotes, MAX.additionalNotes);

  const packageInterestRaw = str(b.packageInterest, 20);
  const paymentPreferenceRaw = str(b.paymentPreference, 20);

  const agreedToTerms = b.agreedToTerms === true;
  const submissionToken = str(b.submissionToken, MAX.submissionToken);

  if (!fullName) return { kind: "invalid", message: "Full name is required." };
  if (!email || !isValidEmail(email)) {
    return { kind: "invalid", message: "A valid email address is required." };
  }
  if (!isKnownOption(preferredContactRaw, CONTACT_METHOD_OPTIONS)) {
    return { kind: "invalid", message: "Choose a valid contact method." };
  }
  const preferredContact = preferredContactRaw as ContactMethod;

  if (
    (preferredContact === "text" || preferredContact === "phone") &&
    !phone
  ) {
    return {
      kind: "invalid",
      message: "A phone number is required for that contact method.",
    };
  }
  if (phone && !isValidPhone(phone)) {
    return { kind: "invalid", message: "Enter a valid phone number." };
  }

  if (!businessName) {
    return { kind: "invalid", message: "Business name is required." };
  }
  if (!businessType) {
    return { kind: "invalid", message: "Business type is required." };
  }

  if (!isKnownOption(websiteNeedRaw, WEBSITE_NEED_OPTIONS)) {
    return { kind: "invalid", message: "Choose a valid website need." };
  }
  const websiteNeed = websiteNeedRaw as WebsiteNeed;

  // Required for a redesign (a brand-new-site customer has nothing to
  // point us to, so the field stays untouched for them) — matches the
  // frontend's validateStep2 exactly.
  if (websiteNeed === "redesign") {
    if (!currentWebsiteUrl) {
      return {
        kind: "invalid",
        message: "Enter your current website URL.",
      };
    }
    if (!isValidUrl(currentWebsiteUrl)) {
      return { kind: "invalid", message: "Enter a valid website URL." };
    }
  }

  if (!isKnownOption(packageInterestRaw, PACKAGE_OPTIONS)) {
    return { kind: "invalid", message: "Choose a valid package option." };
  }
  const packageInterest = packageInterestRaw as PackageInterest;

  if (!isKnownOption(paymentPreferenceRaw, PAYMENT_PREFERENCE_OPTIONS)) {
    return { kind: "invalid", message: "Choose a valid payment preference." };
  }
  const paymentPreference = paymentPreferenceRaw as PaymentPreference;

  let brandingStatus: BrandingStatus | "" = "";
  if (brandingStatusRaw) {
    if (!isKnownOption(brandingStatusRaw, BRANDING_STATUS_OPTIONS)) {
      return { kind: "invalid", message: "Choose a valid branding option." };
    }
    brandingStatus = brandingStatusRaw as BrandingStatus;
  }

  let launchTimeframe: LaunchTimeframe | "" = "";
  if (launchTimeframeRaw) {
    if (!isKnownOption(launchTimeframeRaw, LAUNCH_TIMEFRAME_OPTIONS)) {
      return { kind: "invalid", message: "Choose a valid timeframe option." };
    }
    launchTimeframe = launchTimeframeRaw as LaunchTimeframe;
  }

  let careInterest: CareInterest | "" = "";
  if (careInterestRaw) {
    if (!isKnownOption(careInterestRaw, CARE_INTEREST_OPTIONS)) {
      return { kind: "invalid", message: "Choose a valid Website Care option." };
    }
    careInterest = careInterestRaw as CareInterest;
  }

  // Mirrors the Review step's one requirement (validateStep5): a
  // request that reached the API without the consent box checked
  // didn't come through the real form flow.
  if (!agreedToTerms) {
    return {
      kind: "invalid",
      message: "Please confirm before submitting.",
    };
  }

  if (!submissionToken) {
    return {
      kind: "invalid",
      message: "Missing submission token.",
    };
  }

  return {
    kind: "valid",
    data: {
      fullName,
      email,
      phone,
      preferredContact,
      businessName,
      businessType,
      serviceArea,
      websiteNeed,
      currentWebsiteUrl,
      requestedPages,
      features,
      otherFeatureDetail,
      projectDescription,
      websiteGoals,
      assets,
      brandingStatus,
      designNotes,
      launchTimeframe,
      careInterest,
      additionalNotes,
      packageInterest,
      paymentPreference,
      submissionToken,
    },
  };
}
