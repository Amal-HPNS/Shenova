"use client";

import type { FieldErrors, StartFormState } from "@/lib/start-form";
import {
  ASSET_OPTIONS,
  BRANDING_STATUS_OPTIONS,
  CARE_INTEREST_OPTIONS,
  CONTACT_METHOD_OPTIONS,
  FEATURE_OPTIONS,
  LAUNCH_TIMEFRAME_OPTIONS,
  PACKAGE_OPTIONS,
  WEBSITE_NEED_OPTIONS,
  isPayablePackage,
  labelFor,
} from "@/lib/start-form";
import Link from "next/link";

interface StepReviewProps {
  state: StartFormState;
  errors: FieldErrors;
  update: <K extends keyof StartFormState>(key: K, value: StartFormState[K]) => void;
  goToStep: (step: number) => void;
}

function listLabels(values: string[], options: { value: string; label: string }[]): string {
  if (values.length === 0) return "—";
  return values.map((v) => labelFor(options, v) ?? v).join(", ");
}

function Section({
  title,
  step,
  goToStep,
  children,
}: {
  title: string;
  step: number;
  goToStep: (step: number) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">{title}</p>
        <button
          type="button"
          onClick={() => goToStep(step)}
          className="rounded-md text-xs font-semibold text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          Edit
        </button>
      </div>
      <dl className="mt-4 space-y-3 text-sm">{children}</dl>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
      <dt className="text-ink-muted">{label}</dt>
      <dd className="font-medium text-ink sm:text-right sm:max-w-[60%]">{value}</dd>
    </div>
  );
}

/**
 * Step 4 — the one dedicated read-only review the brief asked for
 * ("review screen before payment"). Replaces the inline summary that
 * used to live at the bottom of Project Details — a customer should
 * see everything they entered, including that step's own fields,
 * before committing. Each section links back to the step that owns
 * it rather than requiring Back-Back-Back navigation.
 */
export function StepReview({ state, errors, update, goToStep }: StepReviewProps) {
  const packageLabel = labelFor(PACKAGE_OPTIONS, state.packageInterest) ?? "—";
  const payable = isPayablePackage(state.packageInterest);

  return (
    <div className="space-y-6">
      <Section title="Your Business" step={1} goToStep={goToStep}>
        <Row label="Name" value={state.fullName || "—"} />
        <Row label="Email" value={state.email || "—"} />
        <Row label="Phone" value={state.phone || "—"} />
        <Row
          label="Preferred contact"
          value={labelFor(CONTACT_METHOD_OPTIONS, state.preferredContact) ?? "—"}
        />
        <Row label="Business name" value={state.businessName || "—"} />
        <Row label="Business type" value={state.businessType || "—"} />
        <Row label="Service area" value={state.serviceArea || "—"} />
      </Section>

      <Section title="Your Website" step={2} goToStep={goToStep}>
        <Row
          label="What you need"
          value={labelFor(WEBSITE_NEED_OPTIONS, state.websiteNeed) ?? "—"}
        />
        {state.websiteNeed === "redesign" && (
          <Row label="Current website" value={state.currentWebsiteUrl || "—"} />
        )}
        <Row label="Package" value={packageLabel} />
        <Row label="Functionality" value={listLabels(state.features, FEATURE_OPTIONS)} />
        {state.features.includes("other") && (
          <Row label="Other functionality" value={state.otherFeatureDetail || "—"} />
        )}
      </Section>

      <Section title="Project Details" step={3} goToStep={goToStep}>
        <Row label="Description" value={state.projectDescription || "—"} />
        <Row label="Assets you have" value={listLabels(state.assets, ASSET_OPTIONS)} />
        <Row
          label="Branding status"
          value={state.brandingStatus ? labelFor(BRANDING_STATUS_OPTIONS, state.brandingStatus) ?? "—" : "—"}
        />
        <Row label="Style / inspiration" value={state.designNotes || "—"} />
        <Row
          label="Launch timeframe"
          value={state.launchTimeframe ? labelFor(LAUNCH_TIMEFRAME_OPTIONS, state.launchTimeframe) ?? "—" : "—"}
        />
        <Row
          label="Website Care"
          value={state.careInterest ? labelFor(CARE_INTEREST_OPTIONS, state.careInterest) ?? "—" : "—"}
        />
      </Section>

      <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
        <p className="text-sm text-ink-muted">
          {payable ? (
            <>
              You&apos;re about to be redirected to Stripe&apos;s secure checkout to
              pay for the <span className="font-semibold text-ink">{packageLabel}</span> package. Your
              project details above have already been recorded — nothing more
              to fill out after payment.
            </>
          ) : (
            <>
              No payment is collected for the{" "}
              <span className="font-semibold text-ink">{packageLabel}</span> option.
              We&apos;ll follow up using your preferred contact method.
            </>
          )}
        </p>

        <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-background px-4 py-3.5 text-sm transition-colors hover:border-border-strong">
          <input
            type="checkbox"
            checked={state.agreedToTerms}
            onChange={(e) => update("agreedToTerms", e.target.checked)}
            aria-invalid={!!errors.agreedToTerms}
            aria-required
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-border-strong text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
          <span className="text-ink-muted">
            I confirm the information above is accurate and agree to
            SHENOVA&apos;s{" "}
            <Link href="/terms" target="_blank" className="text-primary hover:underline">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy" target="_blank" className="text-primary hover:underline">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.agreedToTerms && (
          <p className="mt-1.5 text-xs font-medium text-red-400" role="alert">
            {errors.agreedToTerms}
          </p>
        )}
      </div>
    </div>
  );
}
