import type { PackageId } from "@/lib/pricing";

/**
 * All static copy for the pricing section lives here, separate from
 * the components that render it — this is the file to read (or edit)
 * to see exactly what SHENOVA claims to include at each tier. Nothing
 * here should contradict /terms or /privacy; see the pricing-redesign
 * report for the review pass done against both before this was
 * written. This file does NOT define dollar amounts — those still
 * come only from src/lib/pricing.ts.
 */

// ---------------------------------------------------------------------
// Simple cards — short description + page allowance + a handful of
// package-specific benefits. Business and Max use "Everything in
// <tier>, plus" so the card stays short (6-9 lines) while still being
// honest that each tier is additive, not a different product.
// ---------------------------------------------------------------------

export interface CardTier {
  id: PackageId;
  description: string;
  pages: string;
  /** Set only for Business/Max — rendered as "Everything in <inherits>, plus:" */
  inherits?: string;
  /** Benefit lines shown as checkmarks. Starter lists a complete
   * picture; Business/Max list only what's new at that tier. */
  benefits: string[];
  badge?: string;
}

export const CARD_TIERS: CardTier[] = [
  {
    id: "starter",
    description:
      "A complete, professional website for a business that needs a strong online presence.",
    pages: "Up to 3 pages",
    benefits: [
      "Custom website design built around your business",
      "Looks great on phones, tablets & computers",
      "Contact form + click-to-call",
      "Secure HTTPS, Google/search-ready",
      "Social media & WhatsApp links",
      "12 months hosting + ownership included*",
    ],
  },
  {
    id: "business",
    description:
      "The best choice for most growing businesses — accept payments, take bookings, and do more.",
    pages: "Up to 7 pages",
    inherits: "Starter",
    badge: "Most Popular",
    benefits: [
      "Online payment setup (Stripe, PayPal, Square & more)",
      "Booking / appointment setup",
      "Advanced contact & quote forms",
      "Analytics setup",
      "Expanded photo galleries & content",
    ],
  },
  {
    id: "max",
    description:
      "For businesses that need the complete, advanced setup — e-commerce, integrations, and custom functionality.",
    pages: "Unlimited pages*",
    inherits: "Business",
    benefits: [
      "Full e-commerce / online store setup",
      "Advanced payment integrations",
      "Advanced third-party integrations",
      "Custom functionality for your business",
      "Larger, more complex site structures",
    ],
  },
];

// ---------------------------------------------------------------------
// Detailed comparison table — grouped rows shown for all three tiers.
// `starter`/`business`/`max` are either `true` (included), `false`
// (not included) or a short string label shown in place of a check.
// ---------------------------------------------------------------------

type Cell = boolean | string;

export interface ComparisonRow {
  label: string;
  starter: Cell;
  business: Cell;
  max: Cell;
  /** Footnote marker shown after the label, keyed into COMPARISON_FOOTNOTES. */
  note?: string;
}

export interface ComparisonGroup {
  title: string;
  rows: ComparisonRow[];
}

export const COMPARISON_GROUPS: ComparisonGroup[] = [
  {
    title: "Pricing & Pages",
    rows: [
      { label: "One-Time Price", starter: "$199", business: "$299", max: "$499" },
      {
        label: "Monthly Website Plan",
        starter: "$20/mo",
        business: "$30/mo",
        max: "$60/mo (25% off $80/mo)",
      },
      { label: "Pages", starter: "Up to 3", business: "Up to 7", max: "Unlimited", note: "pages" },
    ],
  },
  {
    title: "Design",
    rows: [
      { label: "Custom Website Design", starter: true, business: true, max: true },
      { label: "FREE Custom Logo Design", starter: true, business: true, max: true },
      { label: "Mobile, Tablet & Desktop Ready", starter: true, business: true, max: true },
      { label: "Secure HTTPS Website", starter: true, business: true, max: true },
    ],
  },
  {
    title: "Get Found & Get Contacted",
    rows: [
      { label: "Contact / Lead Forms", starter: true, business: "Advanced", max: "Advanced" },
      { label: "Click-to-Call", starter: true, business: true, max: true },
      { label: "Social Media Links", starter: true, business: true, max: true },
      { label: "WhatsApp / Contact Links", starter: true, business: true, max: true },
      { label: "Basic SEO / Search-Ready Structure", starter: true, business: true, max: true },
      { label: "Google Maps / Location Integration", starter: true, business: true, max: true, note: "maps" },
      { label: "Photo / Gallery Capability", starter: true, business: true, max: true },
    ],
  },
  {
    title: "Grow Your Business",
    rows: [
      { label: "Online Payment Setup", starter: false, business: true, max: true, note: "payment" },
      { label: "Booking / Appointment Setup", starter: false, business: true, max: true },
      { label: "Analytics Setup", starter: false, business: true, max: true },
      { label: "Advanced Third-Party Integrations", starter: false, business: true, max: true },
      { label: "E-Commerce / Online Store", starter: false, business: false, max: true },
      { label: "Advanced Custom Functionality", starter: false, business: false, max: true },
    ],
  },
  {
    title: "Ownership & Support",
    rows: [
      { label: "Domain Connection & Setup", starter: true, business: true, max: true, note: "domain" },
      { label: "Unlimited Initial Revisions", starter: true, business: true, max: true, note: "revisions" },
      { label: "12 Months Hosting Included", starter: true, business: true, max: true, note: "hosting" },
      { label: "Website Ownership", starter: true, business: true, max: true, note: "hosting" },
      { label: "Direct SHENOVA Support (Call/Text/WhatsApp)", starter: true, business: true, max: true },
    ],
  },
];

export const COMPARISON_FOOTNOTES: Record<string, string> = {
  pages:
    "Unlimited pages on Max applies to your agreed project and is subject to reasonable use.",
  payment:
    "SHENOVA sets up payment integration on your website. Transaction, processor, and merchant-account fees from providers like Stripe, PayPal, or Square are separate and are not paid by SHENOVA.",
  maps: "Shown where it fits the business — e.g. a physical location or service area.",
  domain: "You own and pay for your domain name; SHENOVA helps connect and configure it.",
  revisions:
    "Unlimited revisions apply to your originally agreed initial project, until you approve it, subject to reasonable use.",
  hosting:
    "Applies to one-time purchases: 12 months of SHENOVA hosting is included, and you own the completed website after full payment. Continued SHENOVA hosting afterward is $50/year, or you may move your site elsewhere.",
};

// ---------------------------------------------------------------------
// Trust / transparency section
// ---------------------------------------------------------------------

export interface TrustPoint {
  title: string;
  body: string;
}

export const TRUST_POINTS: TrustPoint[] = [
  {
    title: "FREE Custom Logo",
    body: "Included with every website package — not an upsell.",
  },
  {
    title: "Unlimited Revisions",
    body: "We keep revising your initial project until you approve it, subject to reasonable use.",
  },
  {
    title: "One-Time Means Ownership",
    body: "After full payment and completion, you own your completed website, subject to any third-party licenses it uses.",
  },
  {
    title: "12 Months Hosting Included",
    body: "Included with every one-time purchase, from launch day.",
  },
  {
    title: "Real Support",
    body: "Call, text, or WhatsApp SHENOVA directly — a real person, not a ticket queue.",
  },
  {
    title: "No Hidden SHENOVA Fees",
    body: "If something you want needs a paid outside service, we'll tell you before adding that cost.",
  },
];

// ---------------------------------------------------------------------
// Payment model explanation ("Choose how you want to pay")
// ---------------------------------------------------------------------

export const ONE_TIME_POINTS: string[] = [
  "Pay once",
  "Own the completed website after full payment",
  "12 months of SHENOVA hosting included",
  "Continued SHENOVA hosting afterward is $50/year",
  "Or move your owned site to another host, anytime",
];

export const MONTHLY_POINTS: string[] = [
  "Lower upfront cost",
  "Hosting included while you're subscribed",
  "Your website stays active while the plan is active",
  "A subscription for continued use — not a path to ownership",
  "A separate buyout quote is available anytime",
  "Cancel anytime — your site stays live through the period you've already paid for",
];
