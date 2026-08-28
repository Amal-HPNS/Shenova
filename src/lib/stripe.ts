/**
 * Server-only Stripe configuration. Never imported from a Client
 * Component — the secret key must never reach the browser bundle.
 *
 * STATUS: DORMANT from the customer-facing site. SHENOVA now runs an
 * inquiry-first sales process (see /api/inquiries and the final
 * architecture report) — submitting /start never reaches this file.
 * This module, /api/checkout, and /api/stripe/webhook are preserved
 * working infrastructure for a future "approved project" payment
 * stage, intentionally not deleted just because they're temporarily
 * unused. Nothing on the public site currently calls
 * getStripeClient()/buildLineItem(), so no live charge can be created
 * through normal use of the site today.
 *
 * Pricing authority: the server is the ONLY place a chargeable amount
 * is decided. These figures are kept in sync with SHENOVA's published
 * one-time prices in src/lib/pricing.ts (the single source of truth
 * for all display pricing) — a client request is never trusted to say
 * how much itself should cost. Max has no entry here: nothing pays
 * through Stripe yet, and when this stage is reactivated, Max's
 * pricing (including its monthly sale) should be read from
 * src/lib/pricing.ts rather than duplicated into a new entry here.
 *
 * Price IDs are optional: if STRIPE_PRICE_STARTER / STRIPE_PRICE_BUSINESS
 * are set, Checkout uses those pre-created Stripe Dashboard Price
 * objects instead of computing price_data inline. Neither is required
 * to get a fully working checkout — inline price_data means the whole
 * payment flow works the moment STRIPE_SECRET_KEY is supplied, with
 * no Stripe Dashboard setup required. Price IDs are a purely optional
 * upgrade path (e.g. for Stripe-side reporting by product) that needs
 * zero code changes to adopt later.
 */
import Stripe from "stripe";
import type { PackageInterest } from "@/lib/start-form";
import { PRICING_CONFIG } from "@/lib/pricing";

export type PayablePackage = Extract<PackageInterest, "starter" | "business">;

/** Not used by the current inquiry-first customer flow — see this
 * file's header. Preserved for the future payment stage, where a
 * package only becomes "payable" once SHENOVA and the customer have
 * agreed to move forward outside this form. */
export function isPayablePackage(
  pkg: PackageInterest | ""
): pkg is PayablePackage {
  return pkg === "starter" || pkg === "business";
}

interface PackagePrice {
  /** Amount in cents — Stripe's native unit, avoids float rounding. */
  amountCents: number;
  label: string;
  /** Optional pre-created Stripe Price ID env var override. */
  priceIdEnvVar: string;
}

export const PACKAGE_PRICES: Record<PayablePackage, PackagePrice> = {
  starter: {
    amountCents: PRICING_CONFIG.starter.oneTime * 100,
    label: "Starter",
    priceIdEnvVar: "STRIPE_PRICE_STARTER",
  },
  business: {
    amountCents: PRICING_CONFIG.business.oneTime * 100,
    label: "Business",
    priceIdEnvVar: "STRIPE_PRICE_BUSINESS",
  },
};

let cachedClient: Stripe | null = null;

/** Throws with a clear message if STRIPE_SECRET_KEY isn't configured
 * yet, rather than letting a confusing SDK error surface — callers
 * should catch this and return a generic 502 to the client, same
 * pattern as the existing Resend email helper. */
export function getStripeClient(): Stripe {
  if (cachedClient) return cachedClient;
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error("STRIPE_SECRET_KEY is not configured.");
  }
  cachedClient = new Stripe(key);
  return cachedClient;
}

/** Builds the Checkout Session line item for a payable package — either
 * a pre-created Price ID (if configured) or inline price_data computed
 * from the server-side figures above. Either way, the amount charged
 * is decided entirely here, never from anything the client sent. */
export function buildLineItem(
  pkg: PayablePackage
): Stripe.Checkout.SessionCreateParams.LineItem {
  const config = PACKAGE_PRICES[pkg];
  const priceId = process.env[config.priceIdEnvVar];

  if (priceId) {
    return { price: priceId, quantity: 1 };
  }

  return {
    quantity: 1,
    price_data: {
      currency: "usd",
      unit_amount: config.amountCents,
      product_data: {
        name: `SHENOVA Website — ${config.label} Package`,
        description:
          config.label === "Starter"
            ? "One-time payment. Up to 3 pages."
            : "One-time payment. Up to 7 pages.",
      },
    },
  };
}

/** Returns the site's own base URL for building Stripe success/cancel
 * redirect URLs. Prefers an explicit env var (needed in production,
 * since Stripe needs a real absolute URL); falls back to localhost
 * for local development so this doesn't hard-fail with no env setup
 * at all. */
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) return configured.replace(/\/+$/, "");
  return "http://localhost:3000";
}
