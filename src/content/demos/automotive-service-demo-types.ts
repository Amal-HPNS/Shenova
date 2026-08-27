import type { ImageRef } from "./shared-demo-types";

/**
 * Shape shared by every general automotive-SERVICE demo in the SHENOVA
 * industry demo library — general repair, collision/body shops, smog/
 * emissions shops, brake and tire shops, oil & maintenance centers,
 * diagnostic shops, transmission shops, detailing, AC/electrical
 * repair, and independent service centers. Summit Auto Care
 * (summit-auto-care.ts) is the first implementation, deliberately
 * generic enough that a future collision shop or smog shop is a new
 * content file implementing this same interface (plus its own
 * WorkExample[] array) pointed at a new route — nothing under
 * src/components/demos/automotive-services needs to change for that
 * to work.
 *
 * This is explicitly NOT Apex Auto's dealership model
 * (contractor-demo-types.ts's automotive sibling): no inventory, no
 * vehicle listings, no financing/trade-in flow. This demo is about
 * automotive PROBLEMS, completed work, trust, and getting an estimate
 * or appointment — a shop customers bring a specific vehicle to, not a
 * lot of vehicles for sale.
 *
 * Work examples are a SEPARATE typed array (see WorkExample below and
 * summit-auto-care-work.ts), not nested in this content object — same
 * reasoning as the contractors demo's Project[] array: a completed-work
 * gallery grows and changes independently of brand copy, and keeping
 * it separate is what makes "swap in this client's real job photos" a
 * one-file change.
 *
 * Deliberately just a typed content object, not a CMS/CRM, repair-order
 * system, shop-management system, VIN decoder, live estimator, or
 * payment system — a polished, reusable WEBSITE BASE, matching every
 * other SHENOVA demo's scope.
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
 * One service this shop offers. Kept intentionally simple (no
 * pricing, no repair-order schema) so "Brake Service" swaps for
 * "Collision Repair & Paint" or "Smog Check & Emissions Testing" as
 * easily as changing a few strings — this is the field a future
 * collision or smog-shop transformation edits most.
 */
export interface AutomotiveService {
  slug: string;
  name: string;
  shortDescription: string;
  /** A few concrete, factual capability points — never a guarantee, warranty, or certification claim (e.g. "Pad & rotor replacement" is fine, "Lifetime brake warranty" is not). */
  highlights: string[];
  image: ImageRef;
}

/**
 * One symptom- or problem-first entry point ("Check Engine Light On",
 * "Brakes Squeaking or Grinding") shown in the homepage "Common
 * Problems" section — this is what most people searching for an
 * automotive shop actually type, so it sits alongside the services
 * grid as a second, plain-language way into the same content.
 * `relatedServiceSlug` must match an AutomotiveService.slug so the
 * card can link straight to the relevant service.
 */
export interface CommonProblem {
  symptom: string;
  explanation: string;
  relatedServiceSlug: string;
}

/**
 * One completed job shown in the work/results gallery and (via its
 * own detail page) as a light case study. `category` is a free string
 * rather than a union so it stays in sync with whatever
 * AutomotiveService.name values a future client actually uses, instead
 * of hardcoding this demo's services into the type system.
 * `vehicleType` is a general category ("Sedan", "SUV", "Pickup Truck")
 * — never a specific customer's plate, VIN, or identifying detail.
 *
 * Nothing here claims a measurable result, a customer quote, or a
 * timeline/cost figure — see the project's demo honesty requirements.
 * `description` should read like a factual caption, not a testimonial.
 */
export interface WorkExample {
  slug: string;
  title: string;
  category: string;
  vehicleType: string;
  description: string;
  /** First image is the card thumbnail; the full array is the detail-page gallery. */
  images: ImageRef[];
  /** Optional before/after pair for the detail page — collision, paint, and detailing work benefit most from this; only set it when it adds real value, not on every job. */
  beforeAfter?: {
    before: ImageRef;
    after: ImageRef;
  };
  /** Shown in the homepage "Recent Work" grid when true. */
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

export interface AutomotiveServiceDemoContent {
  brand: {
    name: string;
    wordmark: string;
    tagline: string;
    /** Fictional demo phone number, digits only, for tel: links (e.g. "5550142198"). */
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
    /** Always a tel: link — "Call Now" is the other highest-intent action alongside requesting service. */
    secondaryCta: CtaRef;
    image: ImageRef;
    /** Neutral, non-quantified status labels only (e.g. "Licensed Shop", "Locally Owned") — never a rating, review count, or years-in-business figure. See `trust` below for the fuller explanation of why. */
    trustBadges: string[];
  };

  services: {
    eyebrow: string;
    heading: string;
    body: string;
    items: AutomotiveService[];
    viewAllCta: CtaRef;
  };

  commonProblems: {
    eyebrow: string;
    heading: string;
    body: string;
    items: CommonProblem[];
  };

  whyUs: {
    eyebrow: string;
    heading: string;
    points: { title: string; body: string }[];
  };

  workHeading: {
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

  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    image: ImageRef;
  };

  /** Explains itself as configurable/demo content — see the honesty
   * requirements: no invented ratings, review counts, years in
   * business, license numbers, ASE/BAR/STAR/OEM certifications,
   * insurance-company partnerships, awards, or warranties. `badges`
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

  /**
   * The estimate/appointment-request flow — one of the most important
   * parts of this demo. Collects service/problem, vehicle year/make/
   * model, a brief description, an optional preferred date, and
   * contact info only. Never collects SSN, driver's license, payment
   * info, insurance policy numbers, or VIN — see the component's own
   * doc comment for the enforced field list.
   */
  requestService: {
    eyebrow: string;
    heading: string;
    body: string;
    serviceOptions: string[];
    submitLabel: string;
    disclaimer: string;
    confirmationHeading: string;
    confirmationBody: string;
  };

  visit: {
    /** Fictional demo address — never a real street address. */
    addressLines: string[];
    hours: { day: string; hours: string }[];
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    /** A short, factual note about the shop's coverage area — e.g. neighboring towns — never a claim of certification or franchise territory. */
    areaNote: string;
  };

  finalCta: {
    heading: string;
    body: string;
    primaryCta: CtaRef;
    secondaryCta: CtaRef;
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
