/**
 * Server-side validation for POST /api/project-request.
 *
 * The browser already validates with validateStep1/validateStep2 from
 * ./start-form, but that's UX only — nothing stops a request from
 * hitting the API directly with arbitrary JSON. Everything here treats
 * the request body as `unknown` and re-derives a trusted
 * ProjectRequestData from scratch, reusing the same option lists and
 * types from start-form.ts so client and server can't silently drift
 * apart.
 *
 * Deliberately mirrors the *frontend's actual* required/optional
 * choices rather than inventing stricter rules of its own — e.g.
 * "Other" functionality detail is optional in the form UI, so it's
 * optional here too. The one field this does enforce as required is
 * the redesign URL, which the frontend also now requires whenever
 * "Redesign my existing website" is selected (see start-form.ts's
 * validateStep2) — kept in lockstep with isValidUrl so "valid" means
 * the same thing on both sides.
 */
import {
  ASSET_OPTIONS,
  BRANDING_STATUS_OPTIONS,
  CONTACT_METHOD_OPTIONS,
  FEATURE_OPTIONS,
  CARE_INTEREST_OPTIONS,
  LAUNCH_TIMEFRAME_OPTIONS,
  PACKAGE_OPTIONS,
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
  otherFeatureDetail: 500,
  projectDescription: 5000,
  designNotes: 2000,
} as const;

const MAX_ARRAY_ITEMS = 20;

export interface ProjectRequestData {
  fullName: string;
  email: string;
  phone: string;
  preferredContact: ContactMethod;
  businessName: string;
  businessType: string;
  serviceArea: string;

  websiteNeed: WebsiteNeed;
  currentWebsiteUrl: string;
  packageInterest: PackageInterest;
  features: Feature[];
  otherFeatureDetail: string;

  projectDescription: string;
  assets: Asset[];
  brandingStatus: BrandingStatus | "";
  designNotes: string;
  launchTimeframe: LaunchTimeframe | "";
  careInterest: CareInterest | "";
}

export type ValidationResult =
  | { kind: "bot" }
  | { kind: "invalid"; message: string }
  | { kind: "valid"; data: ProjectRequestData };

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
 * silently swallow a request — doing that on a value the client fully
 * controls, and that a real returning user (e.g. finishing an
 * already-filled sessionStorage draft right after a refresh) could
 * legitimately trip, would create exactly the false positives this
 * must avoid.
 */
export function isSuspiciouslyFast(body: Record<string, unknown>): boolean {
  const loadedAt = body.loadedAt;
  if (typeof loadedAt !== "number" || !Number.isFinite(loadedAt)) return false;
  const elapsed = Date.now() - loadedAt;
  return elapsed >= 0 && elapsed < 300;
}

/**
 * The shared trust boundary for both the no-payment
 * (/api/project-request) and paid (/api/checkout) submission paths.
 * Re-derives every field from scratch from `unknown` input — never
 * trusts client-computed values — and applies exactly the rules the
 * frontend's step validators also apply, so "valid" means the same
 * thing everywhere. /api/checkout additionally requires
 * isPayablePackage(data.packageInterest) on top of this; that's a
 * business-path check, not a data-shape check, so it's kept out of
 * this function.
 */
export function validateProjectRequest(body: unknown): ValidationResult {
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
  const packageInterestRaw = str(b.packageInterest, 20);
  const features = sanitizeOptionArray<Feature>(b.features, FEATURE_OPTIONS);
  const otherFeatureDetail = str(b.otherFeatureDetail, MAX.otherFeatureDetail);

  const projectDescription = str(b.projectDescription, MAX.projectDescription);
  const assets = sanitizeOptionArray<Asset>(b.assets, ASSET_OPTIONS);
  const brandingStatusRaw = str(b.brandingStatus, 20);
  const designNotes = str(b.designNotes, MAX.designNotes);
  const launchTimeframeRaw = str(b.launchTimeframe, 20);
  const careInterestRaw = str(b.careInterest, 20);
  const agreedToTerms = b.agreedToTerms === true;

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

  // Matches the frontend exactly: "Other" functionality detail is
  // optional even when "other" is selected in features.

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

  // Mirrors the Review step's one requirement (validateStep4): a
  // request that reached the API without the consent box checked
  // didn't come through the real form flow.
  if (!agreedToTerms) {
    return {
      kind: "invalid",
      message: "Please confirm before submitting.",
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
      packageInterest,
      features,
      otherFeatureDetail,
      projectDescription,
      assets,
      brandingStatus,
      designNotes,
      launchTimeframe,
      careInterest,
    },
  };
}
