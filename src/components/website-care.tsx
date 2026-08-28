import { Button } from "./ui/button";

const included = [
  "Text changes",
  "Image swaps",
  "Price updates",
  "Business hours",
  "Service changes",
  "Promotion updates",
  "Product updates",
  "Section updates",
  "Contact info changes",
  "Layout adjustments",
];

/**
 * Deliberately not a fourth pricing card — one large split panel instead,
 * so "Care" reads as a lightweight continuation of the build/launch
 * relationship rather than another tier to compare against Starter /
 * Business / Max.
 */
export function WebsiteCare() {
  return (
    <section
      id="care"
      className="relative border-t border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Optional add-on
          </div>

          <div className="mt-5 flex items-center justify-center gap-2 text-xs font-medium uppercase tracking-wide text-ink-muted">
            <span>Build</span>
            <span className="text-primary">→</span>
            <span>Launch</span>
            <span className="text-primary">→</span>
            <span className="text-primary">Care</span>
          </div>

          <h2 className="mt-5 text-balance text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl">
            Your website shouldn&apos;t become another thing you have to
            manage.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-ink-muted">
            Need to update a price, photo, service, or promotion on the
            site? Send it over — we&apos;ll take care of it.
          </p>
        </div>

        <div className="relative mx-auto mt-14 max-w-5xl overflow-hidden rounded-2xl border border-border bg-surface sm:mt-16">
          <div
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-[110px]"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 gap-10 p-8 sm:p-10 lg:grid-cols-[1fr_1.3fr] lg:gap-8 lg:p-12">
            {/* Price + CTA */}
            <div className="flex flex-col lg:border-r lg:border-border lg:pr-10">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                Website Care
              </p>
              <p className="mt-4 flex items-baseline gap-1.5">
                <span className="text-6xl font-extrabold tracking-tight text-ink sm:text-7xl">
                  $15
                </span>
                <span className="text-lg font-medium text-ink-muted">
                  /month
                </span>
              </p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-muted">
                Optional. Starts once your site is live — separate from your
                one-time website price and separate from the Monthly Website
                Plan.
              </p>

              <Button href="/start" variant="primary" className="mt-8 self-start">
                Add Website Care
              </Button>
            </div>

            {/* Included / excluded */}
            <div>
              <p className="text-sm font-semibold text-ink">
                Unlimited normal updates include:
              </p>
              <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {included.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-ink"
                  >
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 border-t border-border pt-5 text-sm leading-relaxed text-ink-muted">
                Doesn&apos;t cover complete redesigns, brand-new
                functionality, or major new systems — those are scoped and
                quoted separately.
              </p>
            </div>
          </div>
        </div>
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
