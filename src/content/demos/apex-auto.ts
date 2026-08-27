import type { DealershipDemoContent } from "./dealership-demo-types";

/**
 * All Apex Auto–specific content lives here and nowhere else. Every
 * component under src/components/demos/automotive reads its copy from
 * this object (or a future sibling implementing the same
 * DealershipDemoContent shape) — nothing dealership-specific is
 * hardcoded in JSX. Vehicle inventory lives separately in
 * apex-auto-inventory.ts, since it changes independently of brand
 * copy.
 *
 * Apex Auto is an explicitly fictional SHENOVA demo concept. Nothing
 * here claims a Google rating, a sales count, an award, a years-in-
 * business figure, a certification program, or a warranty program —
 * see the project's demo honesty requirements.
 */
export const apexAuto: DealershipDemoContent = {
  brand: {
    name: "Apex Auto",
    wordmark: "Apex Auto",
    tagline: "Premium independent dealership.",
    phoneDigits: "5550142887",
    phoneDisplay: "(555) 014-2887",
  },

  nav: {
    links: [
      { label: "Inventory", href: "/examples/automotive/dealership/inventory" },
      { label: "Financing", href: "/examples/automotive/dealership#financing" },
      { label: "Trade-In", href: "/examples/automotive/dealership#trade-in" },
      { label: "About", href: "/examples/automotive/dealership#about" },
      { label: "Contact", href: "/examples/automotive/dealership#visit" },
    ],
    primaryCta: { label: "Shop Inventory", href: "/examples/automotive/dealership/inventory" },
  },

  hero: {
    eyebrow: "Premium Independent Dealership",
    headline: "Inventory worth the drive.",
    subhead:
      "Apex Auto is an independent dealership built around transparent pricing and inventory that's actually worth seeing in person.",
    primaryCta: { label: "Shop Inventory", href: "/examples/automotive/dealership/inventory" },
    secondaryCta: { label: "Get Pre-Approved", href: "/examples/automotive/dealership#financing" },
    image: {
      src: "/demos/automotive/apex/apex-hero.jpg",
      alt: "Apex Auto vehicle parked outside the dealership at night",
      variant: "crimson",
      seed: 1,
    },
  },

  quickSearch: {
    heading: "Find your next vehicle",
    makes: [
      "BMW",
      "Mercedes-Benz",
      "Audi",
      "Ford",
      "Toyota",
      "Chevrolet",
      "Honda",
      "Porsche",
      "Tesla",
      "Jeep",
      "GMC",
    ],
    bodyStyles: ["Sedan", "SUV", "Truck"],
    priceRanges: [
      { label: "Under $30,000", max: 30000 },
      { label: "$30,000 – $35,000", min: 30000, max: 35000 },
      { label: "$35,000 – $40,000", min: 35000, max: 40000 },
      { label: "$40,000+", min: 40000 },
    ],
    submitLabel: "Search Inventory",
  },

  featuredVehiclesHeading: {
    eyebrow: "From Our Lot",
    heading: "Featured vehicles",
    body: "A look at what's currently on the lot — see the full inventory for everything available.",
    viewAllCta: { label: "View All Inventory", href: "/examples/automotive/dealership/inventory" },
  },

  whyUs: {
    eyebrow: "Why Apex Auto",
    heading: "Buying a car, done right",
    points: [
      {
        title: "Transparent Pricing",
        body: "Every vehicle is priced clearly up front — no hidden fees, no surprise add-ons at the desk.",
      },
      {
        title: "No-Pressure Experience",
        body: "Browse, ask questions, and take your time. We're here to help you decide, not rush you into one.",
      },
      {
        title: "Independently Owned",
        body: "A locally owned lot, not a franchise script — decisions get made by people you can actually talk to.",
      },
      {
        title: "Flexible Financing Options",
        body: "We work with multiple lenders to find terms that fit your situation, not a one-size-fits-all rate.",
      },
    ],
  },

  financing: {
    eyebrow: "Financing",
    heading: "Financing made simple",
    body: "Get a sense of your options before you ever step onto the lot.",
    preApproval: {
      heading: "Get Pre-Approved",
      body: "Tell us a bit about what you're looking for and we'll reach out to talk through your options.",
      submitLabel: "Get Pre-Approved",
      vehicleTypeOptions: ["Sedan", "SUV", "Truck", "Not sure yet"],
      disclaimer:
        "This is a demo experience — no credit application is submitted and no credit check is performed. A real Apex Auto site would connect this to a real finance provider or DealerCenter-type system.",
      confirmationHeading: "Thanks — here's what happens next",
      confirmationBody:
        "This is a demo, so nothing was actually submitted. On a real SHENOVA client site, this would notify the dealership's finance team directly.",
    },
    estimator: {
      heading: "Estimate Your Payment",
      body: "Get a rough sense of a monthly payment — this is an illustrative estimate, not an offer of credit.",
      termsMonths: [36, 48, 60, 72],
      illustrativeAprPercent: 6.9,
      disclaimer:
        "Estimate only, based on an illustrative 6.9% APR. Actual rate and payment depend on credit approval and lender terms.",
    },
  },

  tradeIn: {
    eyebrow: "Trade-In",
    heading: "Value your trade",
    body: "Tell us about your current vehicle and we'll follow up with next steps.",
    conditionOptions: ["Excellent", "Good", "Fair", "Needs Work"],
    submitLabel: "Get Trade-In Info",
    disclaimer:
      "This is a demo — it does not generate a real valuation. A real Apex Auto site would connect this to a live appraisal tool or route it to a staff member for a hands-on review.",
    confirmationHeading: "Thanks for the details",
    confirmationBody:
      "This is a demo, so no valuation was generated. A real Apex Auto site would connect this to a live appraisal tool or route it to a staff member for a hands-on review.",
  },

  about: {
    eyebrow: "About Apex Auto",
    heading: "An independent dealership, run straightforward",
    paragraphs: [
      "Apex Auto is an independently owned dealership built around a simple idea: make the inventory good, price it fairly, and stay out of the way while people decide.",
      "We hand-pick what goes on the lot instead of taking on everything that comes through auction. If it wouldn't earn a spot in our own driveway, it doesn't earn a spot on ours.",
    ],
    image: {
      src: "/demos/automotive/apex/apex-showroom.jpg",
      alt: "Apex Auto showroom floor, rows of inventory beneath the Apex Auto sign",
      variant: "carbon",
      seed: 6,
    },
  },

  vehicleInquiry: {
    heading: "Ask about this vehicle",
    body: "Have a question or want to schedule a test drive? Send us a message and we'll follow up.",
    submitLabel: "Send Inquiry",
    disclaimer:
      "This is a demo — no message is actually sent to Apex Auto. A real Apex Auto site would route this straight to the sales team's inbox or CRM.",
    confirmationHeading: "Thanks for reaching out",
    confirmationBody:
      "This is a demo, so nothing was actually sent. On a real SHENOVA client site, this would notify the dealership immediately.",
  },

  visit: {
    eyebrow: "Visit",
    heading: "Find us",
    addressLines: ["4820 Commerce Drive", "Fairview", "(Demo address — fictional)"],
    hours: [
      { day: "Mon – Fri", hours: "9:00am – 7:00pm" },
      { day: "Sat", hours: "9:00am – 6:00pm" },
      { day: "Sun", hours: "Closed" },
    ],
    phoneDisplay: "(555) 014-2887",
    phoneHref: "tel:+15550142887",
    directionsHref: "https://www.google.com/maps/search/?api=1&query=4820+Commerce+Drive+Fairview",
  },

  footer: {
    note: "Apex Auto is a fictional concept created by SHENOVA to demonstrate what a real dealership website could look like.",
  },

  demoBadge: {
    label: "SHENOVA Demo",
    ctaLabel: "Build a site like this →",
    ctaHref: "/start",
    homeHref: "/",
  },
};
