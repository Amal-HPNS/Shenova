/**
 * Shape shared by every restaurant demo in the SHENOVA industry demo
 * library. Ember Kitchen (src/content/demos/ember-kitchen.ts) is the
 * first implementation of this type. A future client demo — the
 * "transform Ember Kitchen into Bella Roma" workflow — means writing a
 * new file that implements this same interface and pointing a new
 * route at it; none of the components in src/components/demos/restaurant
 * or src/components/demos/shared need to change for that to work,
 * since every one of them is driven entirely by props typed against
 * this file, never by hardcoded restaurant content.
 *
 * Deliberately just a typed content object, not a page-builder schema
 * or CMS abstraction — no conditional rendering rules, no generic
 * "block" system. That's the right amount of reuse for "swap the
 * content, keep the design," which is what was asked for; a real
 * white-label framework is a different, much larger project.
 */

/** Owned by shared-demo-types.ts now — imported for use below, and
 * re-exported so every existing import of these two names from this
 * file keeps working unchanged. See shared-demo-types.ts for the
 * actual definitions and why they moved. */
import type { ImageRef } from "./shared-demo-types";
export type { EditorialVariant, ImageRef } from "./shared-demo-types";

export interface NavLink {
  label: string;
  href: string;
}

export interface CtaRef {
  label: string;
  href: string;
}

export interface MenuItem {
  name: string;
  description: string;
  price: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  items: MenuItem[];
}

export interface FeaturedDish {
  name: string;
  description: string;
  price: string;
  image: ImageRef;
}

export interface GalleryItem {
  image: ImageRef;
  caption?: string;
}

export interface HoursRow {
  day: string;
  hours: string;
}

export interface RestaurantDemoContent {
  brand: {
    name: string;
    wordmark: string;
    tagline: string;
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
    locationCue: string;
    image: ImageRef;
  };

  intro: {
    eyebrow: string;
    heading: string;
    body: string;
  };

  featuredDishes: {
    eyebrow: string;
    heading: string;
    dishes: FeaturedDish[];
  };

  menu: {
    eyebrow: string;
    heading: string;
    body: string;
    categories: MenuCategory[];
  };

  story: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    images: ImageRef[];
  };

  gallery: {
    eyebrow: string;
    heading: string;
    items: GalleryItem[];
  };

  visit: {
    eyebrow: string;
    heading: string;
    addressLines: string[];
    hours: HoursRow[];
    phone: string;
    phoneHref: string;
    directionsHref: string;
  };

  reservations: {
    eyebrow: string;
    heading: string;
    body: string;
    partySizes: number[];
    timeSlots: string[];
    note: string;
    demoDisclaimer: string;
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
