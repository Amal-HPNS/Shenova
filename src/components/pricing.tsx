import Link from "next/link";
import {
  PRICING_CONFIG,
  currentMonthlyPrice,
  formatUSD,
  monthlyDiscountPercent,
  type PackageId,
} from "@/lib/pricing";

interface Tier {
  id: PackageId;
  /** One short line — not a feature list. See the homepage-
   * simplification report for why the old 7-10-item bullet lists were
   * removed: a visitor comparing packages needs "which one is for me,"
   * not a spec sheet. */
  blurb: string;
  badge?: string;
}

const tiers: Tier[] = [
  { id: "starter", blurb: "Basic business website" },
  { id: "business", blurb: "Best for most businesses", badge: "Most Popular" },
  { id: "max", blurb: "For larger/custom websites" },
];

const cardStyles: Record<PackageId, string> = {
  starter: "border border-border bg-surface",
  business: "border-2 border-primary bg-surface lg:-translate-y-2",
  max: "border border-border bg-background",
};

/**
 * One CTA per card, not two competing "$X one-time" / "$Y/mo" buttons
 * like the previous version — see the report. The one-time and
 * monthly prices are still both shown (that's the point: the visitor
 * needs to see both to understand they're alternatives), but only the
 * one-time figure is a clickable price row now; the single "Start
 * Project" button below still preselects the package on /start exactly
 * as before. Payment preference is no longer forced by which button
 * was clicked — it's asked as its own question on /start (already a
 * required field there, "Not Sure" included), which keeps this card to
 * one obvious action instead of two.
 */
function PricingCard({ tier }: { tier: Tier }) {
  const config = PRICING_CONFIG[tier.id];
  const discount = monthlyDiscountPercent(tier.id);
  const onSale = discount != null;

  return (
    <div
      className={`relative flex h-full flex-col rounded-2xl p-7 sm:p-8 ${cardStyles[tier.id]}`}
    >
      {tier.badge && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-3.5 py-1 text-xs font-semibold text-white shadow-[0_8px_20px_-6px_rgba(49,87,246,0.6)]">
          {tier.badge}
        </span>
      )}
      {onSale && (
        <span className="absolute -top-3 right-6 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-[0_8px_20px_-6px_rgba(255,138,61,0.55)]">
          {discount}% OFF
        </span>
      )}

      <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
        {config.name}
      </p>

      <div className="mt-4 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
        <span className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
          {formatUSD(config.oneTime)}
        </span>
        <span className="text-sm text-ink-muted">one-time</span>
      </div>

      <p className="mt-1.5 text-sm text-ink-muted">
        or{" "}
        {onSale ? (
          <>
            <span className="line-through">{formatUSD(config.monthlyRegular)}/mo</span>{" "}
            <span className="font-semibold text-ink">{formatUSD(currentMonthlyPrice(tier.id))}/mo</span>
          </>
        ) : (
          <span className="font-semibold text-ink">{formatUSD(currentMonthlyPrice(tier.id))}/mo</span>
        )}
      </p>

      <p className="mt-4 text-pretty text-sm font-medium text-ink">
        {tier.blurb}
      </p>

      <Link
        href={`/start?package=${tier.id}`}
        className="mt-6 flex w-full items-center justify-center rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
      >
        Start Project
      </Link>
    </div>
  );
}

export function Pricing() {
  return (
    <section
      id="pricing"
      className="relative border-t border-border py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Launch pricing
          </div>

          <h2 className="mt-6 text-balance text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl">
            Simple, transparent pricing.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-ink-muted">
            Choose how you pay: one-time or monthly. Pick one — not both.
            No payment required to submit your project.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 sm:mt-14 lg:grid-cols-3 lg:items-start lg:gap-6">
          {tiers.map((tier) => (
            <PricingCard key={tier.id} tier={tier} />
          ))}
        </div>

        {/* One shared explanation for every card, instead of repeating a
         * paragraph about monthly plans inside each one — see the
         * report. Website Care gets a small, plainly-separate mention
         * here rather than its own full homepage section. */}
        <div
          id="care"
          className="mx-auto mt-12 max-w-2xl scroll-mt-24 text-center sm:mt-14"
        >
          <p className="text-pretty text-sm leading-relaxed text-ink-muted">
            Monthly plans keep your website active while you&apos;re
            subscribed.
          </p>
          <p className="mt-3 text-pretty text-sm leading-relaxed text-ink-muted">
            <span className="font-semibold text-ink">
              Website Care — $15/month.
            </span>{" "}
            Optional ongoing help with small website updates, separate from
            the plans above.
          </p>
        </div>
      </div>
    </section>
  );
}
