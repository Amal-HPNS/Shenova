const stats = [
  {
    stat: "24h",
    label: "Fast turnaround",
    copy: "Most sites are ready in as little as 24 hours — depending on complexity and how quickly you send your content.",
  },
  {
    stat: "$199",
    label: "Affordable to start",
    copy: "Professional design starting at $199 — without the traditional agency price tag.",
  },
  {
    stat: "$30/mo",
    label: "Easy after launch",
    copy: "Optional Website Care covers unlimited normal updates — text, images, pricing — not redesigns or new builds.",
  },
];

/**
 * Four advantages, but not four equal cards: "Built Around You" is the
 * differentiator that actually separates SHENOVA from a template mill,
 * so it gets the anchor block. Fast / Affordable / Easy After Launch are
 * quick, concrete facts — treated as compact stat rows instead of full
 * cards competing for the same attention.
 */
export function WhyShenova() {
  return (
    <section
      id="why-shenova"
      className="relative border-t border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Why SHENOVA
          </div>

          <h2 className="mt-6 text-balance text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl">
            A better way to get your website built.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-ink-muted">
            Custom design without the traditional agency price, timeline, or
            one-size-fits-all template.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-4 sm:mt-16 sm:gap-5 lg:grid-cols-[1.15fr_1fr] lg:gap-6">
          {/* Anchor block — the differentiator */}
          <div className="relative overflow-hidden rounded-2xl border border-primary/25 bg-surface p-8 sm:p-10 lg:p-12">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary/15 blur-[100px]"
              aria-hidden="true"
            />
            <p className="relative text-xs font-semibold uppercase tracking-wide text-primary">
              Built around you
            </p>
            <p className="relative mt-4 text-balance text-2xl font-bold leading-snug text-ink sm:text-3xl">
              Every site is designed around your business — not handed to
              you off a shelf.
            </p>
            <p className="relative mt-5 max-w-md text-pretty leading-relaxed text-ink-muted">
              Layout, structure, and content are built around what your
              business actually needs, not a recycled theme with your logo
              swapped in.
            </p>
          </div>

          {/* Supporting facts */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-4 lg:grid-cols-1">
            {stats.map((item, i) => (
              <div
                key={item.label}
                className={`group rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-primary/30 hover:bg-surface-hover sm:p-7 ${
                  i === 2 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
                    {item.stat}
                  </span>
                  <span className="text-sm font-semibold text-ink">
                    {item.label}
                  </span>
                </div>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-ink-muted">
                  {item.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
