import Image from "next/image";
import type { EditorialVariant, ImageRef } from "@/content/demos/shared-demo-types";

/**
 * Fills an image slot for any SHENOVA restaurant demo. When a content
 * object supplies a real photo (`image.src`), that photo renders via
 * next/image — automatic responsive srcset, format conversion, and
 * lazy loading below the fold, matching the site's own performance
 * requirements. When no photo exists yet, this instead paints small,
 * original "editorial art" compositions: a warm base gradient, a
 * handful of seeded blurred shapes for a food/atmosphere-suggestive
 * silhouette, a photographic grain layer, and a soft vignette — a
 * graceful placeholder for a future demo (or a not-yet-photographed
 * slot on this one) rather than a blank box. Every generated instance
 * uses a different variant/seed pairing (see ember-kitchen.ts) so
 * nothing repeats identically, but it's still generated art, not a
 * photograph, and should be described as exactly that to anyone
 * reviewing a demo that still uses it.
 *
 * The swap path to real photography is one line: set `image.src` to a
 * real file's path (e.g. "/demos/restaurant/ember-kitchen/hero-dining-room.jpg")
 * — optionally with `image.objectPosition` if the subject isn't
 * centered — and this component renders that photo instead; nothing
 * else about the calling component changes.
 */
interface EditorialImageProps {
  image: ImageRef;
  aspect?: string; // CSS aspect-ratio value, e.g. "4/5" — see the inline style below for why
  className?: string;
  /** Adds a hairline border + soft shadow so the image reads as a
   * distinct, lifted photograph rather than blending into the page —
   * on by default. The lighter generated variants (e.g. "linen") sit
   * close in tone to the cream page background and are nearly
   * invisible without it. Set false only for a genuine full-bleed
   * usage (the hero), where a visible border around the whole
   * viewport would look wrong. */
  framed?: boolean;
  /** Sizing hint passed straight to next/image for a real photo — tune
   * per usage so the browser doesn't over-fetch. Defaults to a
   * reasonable general-purpose value. Ignored for generated art. */
  sizes?: string;
  /** Marks a real photo as above-the-fold / LCP-critical (skips lazy
   * loading, requests it eagerly). Only the hero should set this. */
  priority?: boolean;
}

export function EditorialImage({
  image,
  aspect = "4/3",
  className = "",
  framed = true,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
}: EditorialImageProps) {
  return (
    <div
      className={`relative overflow-hidden bg-[#EFE3CC] ${
        framed
          ? "border border-black/[0.06] shadow-[0_1px_2px_rgba(44,29,20,0.06),0_10px_24px_-14px_rgba(44,29,20,0.35)]"
          : ""
      } ${className}`}
      // Tailwind's build-time scanner can only see literal class
      // strings in source, not ones assembled from a runtime prop —
      // `aspect` comes from content config, so this has to be a real
      // inline style rather than a templated `aspect-[...]` class, or
      // it would silently produce no aspect ratio at all in the
      // production build.
      style={{ aspectRatio: aspect }}
    >
      {image.src ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          className="object-cover"
          style={{ objectPosition: image.objectPosition ?? "50% 50%" }}
        />
      ) : (
        <GeneratedArt variant={image.variant} seed={image.seed} alt={image.alt} />
      )}
    </div>
  );
}

const PALETTES: Record<
  EditorialVariant,
  { stops: [string, string, string]; blobA: string; blobB: string; vignette: string }
> = {
  char: {
    stops: ["#3B2115", "#7A3524", "#A23E32"],
    blobA: "#C96A4E",
    blobB: "#5C2A1C",
    vignette: "#20120B",
  },
  citrus: {
    stops: ["#F3D9A6", "#E4A855", "#C1602E"],
    blobA: "#F7E7C1",
    blobB: "#8B3A1E",
    vignette: "#5A2C12",
  },
  root: {
    stops: ["#8A7A4E", "#B9805A", "#5B4A2F"],
    blobA: "#D8A876",
    blobB: "#3E3220",
    vignette: "#241D12",
  },
  bloom: {
    stops: ["#E7C9A0", "#C98F76", "#F3E6D2"],
    blobA: "#E3B7A0",
    blobB: "#8A5B4A",
    vignette: "#4A3226",
  },
  glow: {
    stops: ["#2C1D14", "#7A4426", "#D8A876"],
    blobA: "#F0B36B",
    blobB: "#4A2A18",
    vignette: "#150C08",
  },
  linen: {
    // Lightest recipe in the set — the palette needed real internal
    // contrast (not just the outer frame) or it read as a blank tile
    // against the page's own cream background.
    stops: ["#EFE3CC", "#D8C6A6", "#B9A47C"],
    blobA: "#C9AE86",
    blobB: "#8A7454",
    vignette: "#6B5738",
  },
  // Automotive family (Apex Auto and future dealership demos) — cool,
  // metallic, near-black. Deliberately has zero overlap with the warm
  // restaurant palettes above; a "citrus" gradient behind a car would
  // read as a bug, not a design choice.
  carbon: {
    // Near-black brushed-metal feel — the default for dealership
    // interior/lot shots and most vehicle placeholders.
    stops: ["#1A1A1A", "#2B2B2B", "#0A0A0A"],
    blobA: "#4A4A4A",
    blobB: "#000000",
    vignette: "#000000",
  },
  steel: {
    // Cool gray-blue metallic — a lighter second tone so every vehicle
    // card doesn't read as an identical black rectangle.
    stops: ["#3A3F47", "#565C66", "#22262C"],
    blobA: "#7A8290",
    blobB: "#14171B",
    vignette: "#0D0F12",
  },
  crimson: {
    // Black-to-red — reserved for the hero and featured/highlight
    // slots only, matching the brief's "restrained red accent" rule.
    stops: ["#1A0A0C", "#4A0E14", "#7A1620"],
    blobA: "#B5121F",
    blobB: "#0A0A0A",
    vignette: "#050505",
  },
  // Contractors family (Stone Ridge and future home-service demos) —
  // bright, neutral, off-white/olive-taupe. Deliberately far lighter
  // and less saturated than either other family: this demo's whole
  // pitch is "calm and trustworthy," so even the placeholder art needs
  // to read as bright and understated, not moody or dramatic.
  paper: {
    // The default for hero/about/wide shots — a bright neutral
    // off-white-to-warm-stone gradient, closest in spirit to the
    // page's own #FAFAF9 background.
    stops: ["#F6F4EF", "#EAE5D9", "#D8D2C1"],
    blobA: "#E8E2D2",
    blobB: "#B3A489",
    vignette: "#6b6355",
  },
  moss: {
    // The demo's own olive-taupe accent family — for service cards
    // and mid-tone project shots.
    stops: ["#8C8563", "#6B6A4E", "#4F4E38"],
    blobA: "#A6A17E",
    blobB: "#3A3928",
    vignette: "#242318",
  },
  clay: {
    // A warmer, slightly deeper stone tone for project/gallery
    // variety, so every card doesn't read as the same pale rectangle.
    stops: ["#B8A888", "#9C8A66", "#6B5A3E"],
    blobA: "#C7B594",
    blobB: "#4A3E2A",
    vignette: "#2A2113",
  },
  // Real Estate family (Harlow Realty Group and future real-estate
  // demos) — bright and light like the Contractors family, but built
  // around teal + gold instead of olive-taupe, so property placeholders
  // never get mistaken for a Stone Ridge card at a glance.
  harbor: {
    // The default for hero/wide exterior shots — a deep-teal-to-sky
    // gradient standing in for a house-against-blue-sky photo.
    stops: ["#E9F1EE", "#9FC2B8", "#1F5A4E"],
    blobA: "#4E8C7C",
    blobB: "#153F37",
    vignette: "#0F2B26",
  },
  wheat: {
    // A warm gold-toned recipe for interior/kitchen-style placeholders —
    // pairs with the brand's restrained gold accent.
    stops: ["#F6EFDD", "#E4C87E", "#C99A44"],
    blobA: "#EAD9A6",
    blobB: "#8A6A2E",
    vignette: "#5A4A22",
  },
  sage: {
    // Soft green-gray neutral — for neighborhood/lifestyle shots, a
    // calmer middle ground between harbor's teal and wheat's gold.
    stops: ["#F0F3EE", "#C7D2C4", "#8FA28C"],
    blobA: "#AAB9A4",
    blobB: "#54614F",
    vignette: "#3A4436",
  },
  mist: {
    // The lightest recipe — a cool near-white gray-blue for team
    // portraits and any wide, quiet placeholder that needs to stay
    // unobtrusive rather than compete with real photography once it
    // exists.
    stops: ["#F7F8F7", "#E3E7E4", "#C7CFC9"],
    blobA: "#DCE2DE",
    blobB: "#9CA8A2",
    vignette: "#6b7570",
  },
  // Barbers & Salons family (Rowan Studio and future grooming/beauty
  // demos) — warm ivory base with wine/burgundy and brass accents,
  // deliberately distinct from every other warm family: lighter and
  // less rustic than Ember Kitchen's amber/rust, and built around a
  // deep wine rather than a bright crimson or gold.
  ivory: {
    // The default for hero/interior/wide shots — warm ivory-to-oat,
    // closest in spirit to the page's own cream background.
    stops: ["#F5F0E8", "#E4D9C8", "#C9B79E"],
    blobA: "#DCC9AC",
    blobB: "#8A7259",
    vignette: "#4a3d2e",
  },
  wine: {
    // Deep wine/burgundy — for hero and featured/highlight slots,
    // matching the brand's restrained wine accent.
    stops: ["#3D1620", "#6B2737", "#8C3B4A"],
    blobA: "#A85263",
    blobB: "#2A0F17",
    vignette: "#1a0a0d",
  },
  brass: {
    // Muted warm brass/gold — for detail shots and secondary accents.
    stops: ["#EDE0C8", "#C9A876", "#8B6F47"],
    blobA: "#D9BE8E",
    blobB: "#5C4A2E",
    vignette: "#332a1a",
  },
  umber: {
    // Warm dark umber-brown — for interior/atmosphere shots that need
    // more depth than ivory but shouldn't compete with the wine accent.
    stops: ["#4A3B2E", "#6B5643", "#8A7259"],
    blobA: "#9C826A",
    blobB: "#2E2419",
    vignette: "#1c160f",
  },
  // Automotive Services family (Summit Auto Care and future general-
  // repair/collision/smog demos) — cool steel-navy base with an amber/
  // safety-orange accent. Deliberately cooler and lighter than the
  // dealership Automotive family (carbon/steel/crimson): this demo's
  // whole pitch is "capable and trustworthy," not "black and red
  // showroom," so even the placeholder art needs to read as clean and
  // approachable rather than moody.
  slate: {
    // The default for hero/bay/wide shop shots — a deep steel-navy
    // gradient, the family's own "carbon."
    stops: ["#1F3A5C", "#2B4A70", "#16293F"],
    blobA: "#3E6693",
    blobB: "#0F1D2A",
    vignette: "#0A141E",
  },
  azure: {
    // A cooler mid-blue for service-card and secondary shop shots, so
    // every card doesn't read as the same near-navy rectangle.
    stops: ["#3B5B7E", "#4C7099", "#274257"],
    blobA: "#6E93B8",
    blobB: "#1B2F40",
    vignette: "#13212D",
  },
  amber: {
    // Warm amber/safety-orange — reserved for featured/highlight work
    // slots, matching the brand's restrained amber accent (never used
    // as a full-page base tone, only as this placeholder recipe).
    stops: ["#3A2712", "#8A5A1E", "#D9822B"],
    blobA: "#E8A855",
    blobB: "#241505",
    vignette: "#150C02",
  },
};

/** Deterministic PRNG (mulberry32) — same seed always produces the same
 * composition, which matters for consistent server-rendered output
 * (no hydration mismatch, no client-only randomness). */
function mulberry32(seed: number) {
  let a = seed >>> 0 || 1;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function GeneratedArt({
  variant,
  seed,
  alt,
}: {
  variant: EditorialVariant;
  seed: number;
  alt: string;
}) {
  const palette = PALETTES[variant];
  const rand = mulberry32(seed * 97 + 13);
  const uid = `ek-${variant}-${seed}`;

  const blobs = Array.from({ length: 3 }, (_, i) => {
    const cx = 15 + rand() * 70;
    const cy = 15 + rand() * 70;
    const rx = 18 + rand() * 22;
    const ry = 14 + rand() * 20;
    const rotate = rand() * 180;
    const color = i % 2 === 0 ? palette.blobA : palette.blobB;
    const opacity = 0.16 + rand() * 0.16;
    return { cx, cy, rx, ry, rotate, color, opacity, key: i };
  });

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={alt}
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        <linearGradient id={`${uid}-base`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={palette.stops[0]} />
          <stop offset="55%" stopColor={palette.stops[1]} />
          <stop offset="100%" stopColor={palette.stops[2]} />
        </linearGradient>
        <radialGradient id={`${uid}-vignette`} cx="50%" cy="45%" r="75%">
          <stop offset="55%" stopColor={palette.vignette} stopOpacity="0" />
          <stop offset="100%" stopColor={palette.vignette} stopOpacity="0.45" />
        </radialGradient>
        <filter id={`${uid}-blur`}>
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id={`${uid}-grain`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={seed} result="noise" />
          <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.9 0" />
        </filter>
      </defs>

      <rect x="0" y="0" width="100" height="100" fill={`url(#${uid}-base)`} />

      <g filter={`url(#${uid}-blur)`}>
        {blobs.map((b) => (
          <ellipse
            key={b.key}
            cx={b.cx}
            cy={b.cy}
            rx={b.rx}
            ry={b.ry}
            fill={b.color}
            opacity={b.opacity}
            transform={`rotate(${b.rotate} ${b.cx} ${b.cy})`}
          />
        ))}
      </g>

      <rect x="0" y="0" width="100" height="100" filter={`url(#${uid}-grain)`} opacity="0.05" />
      <rect x="0" y="0" width="100" height="100" fill={`url(#${uid}-vignette)`} />
    </svg>
  );
}
