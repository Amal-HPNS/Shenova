import type { ImageRef } from "./shared-demo-types";

/**
 * Shape shared by every dealership demo in the SHENOVA industry demo
 * library. Apex Auto (apex-auto.ts) is the first implementation. A
 * future client demo means writing a new file that implements this
 * same interface and pointing a new route at it; none of the
 * components under src/components/demos/automotive need to change for
 * that to work, since every one of them is driven entirely by props
 * typed against this file, never by hardcoded dealership content.
 *
 * Vehicle inventory is intentionally a SEPARATE typed array (see
 * Vehicle below and apex-auto-inventory.ts), not nested inside this
 * content object — inventory grows and changes independently of brand
 * copy, and keeping it separate is what makes "swap in this client's
 * real inventory" a one-file change instead of a content-object edit.
 *
 * Deliberately just a typed content object, not a page-builder schema
 * or CMS abstraction — same reasoning as the restaurant demo's
 * RestaurantDemoContent.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface CtaRef {
  label: string;
  href: string;
}

export type BodyStyle =
  | "Sedan"
  | "SUV"
  | "Truck"
  | "Coupe"
  | "Wagon"
  | "Convertible"
  | "Hatchback";

export type Drivetrain = "FWD" | "RWD" | "AWD" | "4WD";
export type Transmission = "Automatic" | "Manual";
export type FuelType = "Gasoline" | "Hybrid" | "Electric" | "Diesel";

/**
 * One fictional inventory vehicle. Nothing here claims a Carfax
 * history, accident history, certification, or warranty — see the
 * project's demo honesty requirements. `slug` drives the vehicle
 * detail route (/examples/automotive/dealership/inventory/[slug]) and must be
 * unique and URL-safe.
 */
export interface Vehicle {
  slug: string;
  year: number;
  make: string;
  model: string;
  trim?: string;
  price: number;
  mileage: number;
  bodyStyle: BodyStyle;
  drivetrain: Drivetrain;
  transmission: Transmission;
  fuelType: FuelType;
  exteriorColor: string;
  /** Short, factual, condition-neutral — no unverifiable claims like "accident-free" or "one owner". */
  description: string;
  /** Equipment/features only (e.g. "Leather Seats", "Sunroof") — never a certification, warranty, or inspection claim. */
  features: string[];
  /** First image is used as the card/thumbnail image; the full array is the detail-page gallery. */
  images: ImageRef[];
  /** Shown in the homepage Featured Vehicles grid when true. */
  featured?: boolean;
}

export interface DealershipDemoContent {
  brand: {
    name: string;
    wordmark: string;
    tagline: string;
    /** Fictional demo phone number, digits only, for tel: links (e.g. "5550142887"). */
    phoneDigits: string;
    phoneDisplay: string;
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
  };

  quickSearch: {
    heading: string;
    /** Distinct makes offered as quick-search options — should match makes present in the inventory. */
    makes: string[];
    bodyStyles: BodyStyle[];
    priceRanges: { label: string; min?: number; max?: number }[];
    submitLabel: string;
  };

  featuredVehiclesHeading: {
    eyebrow: string;
    heading: string;
    body: string;
    viewAllCta: CtaRef;
  };

  whyUs: {
    eyebrow: string;
    heading: string;
    points: { title: string; body: string }[];
  };

  financing: {
    eyebrow: string;
    heading: string;
    body: string;
    preApproval: {
      heading: string;
      body: string;
      submitLabel: string;
      vehicleTypeOptions: string[];
      disclaimer: string;
      confirmationHeading: string;
      confirmationBody: string;
    };
    estimator: {
      heading: string;
      body: string;
      termsMonths: number[];
      illustrativeAprPercent: number;
      disclaimer: string;
    };
  };

  tradeIn: {
    eyebrow: string;
    heading: string;
    body: string;
    conditionOptions: string[];
    submitLabel: string;
    disclaimer: string;
    confirmationHeading: string;
    confirmationBody: string;
  };

  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    image: ImageRef;
  };

  /** Copy for the inquiry form on each vehicle detail page — one small
   * shared block rather than per-vehicle copy, since the form itself
   * is identical across every vehicle (only the vehicle name in the
   * pre-filled message differs, which the detail page supplies itself). */
  vehicleInquiry: {
    heading: string;
    body: string;
    submitLabel: string;
    disclaimer: string;
    confirmationHeading: string;
    confirmationBody: string;
  };

  visit: {
    eyebrow: string;
    heading: string;
    addressLines: string[];
    hours: { day: string; hours: string }[];
    phoneDisplay: string;
    phoneHref: string;
    directionsHref: string;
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
