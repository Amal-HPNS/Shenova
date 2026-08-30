import Link from "next/link";
import type { ReactNode } from "react";
import {
  PRICING_CONFIG,
  currentMonthlyPrice,
  formatUSD,
  monthlyDiscountPercent,
  type PackageId,
} from "@/lib/pricing";
import { CARD_TIERS, type CardTier } from "./data";
import { CheckIcon } from "./icons";

const cardStyles: Record<PackageId, string> = {
  starter: "border border-border bg-surface",
  business:
    "border-2 border-primary bg-surface shadow-[0_20px_60px_-24px_rgba(49,87,246,0.45)] lg:-translate-y-3",
  max: "border border-border bg-background",
};

/**
 * Every benefit line renders the same way, but the "page allowance"
 * line and the free-logo line get a filled/blue check circle instead
 * of a plain outline check — the two things asked to carry visible
 * emphasis (the page-count differentiator, and the free-logo
 * competitive hook) without adding more badges/pills to an already
 * busy card header.
 */
function BenefitLine({ children, emphasize = false }: { children: ReactNode; emphasize?: boolean }) {
  return (
    <li className="flex items-start gap-2.5">
      <span
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
          emphasize ? "bg-primary text-white" : "bg-primary/10 text-primary"
        }`}
      >
        <CheckIcon className="h-3 w-3" />
      </span>
      <span className={`text-sm leading-snug ${emphasize ? "font-semibold text-ink" : "text-ink-muted"}`}>
        {children}
      </span>
    </li>
  );
}

function PricingCard({ tier }: { tier: CardTier }) {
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

      <p className="mt-3 text-pretty text-sm leading-relaxed text-ink-muted">
        {tier.description}
      </p>

      <div className="mt-5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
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
        )}{" "}
        monthly website plan
      </p>

      <ul className="mt-6 space-y-3 border-t border-border pt-6">
        <BenefitLine emphasize>{tier.pages}</BenefitLine>
        {!tier.inherits && <BenefitLine emphasize>FREE custom logo design</BenefitLine>}
        {tier.inherits && (
          <li className="pt-1 text-xs font-semibold uppercase tracking-wide text-ink-muted">
            Everything in {tier.inherits}, plus:
          </li>
        )}
        {tier.benefits.map((benefit) => (
          <BenefitLine key={benefit}>{benefit}</BenefitLine>
        ))}
      </ul>

      <Link
        href={`/start?package=${tier.id}`}
        className="mt-7 flex w-full items-center justify-center rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
      >
        Start Project
      </Link>
    </div>
  );
}

export function PricingCards() {
  return (
    <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 sm:mt-14 lg:grid-cols-3 lg:items-start lg:gap-6">
      {CARD_TIERS.map((tier) => (
        <PricingCard key={tier.id} tier={tier} />
      ))}
    </div>
  );
}
