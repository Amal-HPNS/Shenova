import type { RestaurantDemoContent } from "./restaurant-demo-types";

/**
 * All Ember Kitchen–specific content lives here and nowhere else.
 * Every component under src/components/demos/restaurant reads its copy
 * from this object (or a future sibling implementing the same
 * RestaurantDemoContent shape) — nothing restaurant-specific is
 * hardcoded in JSX. To personalize this demo for a real client later,
 * the fast path is: copy this file, replace the values, point a new
 * route at it.
 *
 * Ember Kitchen is an explicitly fictional SHENOVA demo concept. Menu
 * items and prices are invented for demonstration. Nothing here claims
 * an award, press coverage, a review, a reservation count, or a
 * specific number of years in business — see the project's demo
 * honesty requirements.
 */
export const emberKitchen: RestaurantDemoContent = {
  brand: {
    name: "Ember Kitchen",
    wordmark: "Ember Kitchen",
    tagline: "A seasonal kitchen in the heart of Millbrook.",
  },

  nav: {
    links: [
      { label: "Menu", href: "#menu" },
      { label: "Our Story", href: "#story" },
      { label: "Visit", href: "#visit" },
      { label: "Reservations", href: "#reservations" },
    ],
    primaryCta: { label: "Reserve a Table", href: "#reservations" },
  },

  hero: {
    eyebrow: "Seasonal Kitchen · Millbrook",
    headline: "A table worth the wait.",
    subhead:
      "Ember Kitchen is a seasonal neighborhood restaurant built around ingredients at their peak and a room that feels like someone's expecting you.",
    primaryCta: { label: "Reserve a Table", href: "#reservations" },
    secondaryCta: { label: "View Menu", href: "#menu" },
    locationCue: "Open Tuesday–Sunday, 5:30–10pm · Downtown Millbrook",
    image: {
      src: "/demos/restaurant/ember-kitchen/hero-dining-room.jpg",
      alt: "Warm, candlelit dining room at Ember Kitchen with dark wood paneling and tables set for service",
      variant: "glow",
      seed: 1,
      objectPosition: "50% 42%",
    },
  },

  intro: {
    eyebrow: "Our Approach",
    heading: "Cooked around what's good right now.",
    body: "The menu follows the market, not the other way around — a handful of dishes done well, built from what came in that morning and changed the moment something better does.",
  },

  featuredDishes: {
    eyebrow: "From the Kitchen",
    heading: "A few signature plates",
    dishes: [
      {
        name: "Grilled Hanger Steak",
        description: "Red wine jus, charred garlic, rosemary",
        price: "$34",
        image: {
          src: "/demos/restaurant/ember-kitchen/dish-beef.jpg",
          alt: "Grilled hanger steak with red wine jus, charred garlic, and rosemary",
          variant: "char",
          seed: 2,
        },
      },
      {
        name: "Tagliatelle al Ragù",
        description: "Slow-braised beef ragù, parmesan, fresh herbs",
        price: "$27",
        image: {
          src: "/demos/restaurant/ember-kitchen/dish-pasta.jpg",
          alt: "Tagliatelle pasta with slow-braised beef ragù and shaved parmesan",
          variant: "root",
          seed: 3,
        },
      },
      {
        name: "Pan-Seared Salmon",
        description: "Crispy skin, brown butter, charred scallion",
        price: "$29",
        image: {
          src: "/demos/restaurant/ember-kitchen/dish-fish.jpg",
          alt: "Pan-seared salmon with crispy skin, brown butter, and charred scallion",
          variant: "citrus",
          seed: 4,
        },
      },
      {
        name: "Dark Chocolate Tart",
        description: "Cocoa tuile, sea salt, vanilla bean ice cream",
        price: "$12",
        image: {
          src: "/demos/restaurant/ember-kitchen/dish-dessert.jpg",
          alt: "Dark chocolate tart with a cocoa tuile and a quenelle of vanilla bean ice cream",
          variant: "bloom",
          seed: 5,
        },
      },
    ],
  },

  menu: {
    eyebrow: "The Menu",
    heading: "Tonight's menu, right here",
    body: "No PDF to download and no photo of a laminated page — the full menu, built directly into the site and easy to browse from a phone at the door.",
    categories: [
      {
        id: "starters",
        label: "Starters",
        items: [
          {
            name: "House Focaccia",
            description: "Whipped cultured butter, flaky salt",
            price: "$8",
          },
          {
            name: "Charred Little Gems",
            description: "Anchovy vinaigrette, pecorino, breadcrumb",
            price: "$14",
          },
          {
            name: "Heirloom Tomato Toast",
            description: "Ricotta, basil oil, aged balsamic",
            price: "$13",
          },
          {
            name: "Soup of the Day",
            description: "Ask your server what's simmering",
            price: "$11",
          },
        ],
      },
      {
        id: "mains",
        label: "Mains",
        items: [
          {
            name: "Wood-Fired Half Chicken",
            description: "Preserved lemon, olive, salsa verde",
            price: "$28",
          },
          {
            name: "Seared Diver Scallops",
            description: "Brown butter, charred corn, chili oil",
            price: "$32",
          },
          {
            name: "Cast-Iron Mushroom Risotto",
            description: "Taleggio, thyme, toasted walnut",
            price: "$24",
          },
          {
            name: "Grilled Hanger Steak",
            description: "Red wine jus, charred garlic, rosemary",
            price: "$34",
          },
          {
            name: "Tagliatelle al Ragù",
            description: "Slow-braised beef ragù, parmesan, fresh herbs",
            price: "$27",
          },
          {
            name: "Pan-Seared Salmon",
            description: "Crispy skin, brown butter, charred scallion",
            price: "$29",
          },
          {
            name: "Market Fish",
            description: "Daily preparation — ask your server",
            price: "MP",
          },
        ],
      },
      {
        id: "desserts",
        label: "Desserts",
        items: [
          {
            name: "Olive Oil Cake",
            description: "Citrus curd, crème fraîche",
            price: "$10",
          },
          {
            name: "Dark Chocolate Tart",
            description: "Cocoa tuile, sea salt, vanilla bean ice cream",
            price: "$12",
          },
          {
            name: "Seasonal Fruit Crostata",
            description: "Vanilla bean ice cream",
            price: "$10",
          },
        ],
      },
      {
        id: "drinks",
        label: "Drinks",
        items: [
          {
            name: "House Red / White Blend",
            description: "Glass or bottle",
            price: "$12 / $44",
          },
          {
            name: "Rotating Draft",
            description: "Ask your server what's pouring",
            price: "$8",
          },
          {
            name: "Rosemary Paloma",
            description: "Mezcal, grapefruit, rosemary",
            price: "$14",
          },
          {
            name: "Sparkling Water",
            description: "Large format, for the table",
            price: "$5",
          },
        ],
      },
    ],
  },

  story: {
    eyebrow: "Our Story",
    heading: "A kitchen built on seasons",
    paragraphs: [
      "Ember Kitchen started with a simple idea: cook what's good right now, and treat the people who show up for it like guests in a home, not covers on a table.",
      "The menu changes with the seasons and the market — sometimes daily — because a dish is only as good as what went into it that morning. The room is small on purpose. It's easier to take care of people that way.",
    ],
    images: [
      {
        src: "/demos/restaurant/ember-kitchen/story-kitchen.jpg",
        alt: "A chef plating a dish in the Ember Kitchen kitchen",
        variant: "char",
        seed: 6,
        objectPosition: "32% 45%",
      },
      {
        src: "/demos/restaurant/ember-kitchen/gallery-interior.jpg",
        alt: "Warm dining room interior at Ember Kitchen, with a table set near the fireplace",
        variant: "linen",
        seed: 7,
      },
    ],
  },

  gallery: {
    eyebrow: "A Look Inside",
    heading: "Gallery",
    items: [
      {
        image: {
          src: "/demos/restaurant/ember-kitchen/gallery-food.jpg",
          alt: "Plated seasonal dish with roasted carrots and herbs",
          variant: "char",
          seed: 8,
        },
        caption: "Tonight's special",
      },
      {
        image: {
          src: "/demos/restaurant/ember-kitchen/gallery-interior.jpg",
          alt: "Ember Kitchen dining room, tables set near the fireplace",
          variant: "linen",
          seed: 9,
        },
        caption: "The dining room",
      },
      {
        image: {
          src: "/demos/restaurant/ember-kitchen/story-kitchen.jpg",
          alt: "A chef plating a dish in the Ember Kitchen kitchen",
          variant: "root",
          seed: 10,
          objectPosition: "32% 45%",
        },
        caption: "In the kitchen",
      },
      {
        image: {
          src: "/demos/restaurant/ember-kitchen/hero-dining-room.jpg",
          alt: "The main dining room at Ember Kitchen",
          variant: "glow",
          seed: 11,
          objectPosition: "50% 40%",
        },
        caption: "The main room",
      },
      {
        image: {
          src: "/demos/restaurant/ember-kitchen/gallery-table.jpg",
          alt: "Table set for evening service with candlelight",
          variant: "bloom",
          seed: 12,
        },
        caption: "Evening service",
      },
      {
        image: {
          src: "/demos/restaurant/ember-kitchen/gallery-bar.jpg",
          alt: "The bar at Ember Kitchen, lined with spirits and warm light",
          variant: "citrus",
          seed: 13,
        },
        caption: "At the bar",
      },
      {
        image: {
          src: "/demos/restaurant/ember-kitchen/dish-dessert.jpg",
          alt: "Dark chocolate tart plated with a cocoa tuile",
          variant: "root",
          seed: 14,
        },
        caption: "Dessert course",
      },
    ],
  },

  visit: {
    eyebrow: "Visit",
    heading: "Find us in Millbrook",
    addressLines: ["214 Miller Ave", "Millbrook", "(Demo address — fictional)"],
    hours: [
      { day: "Mon", hours: "Closed" },
      { day: "Tue – Thu", hours: "5:30pm – 9:30pm" },
      { day: "Fri – Sat", hours: "5:30pm – 10:00pm" },
      { day: "Sun", hours: "5:00pm – 9:00pm" },
    ],
    phone: "(555) 018-2249",
    phoneHref: "tel:+15550182249",
    directionsHref: "https://www.google.com/maps/search/?api=1&query=214+Miller+Ave+Millbrook",
  },

  reservations: {
    eyebrow: "Reservations",
    heading: "Reserve a table",
    body: "Pick a party size, date, and time — we'll take it from there.",
    partySizes: [1, 2, 3, 4, 5, 6, 7, 8],
    timeSlots: [
      "5:30 PM",
      "6:00 PM",
      "6:30 PM",
      "7:00 PM",
      "7:30 PM",
      "8:00 PM",
      "8:30 PM",
      "9:00 PM",
    ],
    note: "Prefer to call? We're happy to help you find a time.",
    demoDisclaimer:
      "This is a demo reservation experience — Ember Kitchen isn't a real restaurant, so nothing was actually booked. A real SHENOVA client site would connect this to your reservation system (OpenTable, Resy, Tock, or a custom flow) or send the request straight to your inbox.",
  },

  footer: {
    note: "Ember Kitchen is a fictional concept created by SHENOVA to demonstrate what a real restaurant website could look like.",
  },

  demoBadge: {
    label: "SHENOVA Demo",
    ctaLabel: "Build a site like this →",
    ctaHref: "/start",
    homeHref: "/",
  },
};
