/**
 * Single authoritative pricing configuration for SHENOVA's three
 * customer-facing packages (Starter / Business / Max).
 *
 * This is the ONE place a dollar figure is defined. Every other file
 * that needs to *display* a price — the pricing section, the /start
 * "Plan & Payment Preference" step, the review screen, confirmation
 * emails — imports from here rather than hardcoding a number, so a
 * future price change never requires hunting through components.
 *
 * This module is imported from both server code (API validation, the
 * database snapshot taken at inquiry submission) and client components
 * (display only). It contains no secrets and is safe in either
 * environment — but it is NOT a payment authority. Submitting an
 * inquiry never charges anyone; nothing here is wired to Stripe today
 * (see src/lib/stripe.ts, which is intentionally dormant from the
 * customer-facing inquiry flow — see /api/inquiries and the final
 * report for why). When Stripe billing is reactivated later, whatever
 * reads a chargeable amount must still re-derive it server-side from
 * this file (or its future equivalent) — never from anything a client
 * submitted, exactly like the existing (dormant) src/lib/stripe.ts
 * already does for its own inline figures.
 */

export type PackageId = "starter" | "business" | "max";

export interface PackagePricing {
  id: PackageId;
  name: string;
  /** One-time build price, in whole US dollars. */
  oneTime: number;
  /** Regular (non-sale) monthly price, in whole US dollars. */
  monthlyRegular: number;
  /** Present only while a promotional monthly price is active. When
   * absent, the regular monthly price is simply the current price —
   * there is no sale to display. */
  monthlySale?: number;
  /** Short, stable identifier for whichever monthly offer is active,
   * stored alongside an inquiry so it's always possible to reconstruct
   * exactly what a customer saw at submission time, even if pricing
   * changes later. */
  offerCode?: string;
}

/**
 * Exact current SHENOVA pricing (set 2026). Change dollar amounts only
 * here. See the final report for the standing "no fake urgency" rule
 * this file's shape is built to respect: there is deliberately no
 * `saleEndsAt` field — no expiration date has been established for the
 * Max monthly sale, and none should be invented in code or copy.
 */
export const PRICING_CONFIG: Record<PackageId, PackagePricing> = {
  starter: {
    id: "starter",
    name: "Starter",
    oneTime: 199,
    monthlyRegular: 20,
  },
  business: {
    id: "business",
    name: "Business",
    oneTime: 299,
    monthlyRegular: 30,
  },
  max: {
    id: "max",
    name: "Max",
    oneTime: 499,
    monthlyRegular: 80,
    monthlySale: 60,
    offerCode: "max_monthly_sale",
  },
};

export const PACKAGE_IDS: PackageId[] = ["starter", "business", "max"];

export function isPackageId(value: string): value is PackageId {
  return value === "starter" || value === "business" || value === "max";
}

/** The monthly price that should actually be shown/charged today —
 * the sale price when one is active, otherwise the regular price. */
export function currentMonthlyPrice(pkg: PackageId): number {
  const p = PRICING_CONFIG[pkg];
  return p.monthlySale ?? p.monthlyRegular;
}

/** Whole-percent discount for the active monthly sale, or null when
 * there isn't one. Computed from the two configured prices rather than
 * hardcoded, so it can never drift out of sync with them. */
export function monthlyDiscountPercent(pkg: PackageId): number | null {
  const p = PRICING_CONFIG[pkg];
  if (p.monthlySale == null) return null;
  return Math.round((1 - p.monthlySale / p.monthlyRegular) * 100);
}

export function formatUSD(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}

/**
 * A server-computed snapshot of exactly what pricing a customer saw
 * for their selected package at the moment they submitted an inquiry.
 * Stored verbatim on the inquiry record (see src/lib/db/schema.ts) so
 * "what did they see" can always be reconstructed later even if
 * PRICING_CONFIG changes — this is never trusted FROM the client, only
 * computed server-side and attached to what the client selected.
 */
export interface PriceSnapshot {
  packageId: PackageId;
  oneTime: number;
  monthlyRegular: number;
  monthlySale: number | null;
  offerCode: string | null;
}

export function buildPriceSnapshot(pkg: PackageId): PriceSnapshot {
  const p = PRICING_CONFIG[pkg];
  return {
    packageId: pkg,
    oneTime: p.oneTime,
    monthlyRegular: p.monthlyRegular,
    monthlySale: p.monthlySale ?? null,
    offerCode: p.offerCode ?? null,
  };
}
