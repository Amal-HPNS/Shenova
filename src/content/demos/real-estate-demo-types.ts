import type { ImageRef } from "./shared-demo-types";

/**
 * Shape shared by every real-estate demo in the SHENOVA industry demo
 * library. Harlow Realty Group (harlow-realty.ts) is the first
 * implementation — deliberately broad enough (see the comments below)
 * to become a reusable base for individual agents, small brokerages,
 * real-estate teams, buyer- or seller-focused businesses, and
 * residential agents generally. A future client transformation means
 * writing a new file that implements this same interface (plus its own
 * Property[] array) and pointing a new route at them; none of the
 * components under src/components/demos/real-estate need to change for
 * that to work.
 *
 * Listings are a SEPARATE typed array (see Property below and
 * harlow-realty-properties.ts), not nested in this content object —
 * same reasoning as the automotive demo's inventory and the contractor
 * demo's projects: a listings sheet grows and changes independently of
 * brand copy, and keeping it separate is what makes "swap in this
 * client's real listings" a one-file change.
 *
 * Deliberately just a typed content object, not a page-builder schema,
 * a CMS abstraction, or an IDX integration — same reasoning as every
 * other demo in the library.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface CtaRef {
  label: string;
  href: string;
}

export type PropertyType =
  | "Single Family"
  | "Condo"
  | "Townhouse"
  | "Multi-Family"
  | "Land";

/** Demo-only status labels — never implies a live MLS feed. Deliberately
 * excludes anything like "Sold" with a count/history attached to it;
 * see the project's honesty requirements around sales-volume claims. */
export type PropertyStatus = "For Sale" | "Pending";

/**
 * One fictional listing. Nothing here claims a Carfax-style history, an
 * appraisal, or a real MLS number — see the project's demo honesty
 * requirements. `slug` drives the property detail route
 * (/examples/real-estate/properties/[slug]) and must be unique and
 * URL-safe. `address` and `neighborhood` are always fictional — never a
 * real street address presented as this business's actual listing.
 */
export interface Property {
  slug: string;
  status: PropertyStatus;
  price: number;
  /** Fictional street address, e.g. "482 Aster Lane" — never a real address. */
  address: string;
  /** Fictional town/neighborhood name — should match a `Neighborhood.name` when possible. */
  neighborhood: string;
  propertyType: PropertyType;
  beds: number;
  baths: number;
  sqft: number;
  /** Optional — omit rather than invent a figure that isn't needed for the card/detail layout. */
  yearBuilt?: number;
  /** Short, factual, condition-neutral description — no unverifiable claims. */
  description: string;
  /** Features/amenities only (e.g. "Hardwood Floors", "Attached Garage") — never a warranty, inspection, or certification claim. */
  features: string[];
  /** First image is the card/thumbnail image; the full array is the detail-page gallery. */
  images: ImageRef[];
  /** Shown in the homepage Featured Listings grid when true. */
  featured?: boolean;
}

/** One area Harlow serves, shown in the homepage Neighborhoods grid.
 * Kept to a short, qualitative, factual-sounding-but-clearly-fictional
 * description — no invented school ratings, walk scores, or median
 * price stats. */
export interface Neighborhood {
  name: string;
  description: string;
  image: ImageRef;
}

/** One agent/team-member profile. Deliberately just name + role + a
 * short, non-quantified bio + photo — no years-in-business, sales
 * volume, award, or review data, per the project's honesty
 * requirements. The `team.members` array this lives in is built to
 * read correctly whether it holds one agent (solo) or several (small
 * brokerage/team) — see TeamSection. */
export interface AgentProfile {
  name: string;
  role: string;
  bio: string;
  photo: ImageRef;
}

export interface RealEstateDemoContent {
  brand: {
    name: string;
    wordmark: string;
    tagline: string;
    /** Fictional demo phone number, digits only, for tel: links (e.g. "5550178234"). */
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
    image: ImageRef;
    /** The hero's embedded property search — a real, wired control, not decorative. */
    search: {
      heading: string;
      locations: string[];
      propertyTypes: PropertyType[];
      priceRanges: { label: string; min?: number; max?: number }[];
      submitLabel: string;
    };
    /** Secondary buyer/seller action shown alongside the search, e.g. "Thinking of selling?" */
    secondaryCta: CtaRef;
  };

  featuredListingsHeading: {
    eyebrow: string;
    heading: string;
    body: string;
    viewAllCta: CtaRef;
  };

  buySell: {
    eyebrow: string;
    heading: string;
    body: string;
    buy: {
      heading: string;
      body: string;
      bullets: string[];
      cta: CtaRef;
    };
    sell: {
      heading: string;
      body: string;
      bullets: string[];
      cta: CtaRef;
    };
    /** The honest "What's My Home Worth?" request flow — explicitly a
     * request/CMA-conversation starter, never an automated instant
     * valuation. See HomeValueForm. */
    homeValue: {
      heading: string;
      body: string;
      addressLabel: string;
      timelineLabel: string;
      timelineOptions: string[];
      submitLabel: string;
      disclaimer: string;
      confirmationHeading: string;
      confirmationBody: string;
    };
  };

  neighborhoods: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Neighborhood[];
  };

  team: {
    eyebrow: string;
    heading: string;
    body: string;
    members: AgentProfile[];
  };

  whyUs: {
    eyebrow: string;
    heading: string;
    points: { title: string; body: string }[];
  };

  /** Copy for the property-detail-page showing request — one shared
   * block rather than per-property copy, since the form itself is
   * identical across every property (only the pre-filled message
   * differs, which the detail page supplies itself). */
  requestShowing: {
    heading: string;
    body: string;
    contactMethodOptions: string[];
    submitLabel: string;
    disclaimer: string;
    confirmationHeading: string;
    confirmationBody: string;
  };

  /** The homepage's general, property-agnostic contact CTA — "Start
   * Your Search" / "Schedule a Conversation" territory. Distinct from
   * `requestShowing`, which is specific to one property's detail page. */
  contactCta: {
    eyebrow: string;
    heading: string;
    body: string;
    primaryCta: CtaRef;
    secondaryCta: CtaRef;
    formHeading: string;
    contactMethodOptions: string[];
    submitLabel: string;
    disclaimer: string;
    confirmationHeading: string;
    confirmationBody: string;
  };

  visit: {
    addressLines: string[];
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
