import type { GalleryImage } from "./barbers-salons-demo-types";

/**
 * Rowan Studio's gallery — a mix of finished styles, studio/atmosphere
 * shots, and detail/work-in-progress shots, grouped loosely by
 * `category` for the editorial grid layout (see GallerySection — not a
 * strict taxonomy, just enough to vary the composition). Photography is
 * placeholder `EditorialImage` art (no `src` set) until a real photo
 * pack exists — see the photography asset list delivered alongside
 * this build.
 */
export const rowanStudioGallery: GalleryImage[] = [
  {
    image: {
      src: "/demos/barbers-salons/rowan-studio/gallery-style-skin-fade.jpg",
      alt: "Clean skin fade with a sharp lineup, shown in profile",
      variant: "umber",
      seed: 1,
    },
    category: "Styles",
  },
  {
    image: {
      src: "/demos/barbers-salons/rowan-studio/gallery-style-balayage.jpg",
      alt: "Soft, blended balayage result in loose waves",
      variant: "brass",
      seed: 2,
    },
    category: "Styles",
  },
  {
    image: {
      src: "/demos/barbers-salons/rowan-studio/gallery-style-textured-crop.jpg",
      alt: "Textured curly crop styled with a matte finish",
      variant: "umber",
      seed: 3,
    },
    category: "Styles",
  },
  {
    image: {
      src: "/demos/barbers-salons/rowan-studio/gallery-style-blowout-waves.jpg",
      alt: "Finished blowout with loose waves",
      variant: "wine",
      seed: 4,
    },
    category: "Styles",
  },
  {
    image: {
      src: "/demos/barbers-salons/rowan-studio/gallery-studio-chairs.jpg",
      alt: "Studio interior with barber chairs and warm light",
      variant: "ivory",
      seed: 5,
    },
    category: "Studio",
  },
  {
    image: {
      src: "/demos/barbers-salons/rowan-studio/gallery-studio-styling-station.jpg",
      alt: "Styling station with a round mirror and product bottles laid out",
      variant: "ivory",
      seed: 6,
    },
    category: "Studio",
  },
  {
    image: {
      src: "/demos/barbers-salons/rowan-studio/gallery-studio-waiting-area.jpg",
      alt: "Lounge seating area with a leather sofa, armchair, and plants",
      variant: "brass",
      seed: 7,
    },
    category: "Studio",
  },
  {
    image: {
      src: "/demos/barbers-salons/rowan-studio/gallery-studio-wide-floor.jpg",
      alt: "Wide shot of the studio floor with barber chairs and tall windows",
      variant: "ivory",
      seed: 8,
    },
    category: "Studio",
  },
  {
    image: {
      src: "/demos/barbers-salons/rowan-studio/gallery-detail-shears-comb.jpg",
      alt: "Close-up of shears and a comb laid out on a station",
      variant: "umber",
      seed: 9,
    },
    category: "Detail Work",
  },
  {
    image: {
      src: "/demos/barbers-salons/rowan-studio/gallery-detail-hands-fade.jpg",
      alt: "Hands shaping the back of a fade with a straight razor and comb",
      variant: "wine",
      seed: 10,
    },
    category: "Detail Work",
  },
  {
    image: {
      src: "/demos/barbers-salons/rowan-studio/gallery-detail-color-painting.jpg",
      alt: "Color being painted on in fine foiled sections",
      variant: "brass",
      seed: 11,
    },
    category: "Detail Work",
  },
  {
    image: {
      src: "/demos/barbers-salons/rowan-studio/gallery-detail-razor-lineup.jpg",
      alt: "Straight razor detail during a beard lineup",
      variant: "umber",
      seed: 12,
    },
    category: "Detail Work",
  },
];
