import type { RealEstateDemoContent } from "./real-estate-demo-types";

/**
 * Harlow Realty Group — SHENOVA's first real-estate demo (Direction A,
 * approved 2026-08-27: broad, reusable residential). Fictional brand,
 * fictional town (Fairhaven) and neighborhoods, fictional team and
 * listings. No invented awards, "Top Producer" claims, years in
 * business, sales volume, review counts, brokerage affiliations,
 * MLS/IDX connectivity, license numbers, or sold-property statistics —
 * see the project's honesty requirements. `PropertyStatus` intentionally
 * has no "Sold" value: showing fictional sold properties would read as
 * an implied sales-volume/track-record claim, which is exactly what's
 * barred here.
 */
export const harlowRealty: RealEstateDemoContent = {
  brand: {
    name: "Harlow Realty Group",
    wordmark: "Harlow",
    tagline: "Real estate in Fairhaven, done right.",
    phoneDigits: "5550147723",
    phoneDisplay: "(555) 014-7723",
    email: "hello@harlowrealtygroup.com",
  },

  nav: {
    links: [
      { label: "Properties", href: "/examples/real-estate/properties" },
      { label: "Buy", href: "/examples/real-estate#buy" },
      { label: "Sell", href: "/examples/real-estate#sell" },
      { label: "Neighborhoods", href: "/examples/real-estate#neighborhoods" },
      { label: "About", href: "/examples/real-estate#team" },
      { label: "Contact", href: "/examples/real-estate#contact" },
    ],
    primaryCta: { label: "View Properties", href: "/examples/real-estate/properties" },
  },

  hero: {
    eyebrow: "Fairhaven & Surrounding Areas",
    headline: "Find your next home in Fairhaven.",
    subhead:
      "Browse homes for sale across Fairhaven and the surrounding towns, backed by a local team that actually answers the phone.",
    image: {
      alt: "Aerial view of Fairhaven at sunset, with homes along the water and wooded hills beyond",
      variant: "harbor",
      seed: 1,
      src: "/demos/real-estate/harlow-realty/hero-fairhaven.jpg",
    },
    search: {
      heading: "Search Homes",
      locations: [
        "Wrenfield",
        "Copper Hollow",
        "Lakeside Commons",
        "Old Mill Quarter",
        "Birch Hill",
        "Harbor Row",
      ],
      propertyTypes: ["Single Family", "Condo", "Townhouse", "Multi-Family", "Land"],
      priceRanges: [
        { label: "Under $350,000", max: 350000 },
        { label: "$350,000 – $550,000", min: 350000, max: 550000 },
        { label: "$550,000 – $800,000", min: 550000, max: 800000 },
        { label: "$800,000 – $1,100,000", min: 800000, max: 1100000 },
        { label: "$1,100,000+", min: 1100000 },
      ],
      submitLabel: "Search Homes",
    },
    secondaryCta: { label: "Thinking of Selling?", href: "/examples/real-estate#sell" },
  },

  featuredListingsHeading: {
    eyebrow: "Featured Listings",
    heading: "Homes worth a second look",
    body: "A few of our current listings across Fairhaven and the surrounding area.",
    viewAllCta: { label: "View All Properties", href: "/examples/real-estate/properties" },
  },

  buySell: {
    eyebrow: "Buy or Sell",
    heading: "Whichever side of the table you're on, we've got you.",
    body: "Buying and selling are different journeys — Harlow treats them that way.",
    buy: {
      heading: "Looking to Buy?",
      body: "We'll help you find a home that actually fits — not just whatever's newest on the market this week.",
      bullets: [
        "Personalized property search",
        "Neighborhood guidance",
        "Offer & negotiation support",
        "Coordination through closing",
      ],
      cta: { label: "Start Your Search", href: "/examples/real-estate/properties" },
    },
    sell: {
      heading: "Thinking of Selling?",
      body: "Get a clear, honest read on where your home stands before you list — not a guess.",
      bullets: [
        "Pricing guidance grounded in local comparables",
        "Prep & presentation advice",
        "Marketing to serious buyers",
        "Support through offer and closing",
      ],
      cta: { label: "Talk to an Agent", href: "/examples/real-estate#contact" },
    },
    homeValue: {
      heading: "What's My Home Worth?",
      body: "Tell us a bit about your home and we'll follow up with a market comparison — not an instant, automated number.",
      addressLabel: "Property Address",
      timelineLabel: "Selling Timeline",
      timelineOptions: ["Ready now", "Within 3 months", "Within 6 months", "Just exploring"],
      submitLabel: "Request a Home Value Estimate",
      disclaimer:
        "This is a demo request form — no valuation is generated automatically, and nothing is actually sent.",
      confirmationHeading: "Request received (demo)",
      confirmationBody:
        "In a real Harlow Realty Group website, this would notify an agent to prepare a comparative market analysis for your home. This demo doesn't generate a valuation or contact anyone — a real implementation could connect to an agent review, a CMA workflow, or a property-data service.",
    },
  },

  neighborhoods: {
    eyebrow: "Where We Work",
    heading: "Neighborhoods & service areas",
    body: "Harlow works across Fairhaven and the surrounding towns — here's a look at a few of the areas we know well.",
    items: [
      {
        name: "Wrenfield",
        description:
          "A walkable, tree-lined neighborhood close to downtown Fairhaven, popular with families and first-time buyers.",
        image: {
          alt: "Tree-lined residential street in Wrenfield",
          variant: "sage",
          seed: 1,
          src: "/demos/real-estate/harlow-realty/neighborhood-wrenfield.jpg",
        },
      },
      {
        name: "Copper Hollow",
        description:
          "Rolling streets and larger lots on the west side of town — a favorite for buyers wanting more space.",
        image: {
          alt: "Spacious homes on larger lots in Copper Hollow",
          variant: "wheat",
          seed: 2,
          src: "/demos/real-estate/harlow-realty/neighborhood-copper-hollow.jpg",
        },
      },
      {
        name: "Lakeside Commons",
        description:
          "Homes along and near the water, with a mix of full-time residences and weekend properties.",
        image: {
          alt: "Aerial view of homes and a marina along the water in Lakeside Commons",
          variant: "harbor",
          seed: 3,
          src: "/demos/real-estate/harlow-realty/neighborhood-lakeside-commons.jpg",
        },
      },
      {
        name: "Old Mill Quarter",
        description:
          "Converted mill buildings and older homes near the river, with a strong sense of local history.",
        image: {
          alt: "Converted red-brick mill building beside a canal walking path in Old Mill Quarter",
          variant: "mist",
          seed: 4,
          src: "/demos/real-estate/harlow-realty/neighborhood-old-mill-quarter.jpg",
        },
      },
      {
        name: "Birch Hill",
        description:
          "A quieter, established area on higher ground with mature trees and larger single-family homes.",
        image: {
          alt: "Established home framed by mature trees on Birch Hill",
          variant: "sage",
          seed: 5,
          src: "/demos/real-estate/harlow-realty/neighborhood-birch-hill.jpg",
        },
      },
      {
        name: "Harbor Row",
        description:
          "Newer construction near the marina, popular with buyers who want low-maintenance living close to the water.",
        image: {
          alt: "Waterfront walkway lined with newer condo buildings and a marina in Harbor Row",
          variant: "harbor",
          seed: 6,
          src: "/demos/real-estate/harlow-realty/neighborhood-harbor-row.jpg",
        },
      },
    ],
  },

  team: {
    eyebrow: "Meet the Team",
    heading: "A local team that picks up the phone",
    body: "Harlow Realty Group is a small team built around responsiveness and local knowledge, not volume.",
    members: [
      {
        name: "Dana Whitfield",
        role: "Lead Agent",
        bio: "Works with both buyers and sellers across Fairhaven, focused on clear communication from first showing to closing day.",
        photo: {
          alt: "Portrait of Dana Whitfield, Lead Agent",
          variant: "mist",
          seed: 1,
          src: "/demos/real-estate/harlow-realty/agent-dana-whitfield.jpg",
        },
      },
      {
        name: "Marcus Ige",
        role: "Buyer's Agent",
        bio: "Spends most of his time helping buyers navigate the search — narrowing down neighborhoods and writing competitive offers.",
        photo: {
          alt: "Portrait of Marcus Ige, Buyer's Agent",
          variant: "mist",
          seed: 2,
          src: "/demos/real-estate/harlow-realty/agent-marcus-ige.jpg",
        },
      },
      {
        name: "Priya Anand",
        role: "Listing Coordinator",
        bio: "Handles the details behind every listing — photography scheduling, paperwork, and keeping sellers in the loop.",
        photo: {
          alt: "Portrait of Priya Anand, Listing Coordinator",
          variant: "mist",
          seed: 3,
          src: "/demos/real-estate/harlow-realty/agent-priya-anand.jpg",
        },
      },
    ],
  },

  whyUs: {
    eyebrow: "Why Work With Us",
    heading: "A straightforward way to buy or sell",
    points: [
      {
        title: "Clear Communication",
        body: "You'll always know where things stand — no waiting days for a callback.",
      },
      {
        title: "Local Market Guidance",
        body: "We know these neighborhoods block by block, not just from a spreadsheet.",
      },
      {
        title: "Real Search Support",
        body: "We help you filter through listings for what actually fits, not just what's newest.",
      },
      {
        title: "Planning for Both Sides",
        body: "Buying and selling at the same time? We help you sequence it so you're not stuck in between.",
      },
    ],
  },

  requestShowing: {
    heading: "Request a Showing",
    body: "Tell us when works and we'll follow up to confirm a time.",
    contactMethodOptions: ["Email", "Phone Call", "Text Message"],
    submitLabel: "Request Showing",
    disclaimer:
      "This is a demo request form. Nothing is actually submitted or scheduled — a real Harlow Realty Group website would route this to an agent.",
    confirmationHeading: "Request received (demo)",
    confirmationBody:
      "In a live site, this would notify an agent to confirm a showing time with you. This demo doesn't actually schedule anything or notify anyone.",
  },

  contactCta: {
    eyebrow: "Get In Touch",
    heading: "Ready to start your search — or sell your home?",
    body: "Reach out and we'll follow up to figure out the right next step.",
    primaryCta: { label: "Start Your Search", href: "/examples/real-estate/properties" },
    secondaryCta: { label: "Call (555) 014-7723", href: "tel:5550147723" },
    formHeading: "Schedule a Conversation",
    contactMethodOptions: ["Email", "Phone Call", "Text Message"],
    submitLabel: "Send Message",
    disclaimer: "This is a demo contact form. Nothing is actually sent.",
    confirmationHeading: "Message received (demo)",
    confirmationBody:
      "In a live site, this would reach an agent directly. This demo doesn't send anything.",
  },

  visit: {
    addressLines: ["118 Fairhaven Commons Drive", "Fairhaven", "(Demo office — fictional)"],
    phoneDisplay: "(555) 014-7723",
    phoneHref: "tel:5550147723",
    email: "hello@harlowrealtygroup.com",
  },

  footer: {
    note: "Harlow Realty Group is a fictional concept created by SHENOVA to demonstrate what a real real-estate website could look like. Listings, pricing, and agent profiles shown are for demonstration purposes only.",
  },

  demoBadge: {
    label: "SHENOVA Demo",
    ctaLabel: "Build a site like this →",
    ctaHref: "/start",
    homeHref: "/",
  },
};
