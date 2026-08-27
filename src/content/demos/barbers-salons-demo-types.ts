import type { ImageRef } from "./shared-demo-types";

/**
 * Shape shared by every barbers & salons demo in the SHENOVA industry
 * demo library. Rowan Studio (rowan-studio.ts) is the first
 * implementation — deliberately neutral enough (see the comments below)
 * to become a reusable base for barbershops, hair salons, independent
 * stylists, grooming lounges, nail salons, lash/brow studios, extension
 * specialists, and small multi-service salons, from a solo operator
 * through a larger team. A future client transformation means writing a
 * new file that implements this same interface (plus its own Service[]
 * and TeamMember[] arrays) and pointing a new route at them; none of the
 * components under src/components/demos/barbers-salons need to change
 * for that to work.
 *
 * Services and team members are SEPARATE typed arrays (see Service and
 * TeamMember below, and rowan-studio-services.ts /
 * rowan-studio-team.ts), not nested in this content object — same
 * reasoning as the automotive demo's inventory, the contractor demo's
 * projects, and the real-estate demo's listings: each one grows and
 * changes independently of brand copy, and keeping it separate is what
 * makes "swap in this client's real services/team" a one-file change.
 *
 * Deliberately just a typed content object, not a CMS, not a generic
 * site builder, and not an integration with any real booking provider
 * (Square Appointments, Fresha, Booksy, Vagaro, Calendly, etc.) — the
 * booking flow here is an honest demo, exactly like every other demo's
 * forms in this library. See BookingFlow.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface CtaRef {
  label: string;
  href: string;
}

/** Kept open (not a closed union) — service categories are genuinely
 * business-specific (a barbershop's "Grooming" vs. a nail salon's
 * "Enhancements"), so this is plain content, not a type constraint. */
export type ServiceCategory = string;

/**
 * One bookable service. Price and duration are always shown — hiding
 * pricing behind "contact for pricing" undercuts the demo's own
 * "pricing clarity" goal. `slug` is used to pre-select this service when
 * a visitor arrives at the booking flow from a service card or the
 * services page.
 */
export interface Service {
  slug: string;
  name: string;
  category: ServiceCategory;
  description: string;
  /** Whole-dollar price. A real client's site would set this to their
   * actual price; every Rowan Studio figure is fictional demo content. */
  price: number;
  /** Set true when a real client's price genuinely varies (e.g. by hair
   * length) — renders as "From $X" instead of a flat "$X". */
  startingAt?: boolean;
  /** Duration in minutes. */
  durationMinutes: number;
}

/**
 * One team member. Deliberately just name + role/specialty + a short,
 * non-quantified bio + photo — no years-of-experience, award, follower-
 * count, or celebrity-client claims, per the project's honesty
 * requirements. The `team.members` array this lives in is built to read
 * correctly whether it holds one stylist (solo) or several (a larger
 * salon team) — see TeamSection. `slug` pre-selects this stylist when a
 * visitor books from their card.
 */
export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  bio: string;
  photo: ImageRef;
  /** Service categories this person specializes in, e.g. ["Hair", "Color"] — used to filter the stylist-selection step in booking. Omit to make this person bookable for any service. */
  specialties?: string[];
}

/** A loose grouping used only for the editorial gallery layout (not a
 * strict taxonomy) — e.g. "Styles", "Studio", "Detail Work". */
export interface GalleryImage {
  image: ImageRef;
  category: string;
}

export interface BarbersSalonsDemoContent {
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
    primaryCta: CtaRef;
    secondaryCta: CtaRef;
  };

  servicesHeading: {
    eyebrow: string;
    heading: string;
    body: string;
    viewAllCta: CtaRef;
  };

  bookingBand: {
    eyebrow: string;
    heading: string;
    body: string;
    cta: CtaRef;
  };

  teamHeading: {
    eyebrow: string;
    heading: string;
    body: string;
  };

  galleryHeading: {
    eyebrow: string;
    heading: string;
    body: string;
  };

  experience: {
    eyebrow: string;
    heading: string;
    points: { title: string; body: string }[];
  };

  visit: {
    eyebrow: string;
    heading: string;
    addressLines: string[];
    /** Ordered Mon–Sun; a closed day's `hours` should read "Closed". */
    hours: { day: string; hours: string }[];
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    directionsHref: string;
    /** Omit any entry a real client doesn't use — never invent a handle. */
    social?: { label: string; href: string }[];
  };

  /** The booking flow's shared copy — steps, labels, and the honest
   * demo disclaimer/confirmation. Per-step data (services, stylists)
   * comes from the separate Service[]/TeamMember[] arrays. */
  booking: {
    heading: string;
    body: string;
    steps: { key: "service" | "stylist" | "time" | "contact" | "review"; label: string }[];
    stylistStepSkipLabel: string;
    contactMethodOptions: string[];
    submitLabel: string;
    disclaimer: string;
    confirmationHeading: string;
    confirmationBody: string;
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
