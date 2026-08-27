import type { ImageRef } from "./shared-demo-types";

/**
 * Shape shared by every contractor / home-service demo in the SHENOVA
 * industry demo library. Stone Ridge Construction (stone-ridge.ts) is
 * the first implementation — deliberately generic enough (see the
 * comments below) to become a reusable base for roofing, remodeling,
 * concrete, HVAC, plumbing, electrical, landscaping, painting,
 * flooring, restoration, and similar local home-service businesses.
 * A future client transformation means writing a new file that
 * implements this same interface (plus its own Project[] array) and
 * pointing a new route at them; none of the components under
 * src/components/demos/contractors need to change for that to work.
 *
 * Projects are a SEPARATE typed array (see Project below and
 * stone-ridge-projects.ts), not nested in this content object — same
 * reasoning as the automotive demo's inventory: a project gallery
 * grows and changes independently of brand copy, and keeping it
 * separate is what makes "swap in this client's real project photos"
 * a one-file change.
 *
 * Deliberately just a typed content object, not a page-builder schema
 * or CMS abstraction — same reasoning as the restaurant and automotive
 * demos.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface CtaRef {
  label: string;
  href: string;
}

/**
 * One service this business offers. Kept intentionally simple (no
 * pricing, no scope-of-work schema) so "Roofing" swaps for "HVAC
 * Installation & Repair" as easily as changing a few strings.
 */
export interface Service {
  slug: string;
  name: string;
  shortDescription: string;
  /** A few concrete, factual capability points — never a guarantee or warranty claim (e.g. "Asphalt & metal roofing" is fine, "Lifetime warranty" is not). */
  highlights: string[];
  image: ImageRef;
}

/**
 * One completed project shown in the gallery and (via its own detail
 * page) as a light case study. `category` is a free string rather than
 * a union so it stays in sync with whatever `Service.name` values a
 * future client actually uses, instead of hardcoding this demo's three
 * services into the type system.
 *
 * Nothing here claims a measurable result, a customer quote, or a
 * timeline/budget figure — see the project's demo honesty
 * requirements. `description` should read like a factual caption, not
 * a testimonial.
 */
export interface Project {
  slug: string;
  title: string;
  category: string;
  /** General, fictional location — a city/neighborhood name, never a real street address. */
  location: string;
  description: string;
  /** First image is the card thumbnail; the full array is the detail-page gallery. */
  images: ImageRef[];
  /** Optional before/after pair for the detail page — only set this when it adds real value, not on every project. */
  beforeAfter?: {
    before: ImageRef;
    after: ImageRef;
  };
  /** Shown in the homepage "Recent Projects" grid when true. */
  featured?: boolean;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ContractorDemoContent {
  brand: {
    name: string;
    wordmark: string;
    tagline: string;
    /** Fictional demo phone number, digits only, for tel: links (e.g. "5550198234"). */
    phoneDigits: string;
    phoneDisplay: string;
    email: string;
  };

  nav: {
    links: NavLink[];
    primaryCta: CtaRef;
  };

  hero: {
    eyebrow: string;
    headline: string;
    subhead: string;
    primaryCta: CtaRef;
    secondaryCta: CtaRef;
    image: ImageRef;
    /** Neutral, non-quantified status labels only (e.g. "Licensed", "Insured") — never a rating, review count, or years-in-business figure. See `trust` below for the fuller explanation of why. */
    trustBadges: string[];
  };

  services: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Service[];
    viewAllCta: CtaRef;
  };

  whyUs: {
    eyebrow: string;
    heading: string;
    points: { title: string; body: string }[];
  };

  projectsHeading: {
    eyebrow: string;
    heading: string;
    body: string;
    viewAllCta: CtaRef;
  };

  process: {
    eyebrow: string;
    heading: string;
    body: string;
    steps: ProcessStep[];
  };

  serviceArea: {
    eyebrow: string;
    heading: string;
    body: string;
    /** Fictional towns/neighborhoods — never a real region presented as this business's actual coverage. */
    cities: string[];
  };

  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    image: ImageRef;
  };

  /** Explains itself as configurable/demo content — see the honesty
   * requirements: no invented ratings, review counts, years in
   * business, license numbers, awards, or certifications. `badges`
   * stays limited to neutral status labels a real client would
   * actually replace with their own verified information. */
  trust: {
    eyebrow: string;
    heading: string;
    body: string;
    badges: string[];
    disclaimer: string;
  };

  faq: {
    eyebrow: string;
    heading: string;
    items: FAQItem[];
  };

  quote: {
    eyebrow: string;
    heading: string;
    body: string;
    serviceOptions: string[];
    contactMethodOptions: string[];
    submitLabel: string;
    disclaimer: string;
    confirmationHeading: string;
    confirmationBody: string;
  };

  visit: {
    addressLines: string[];
    hours: { day: string; hours: string }[];
    phoneDisplay: string;
    phoneHref: string;
    email: string;
  };

  footer: {
    note: string;
  };

  demoBadge: {
    label: string;
    ctaLabel: string;
    ctaHref: string;
    homeHref: string;
  };
}
