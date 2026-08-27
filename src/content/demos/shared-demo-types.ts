/**
 * Types shared by every SHENOVA industry demo — not specific to
 * restaurants or dealerships. Originally lived in
 * restaurant-demo-types.ts (the first demo built); extracted here once
 * a second demo (automotive) needed the same image system, so neither
 * vertical's types file has to import from the other's.
 */

/** The handful of generated "editorial art" treatments EditorialImage
 * knows how to paint when no real photograph is supplied yet — see
 * that component for what each recipe actually looks like. Grouped by
 * which demo they were designed for; nothing stops any demo from using
 * any variant, but pairing "citrus"/"linen" with a dealership page (or
 * "carbon"/"steel" with a restaurant page) would look visually wrong,
 * so pick from the family that matches the demo's own palette. */
export type EditorialVariant =
  // Restaurant (warm, food/interior-toned)
  | "char"
  | "citrus"
  | "root"
  | "bloom"
  | "glow"
  | "linen"
  // Automotive (cool, metallic/near-black-toned)
  | "carbon"
  | "steel"
  | "crimson"
  // Contractors (bright, neutral off-white/olive-taupe-toned)
  | "paper"
  | "moss"
  | "clay"
  // Real Estate (bright, teal/gold-toned)
  | "harbor"
  | "wheat"
  | "sage"
  | "mist"
  // Barbers & Salons (warm ivory, wine/burgundy + brass-toned)
  | "ivory"
  | "wine"
  | "brass"
  | "umber"
  // Automotive Services (cool steel-navy + amber/safety-orange-toned) —
  // Summit Auto Care and future general-repair/collision/smog demos.
  // Deliberately distinct from the dealership Automotive family above
  // (carbon/steel/crimson, near-black + red): this family is lighter
  // and cooler, built around navy + amber rather than black + red, so
  // a Summit Auto Care card is never mistaken for an Apex Auto one.
  | "slate"
  | "azure"
  | "amber";

/**
 * One image slot anywhere in a SHENOVA demo. `src` is intentionally
 * optional: leave it unset and EditorialImage renders original,
 * generated placeholder art in the given variant/seed; the moment a
 * real photo exists for this spot, set `src` to its path and the same
 * component renders that photo instead — no other code changes.
 */
export interface ImageRef {
  /** Path to a real photo, once one exists (e.g. "/demos/restaurant/ember-kitchen/hero-dining-room.jpg"). Omit for generated placeholder art. */
  src?: string;
  /** Always required, even for placeholder art — this is what a screen reader announces. */
  alt: string;
  /** Which generated-art treatment to use when `src` is absent. */
  variant: EditorialVariant;
  /** Any fixed integer — varies the generated composition so two images using the same variant don't look identical. Ignored once `src` is set. */
  seed: number;
  /** CSS object-position for a real photo (e.g. "50% 42%"), so a photo whose subject isn't centered can be aimed at a crop without touching component code. Ignored when `src` is absent; defaults to center when omitted. */
  objectPosition?: string;
}
