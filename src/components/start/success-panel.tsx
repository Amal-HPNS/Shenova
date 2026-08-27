import { Button } from "../ui/button";

interface SuccessPanelProps {
  /** Server-generated reference ID from the /api/project-request
   * response — never a raw database ID. */
  referenceId: string;
  packageLabel: string;
  /** True for "Custom" (scoped quote to follow); false for "unsure"
   * (SHENOVA helps them choose a package first). Mirrors the copy
   * used in the matching confirmation email. */
  isScopedQuote: boolean;
}

/**
 * Only ever rendered after the /api/project-request submission
 * actually succeeds — see project-request-form.tsx. Never shown just
 * because the customer reached the last step. This is the
 * confirmation surface for the NO-PAYMENT path only (Custom /
 * "not sure" packages) — Starter/Business customers land on
 * /start/success instead, after Stripe redirects them back.
 */
export function SuccessPanel({ referenceId, packageLabel, isScopedQuote }: SuccessPanelProps) {
  return (
    <div className="text-center">
      <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-ink-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        Request received
      </div>

      <div
        className="mx-auto mt-6 flex h-14 w-14 items-center justify-center rounded-full border-2 border-primary bg-primary/10"
        aria-hidden="true"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--primary)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>

      <h2 className="mt-6 text-balance text-2xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-3xl">
        We&apos;ve got your project details.
      </h2>

      <p className="mx-auto mt-4 max-w-md text-pretty leading-relaxed text-ink-muted">
        No payment has been collected.{" "}
        {isScopedQuote
          ? "We'll review what you shared and follow up within 1–2 business days with a scoped quote for your project."
          : "We'll review what you shared and follow up within 1–2 business days to help you find the right package."}
      </p>

      <dl className="mx-auto mt-6 inline-flex flex-col gap-1 rounded-xl border border-border bg-surface px-5 py-3 text-left text-sm">
        <div className="flex items-center justify-between gap-6">
          <dt className="text-ink-muted">Interested in</dt>
          <dd className="font-semibold text-ink">{packageLabel}</dd>
        </div>
        <div className="flex items-center justify-between gap-6">
          <dt className="text-ink-muted">Reference</dt>
          <dd className="font-mono text-ink">{referenceId}</dd>
        </div>
      </dl>

      <p className="mx-auto mt-4 max-w-md text-pretty text-sm text-ink-muted">
        We&apos;ve also sent a confirmation to your email with these details.
      </p>

      <Button href="/" variant="primary" className="mt-8">
        Back to SHENOVA
      </Button>
    </div>
  );
}
