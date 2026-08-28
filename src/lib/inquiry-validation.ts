/**
 * Server-side validation for POST /api/inquiries.
 *
 * The browser already validates with validateInquiryForm from
 * ./start-form, but that's UX only — nothing stops a request from
 * hitting the API directly with arbitrary JSON. Everything here treats
 * the request body as `unknown` and re-derives a trusted InquiryData
 * from scratch.
 *
 * REQUIRED (the current short public form collects exactly these):
 * fullName, email, phone, businessName, businessType,
 * hasExistingWebsite (+ existingWebsiteUrl when "yes"), packageInterest,
 * paymentPreference, submissionToken.
 *
 * ACCEPTED BUT NOT REQUIRED (the older, more detailed field set —
 * preserved so the database and this endpoint stay capable of a more
 * detailed intake later, e.g. from an internal follow-up tool, without
 * any schema or API change): preferredContact, serviceArea,
 * requestedPages, features, otherFeatureDetail, projectDescription,
 * websiteGoals, assets, brandingStatus, designNotes, launchTimeframe,
 * careInterest. Every one of these defaults to an empty/neutral value
 * when absent — see src/lib/db/schema.ts, which already defaults every
 * one of these columns for exactly this reason.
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
 * derived server-side from the `assets` multi-select (when present)
 * rather than three separate form fields. The current short form
 * doesn't collect assets at all, so this now normally resolves to
 * "unsure" for everyone — a true, honest default, not a guess, since
 * SHENOVA genuinely doesn't know yet and will ask personally. */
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
 * option list, silently dropping anything else. Deliberately a
 * filter, not a hard rejection. */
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
 * automated filler.
 */
export function isLikelyBot(body: Record<string, unknown>): boolean {
  return typeof body.honeypot === "string" && body.honeypot.trim() !== "";
}

/**
 * The client-reported page-load timestamp is NOT trustworthy as a
 * security control — this function exists only to flag the naive case
 * for server-side visibility, never to reject or silently swallow a
 * request.
 */
export function isSuspiciouslyFast(body: Record<string, unknown>): boolean {
  const loadedAt = body.loadedAt;
  if (typeof loadedAt !== "number" || !Number.isFinite(loadedAt)) return false;
  const elapsed = Date.now() - loadedAt;
  return elapsed >= 0 && elapsed < 300;
}

/** Derives the three has_logo/has_photos/has_content tri-state values
 * from the (usually absent, from the current short form) `assets`
 * multi-select. "none" is an explicit "no" signal for everything; an
 * empty selection is "unsure" — SHENOVA hasn't been told either way. */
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
 * values.
 */
export function validateInquiry(body: unknown): ValidationResult {
  if (typeof body !== "object" || body === null) {
    return { kind: "invalid", message: "Malformed request." };
  }
  const b = body as Record<string, unknown>;

  if (isLikelyBot(b)) return { kind: "bot" };

  // --- Required (the current short form) ------------------------------
  const fullName = str(b.fullName, MAX.fullName);
  const email = str(b.email, MAX.email);
  const phone = str(b.phone, MAX.phone);
  const businessName = str(b.businessName, MAX.businessName);
  const businessType = str(b.businessType, MAX.businessType);
  const hasExistingWebsiteRaw = str(b.hasExistingWebsite, 10);
  const existingWebsiteUrl = str(b.existingWebsiteUrl, MAX.currentWebsiteUrl);
  const packageInterestRaw = str(b.packageInterest, 20);
  const paymentPreferenceRaw = str(b.paymentPreference, 20);
  const message = str(b.message, MAX.additionalNotes);
  const submissionToken = str(b.submissionToken, MAX.submissionToken);

  // --- Accepted but not required (older/future detailed intake) -------
  const preferredContactRaw = str(b.preferredContact, 20);
  const serviceArea = str(b.serviceArea, MAX.serviceArea);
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
  const legacyAdditionalNotes = str(b.additionalNotes, MAX.additionalNotes);

  if (!fullName) return { kind: "invalid", message: "Full name is required." };

  if (!email || !isValidEmail(email)) {
    return { kind: "invalid", message: "A valid email address is required." };
  }

  if (!phone) {
    return { kind: "invalid", message: "A phone number is required." };
  }
  if (!isValidPhone(phone)) {
    return { kind: "invalid", message: "Enter a valid phone number." };
  }

  if (!businessName) {
    return { kind: "invalid", message: "Business name is required." };
  }
  if (!businessType) {
    return { kind: "invalid", message: "Business type is required." };
  }

  if (hasExistingWebsiteRaw !== "yes" && hasExistingWebsiteRaw !== "no") {
    return {
      kind: "invalid",
      message: "Choose whether you already have a website.",
    };
  }
  const websiteNeed: WebsiteNeed = hasExistingWebsiteRaw === "yes" ? "redesign" : "new";

  let currentWebsiteUrl = "";
  if (hasExistingWebsiteRaw === "yes") {
    if (!existingWebsiteUrl) {
      return { kind: "invalid", message: "Enter your current website URL." };
    }
    if (!isValidUrl(existingWebsiteUrl)) {
      return { kind: "invalid", message: "Enter a valid website URL." };
    }
    currentWebsiteUrl = existingWebsiteUrl;
  }

  if (!isKnownOption(packageInterestRaw, PACKAGE_OPTIONS)) {
    return { kind: "invalid", message: "Choose a valid package option." };
  }
  const packageInterest = packageInterestRaw as PackageInterest;

  if (!isKnownOption(paymentPreferenceRaw, PAYMENT_PREFERENCE_OPTIONS)) {
    return { kind: "invalid", message: "Choose a valid payment preference." };
  }
  const paymentPreference = paymentPreferenceRaw as PaymentPreference;

  if (!submissionToken) {
    return { kind: "invalid", message: "Missing submission token." };
  }

  // preferredContact is no longer asked by the short form — it now
  // always collects both phone and email, so there's nothing useful to
  // choose between upfront. Defaults to "either" unless an older/future
  // caller explicitly sends a valid value.
  let preferredContact: ContactMethod = "either";
  if (preferredContactRaw && isKnownOption(preferredContactRaw, CONTACT_METHOD_OPTIONS)) {
    preferredContact = preferredContactRaw as ContactMethod;
  }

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
      additionalNotes: message || legacyAdditionalNotes,
      packageInterest,
      paymentPreference,
      submissionToken,
    },
  };
}
