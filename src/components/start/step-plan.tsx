"use client";

import { useId } from "react";
import type { FieldErrors, StartFormState } from "@/lib/start-form";
import { PAYMENT_PREFERENCE_OPTIONS } from "@/lib/start-form";
import {
  PACKAGE_IDS,
  PRICING_CONFIG,
  currentMonthlyPrice,
  formatUSD,
  monthlyDiscountPercent,
  type PackageId,
} from "@/lib/pricing";
import { RadioCardGroup } from "./choice-card";

interface StepPlanProps {
  state: StartFormState;
  errors: FieldErrors;
  update: <K extends keyof StartFormState>(key: K, value: StartFormState[K]) => void;
}

const PACKAGE_BLURB: Record<PackageId, string> = {
  starter: "Small businesses, simple service sites, and personal brands.",
  business: "More pages, more customization, lead-generation functionality.",
  max: "The most complete package — larger sites, e-commerce, advanced integrations.",
};

/**
 * One selectable package card showing BOTH ways to pay at once, so a
 * customer never has to guess what the monthly option would cost for
 * a package they're comparing by its one-time price (or vice versa).
 * Native radio input under the hood (grouped by `name`) — same
 * accessible-card pattern as ChoiceCard in choice-card.tsx, just with
 * richer pricing content than that shared component supports.
 */
function PackageCard({
  id,
  name,
  pkg,
  checked,
  onSelect,
}: {
  id: string;
  name: string;
  pkg: PackageId;
  checked: boolean;
  onSelect: () => void;
}) {
  const config = PRICING_CONFIG[pkg];
  const discount = monthlyDiscountPercent(pkg);
  const onSale = discount != null;

  return (
    <label
      htmlFor={id}
      className={`relative flex cursor-pointer flex-col gap-3 rounded-xl border px-4 py-4 text-sm transition-colors focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 focus-within:ring-offset-background ${
        checked
          ? "border-primary bg-primary/10"
          : "border-border bg-surface hover:border-border-strong hover:bg-surface-hover"
      }`}
    >
      <input
        type="radio"
        id={id}
        name={name}
        value={pkg}
        checked={checked}
        onChange={onSelect}
        className="sr-only"
      />

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
              checked ? "border-primary bg-primary" : "border-border-strong bg-transparent"
            }`}
          >
            {checked && <span className="h-2 w-2 rounded-full bg-white" />}
          </span>
          <div>
            <span className="block font-semibold text-ink">{config.name}</span>
            <span className="mt-0.5 block text-xs text-ink-muted">
              {PACKAGE_BLURB[pkg]}
            </span>
          </div>
        </div>
        {onSale && (
          <span className="shrink-0 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
            {discount}% off monthly
          </span>
        )}
      </div>

      <div className="ml-8 grid grid-cols-2 gap-3 border-t border-border/70 pt-3">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wide text-ink-muted">
            One-time
          </p>
          <p className="mt-0.5 text-lg font-bold text-ink">{formatUSD(config.oneTime)}</p>
        </div>
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wide text-ink-muted">
            Monthly
          </p>
          {onSale ? (
            <p className="mt-0.5 flex items-baseline gap-1.5">
              <span className="text-lg font-bold text-ink">
                {formatUSD(currentMonthlyPrice(pkg))}
                <span className="text-xs font-medium text-ink-muted">/mo</span>
              </span>
              <span className="text-xs text-ink-muted line-through">
                {formatUSD(config.monthlyRegular)}/mo
              </span>
            </p>
          ) : (
            <p className="mt-0.5 text-lg font-bold text-ink">
              {formatUSD(config.monthlyRegular)}
              <span className="text-xs font-medium text-ink-muted">/mo</span>
            </p>
          )}
        </div>
      </div>
    </label>
  );
}

function UnsureCard({
  id,
  name,
  checked,
  onSelect,
}: {
  id: string;
  name: string;
  checked: boolean;
  onSelect: () => void;
}) {
  return (
    <label
      htmlFor={id}
      className={`flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3.5 text-sm transition-colors focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 focus-within:ring-offset-background ${
        checked
          ? "border-primary bg-primary/10"
          : "border-border bg-surface hover:border-border-strong hover:bg-surface-hover"
      }`}
    >
      <input
        type="radio"
        id={id}
        name={name}
        value="unsure"
        checked={checked}
        onChange={onSelect}
        className="sr-only"
      />
      <span
        aria-hidden="true"
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
          checked ? "border-primary bg-primary" : "border-border-strong bg-transparent"
        }`}
      >
        {checked && <span className="h-2 w-2 rounded-full bg-white" />}
      </span>
      <span className="flex-1">
        <span className="block font-semibold text-ink">I&apos;m not sure — help me choose</span>
        <span className="mt-0.5 block text-xs text-ink-muted">
          We&apos;ll help you find the right fit when we talk. Nothing is charged either way.
        </span>
      </span>
    </label>
  );
}

/**
 * Step 4 — Plan & Payment Preference. This is where package interest
 * AND payment preference are actually chosen (moved out of "Your
 * Website" so this step reads as one coherent decision: which plan,
 * paid how). Both are interest signals only — see the module comment
 * on PaymentPreference in start-form.ts. Selecting "Monthly" here
 * does not create a subscription; nothing on this page can charge
 * anyone.
 */
export function StepPlan({ state, errors, update }: StepPlanProps) {
  const packageGroupId = useId();
  const packageGroupName = `plan-package-${packageGroupId}`;

  return (
    <div className="space-y-8">
      <fieldset>
        <legend className="mb-1 text-sm font-medium text-ink">
          Which package are you interested in?
          <span className="ml-1 text-accent" aria-hidden="true">*</span>
        </legend>
        <p className="mb-3 text-xs text-ink-muted">
          This is just your interest — nothing is charged today.
        </p>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {PACKAGE_IDS.map((pkg) => (
            <PackageCard
              key={pkg}
              id={`${packageGroupName}-${pkg}`}
              name={packageGroupName}
              pkg={pkg}
              checked={state.packageInterest === pkg}
              onSelect={() => update("packageInterest", pkg)}
            />
          ))}
          <UnsureCard
            id={`${packageGroupName}-unsure`}
            name={packageGroupName}
            checked={state.packageInterest === "unsure"}
            onSelect={() => update("packageInterest", "unsure")}
          />
        </div>
        {errors.packageInterest && (
          <p className="mt-1.5 text-xs font-medium text-red-400" role="alert">
            {errors.packageInterest}
          </p>
        )}
      </fieldset>

      <RadioCardGroup
        legend="How would you prefer to pay?"
        required
        options={PAYMENT_PREFERENCE_OPTIONS}
        value={state.paymentPreference}
        onChange={(v) => update("paymentPreference", v as StartFormState["paymentPreference"])}
        error={errors.paymentPreference}
        columns={1}
      />

      <p className="rounded-xl border border-border bg-surface px-4 py-3 text-xs leading-relaxed text-ink-muted">
        This tells us your preference so we can prepare the right options —
        it doesn&apos;t commit you to anything. We&apos;ll confirm final scope,
        pricing, and payment together before any payment is arranged.
      </p>
    </div>
  );
}
