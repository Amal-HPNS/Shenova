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
  bestFor: string;
  features: string[];
  emphasis: "neutral" | "popular" | "premium";
}

const tiers: Tier[] = [
  {
    id: "starter",
    bestFor:
      "Small businesses, simple service sites, landing pages, and personal brands.",
    features: [
      "Up to 3 pages",
      "Mobile optimized",
      "Contact form",
      "Basic custom design",
      "Basic SEO setup",
      "1 revision",
      "Delivery in as little as 24 hours for eligible projects",
    ],
    emphasis: "neutral",
  },
  {
    id: "business",
    bestFor:
      "Established businesses that need more pages, more customization, and lead-generation functionality.",
    features: [
      "Up to 7 pages",
      "Mobile optimized",
      "Contact form",
      "Full custom design",
      "SEO setup",
      "Booking/forms",
      "2 revisions",
      "Delivery in as little as 24 hours for eligible projects",
    ],
    emphasis: "popular",
  },
  {
    id: "max",
    bestFor:
      "E-commerce, advanced integrations, larger sites, or projects outside the standard packages.",
    features: [
      "Larger page counts",
      "Mobile optimized",
      "Contact forms",
      "Full custom design",
      "SEO setup",
      "Booking/forms",
      "Payments/e-commerce",
      "Advanced integrations",
      "3 revisions",
      "Delivery timeline based on project complexity",
    ],
    emphasis: "premium",
  },
];

const cardStyles = {
  neutral: "border border-border bg-surface",
  popular: "border-2 border-primary bg-surface lg:-translate-y-2",
  premium: "border border-border bg-background",
};

/**
 * Two payment-preference CTAs per card (one-time / monthly) instead
 * of one generic "Get Started" button — clicking EITHER one only ever
 * preselects a package + payment preference on /start (see
 * project-request-form.tsx's applyInitialSelections). Neither button
 * charges anyone or opens Stripe Checkout; the label makes that
 * explicit rather than implying a purchase. Max's monthly button
 * carries the sale treatment (regular price struck through, sale
 * price prominent) — see PricingCard below.
 */
function PaymentPreferenceLinks({ pkg }: { pkg: PackageId }) {
  const config = PRICING_CONFIG[pkg];
  const discount = monthlyDiscountPercent(pkg);
  const onSale = discount != null;

  return (
    <div className="mt-8 space-y-2.5">
      <Link
        href={`/start?package=${pkg}&paymentPreference=one_time`}
        className="flex w-full items-center justify-between rounded-xl border border-border-strong bg-background px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
      >
        <span>{formatUSD(config.oneTime)} one-time</span>
        <span aria-hidden="true">→</span>
      </Link>

      <div className="flex items-center gap-2 py-0.5" aria-hidden="true">
        <span className="h-px flex-1 bg-border" />
        <span className="text-[10px] font-semibold uppercase tracking-wide text-ink-muted">
          or
        </span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <Link
        href={`/start?package=${pkg}&paymentPreference=monthly`}
        className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
          onSale
            ? "border-2 border-accent bg-accent/10 text-ink hover:bg-accent/15"
            : "border border-border-strong bg-background text-ink hover:border-primary hover:text-primary"
        }`}
      >
        <span className="flex items-center gap-2">
          {onSale ? (
            <>
              <span className="text-ink-muted line-through">
                {formatUSD(config.monthlyRegular)}/mo
              </span>
              <span className="font-extrabold text-ink">
                {formatUSD(currentMonthlyPrice(pkg))}/mo
              </span>
            </>
          ) : (
            <span>{formatUSD(currentMonthlyPrice(pkg))}/mo</span>
          )}
        </span>
        <span aria-hidden="true">→</span>
      </Link>

      <p className="pt-0.5 text-center text-[11px] text-ink-muted">
        Starts your project inquiry — no payment today.
      </p>
    </div>
  );
}

function PricingCard({ tier }: { tier: Tier }) {
  const config = PRICING_CONFIG[tier.id];
  const discount = monthlyDiscountPercent(tier.id);
  const onSale = discount != null;

  return (
    <div
      className={`relative flex h-full flex-col rounded-2xl p-8 ${cardStyles[tier.emphasis]}`}
    >
      {tier.emphasis === "popular" && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3.5 py-1 text-xs font-semibold text-white shadow-[0_8px_20px_-6px_rgba(49,87,246,0.6)]">
          Most Popular
        </span>
      )}
      {onSale && (
        <span className="absolute -top-3 right-6 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-[0_8px_20px_-6px_rgba(255,138,61,0.55)]">
          {discount}% off monthly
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

      <p className="mt-5 text-pretty text-sm leading-relaxed text-ink-muted">
        {tier.bestFor}
      </p>

      <ul className="mt-6 flex-1 space-y-3">
        {tier.features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-2.5 text-sm text-ink"
          >
            <CheckIcon />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <PaymentPreferenceLinks pkg={tier.id} />
    </div>
  );
}

export function Pricing() {
  return (
    <section
      id="pricing"
      className="relative border-t border-border py-20 sm:py-28"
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

          <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-ink-muted">
            Choose how you pay — one-time or monthly. Pick what fits, then
            tell us about your project. No payment required to get started.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-6 sm:mt-20 lg:grid-cols-3 lg:items-start lg:gap-6">
          {tiers.map((tier) => (
            <PricingCard key={tier.id} tier={tier} />
          ))}
        </div>

        <p className="mx-auto mt-12 max-w-lg text-center text-sm text-ink-muted sm:mt-14">
          Not sure which package fits?{" "}
          <Link href="/start" className="font-medium text-primary hover:underline">
            Tell us about your business
          </Link>{" "}
          and we&apos;ll help you choose — no payment required.
        </p>
        <p className="mx-auto mt-3 max-w-lg text-center text-sm text-ink-muted">
          Need ongoing changes after launch?{" "}
          <span className="font-medium text-ink">Website Care</span> is
          available separately.
        </p>
      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 shrink-0 text-primary"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
