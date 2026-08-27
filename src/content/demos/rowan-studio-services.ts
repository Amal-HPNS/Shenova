import type { Service } from "./barbers-salons-demo-types";

/**
 * Rowan Studio's fictional service menu — 13 services across 4
 * categories (Hair, Grooming, Color & Styling, Beauty & Specialty),
 * covering barber-leaning, salon-leaning, and beauty-specialty services
 * without trying to be every possible business at once — see the
 * project's "focused enough to feel like a real business" requirement.
 * Every price and duration is invented demo content.
 */
export const rowanStudioServices: Service[] = [
  {
    slug: "signature-haircut",
    name: "Signature Haircut",
    category: "Hair",
    description: "A precision cut, tailored in a quick consultation before we start.",
    price: 58,
    durationMinutes: 45,
  },
  {
    slug: "skin-fade",
    name: "Skin Fade",
    category: "Hair",
    description: "A clean, blended fade with as much or as little contrast as you want.",
    price: 52,
    durationMinutes: 40,
  },
  {
    slug: "kids-haircut",
    name: "Kids Haircut (12 & Under)",
    category: "Hair",
    description: "A relaxed, no-rush cut for younger clients.",
    price: 32,
    durationMinutes: 30,
  },
  {
    slug: "beard-trim-shape",
    name: "Beard Trim & Shape",
    category: "Grooming",
    description: "Shaped and cleaned up with a straight razor lineup.",
    price: 28,
    durationMinutes: 20,
  },
  {
    slug: "hot-towel-shave",
    name: "Hot Towel Shave",
    category: "Grooming",
    description: "A traditional hot towel prep and straight razor shave.",
    price: 45,
    durationMinutes: 35,
  },
  {
    slug: "blowout-style",
    name: "Blowout & Style",
    category: "Color & Styling",
    description: "Wash, blow-dry, and style — great on its own or paired with a color service.",
    price: 65,
    startingAt: true,
    durationMinutes: 45,
  },
  {
    slug: "root-touch-up",
    name: "Root Touch-Up",
    category: "Color & Styling",
    description: "Single-process color to refresh your roots, blended to match.",
    price: 95,
    startingAt: true,
    durationMinutes: 60,
  },
  {
    slug: "full-color",
    name: "Full Color",
    category: "Color & Styling",
    description: "All-over single-process color, from consultation to finished style.",
    price: 140,
    startingAt: true,
    durationMinutes: 120,
  },
  {
    slug: "balayage",
    name: "Balayage",
    category: "Color & Styling",
    description: "Hand-painted, dimensional color for a natural, grown-out look.",
    price: 185,
    startingAt: true,
    durationMinutes: 150,
  },
  {
    slug: "special-occasion-styling",
    name: "Special-Occasion Styling",
    category: "Color & Styling",
    description: "Updos and formal styling for events, weddings, and photos.",
    price: 85,
    startingAt: true,
    durationMinutes: 60,
  },
  {
    slug: "lash-lift-tint",
    name: "Lash Lift & Tint",
    category: "Beauty & Specialty",
    description: "A curl and tint that lasts several weeks — no extensions or falsies.",
    price: 75,
    durationMinutes: 45,
  },
  {
    slug: "brow-shape-tint",
    name: "Brow Shape & Tint",
    category: "Beauty & Specialty",
    description: "Shaped, tweezed, and tinted to fit your natural brow.",
    price: 38,
    durationMinutes: 25,
  },
  {
    slug: "deep-conditioning-treatment",
    name: "Deep Conditioning Treatment",
    category: "Beauty & Specialty",
    description: "A restorative treatment for dry or color-treated hair — a great add-on to any service.",
    price: 35,
    durationMinutes: 20,
  },
];
