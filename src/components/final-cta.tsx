import { Button } from "./ui/button";

/**
 * Closing moment for the homepage. Reuses the same panel grammar as
 * Website Care (rounded surface card, top hairline, one restrained blue
 * glow) rather than inventing a new visual language — this section's job
 * is to feel like the most confident version of what's already on the
 * page, not a different page.
 */
export function FinalCta() {
  return (
    <section
      id="cta"
      className="relative border-t border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-surface px-6 py-16 text-center sm:px-12 sm:py-20 lg:py-24">
          <div
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary/10 blur-[120px]"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 text-xs font-medium text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Get started
            </div>

            <h2 className="mt-6 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl">
              Ready to get your website going?
            </h2>

            <p className="mx-auto mt-5 max-w-lg text-pretty leading-relaxed text-ink-muted">
              Professional websites starting at $199 — a simple process,
              fast turnaround for eligible projects, and none of the
              traditional agency back-and-forth. No payment required to
              submit your project.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                href="/start"
                variant="primary"
                className="w-full sm:w-auto"
              >
                Start Your Project
                <span aria-hidden="true">→</span>
              </Button>
              <Button
                href="#pricing"
                variant="secondary"
                className="w-full sm:w-auto"
              >
                See Pricing
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
