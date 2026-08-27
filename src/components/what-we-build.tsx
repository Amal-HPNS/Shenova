import Link from "next/link";

interface Industry {
  name: string;
  /** Only set once a real demo exists for this industry — renders the
   * row as an actual link instead of static text. Leave unset for any
   * industry without a built-out demo yet; do not add placeholder
   * hrefs ahead of the demo existing. */
  href?: string;
}

const industries: Industry[] = [
  { name: "Restaurants", href: "/examples/restaurant" },
  { name: "Auto & Dealerships", href: "/examples/automotive" },
  { name: "Contractors", href: "/examples/contractors" },
  { name: "Real Estate", href: "/examples/real-estate" },
  { name: "Barbers & Salons", href: "/examples/barbers-salons" },
  { name: "E-commerce" },
  { name: "Professional Services" },
  { name: "Churches & Nonprofits" },
  { name: "Personal Brands" },
  { name: "Startups" },
];

const half = Math.ceil(industries.length / 2);
const columns = [industries.slice(0, half), industries.slice(half)];

function IndustryColumn({
  items,
  startNumber,
}: {
  items: Industry[];
  startNumber: number;
}) {
  return (
    <ol className="divide-y divide-border border-t border-border">
      {items.map((item, i) => {
        const row = (
          <>
            <span className="flex items-baseline gap-4">
              <span className="w-6 shrink-0 text-sm font-medium tabular-nums text-ink-muted transition-colors duration-300 group-hover:text-primary">
                {String(startNumber + i).padStart(2, "0")}
              </span>
              <span className="text-lg font-semibold text-ink sm:text-xl">
                {item.name}
              </span>
            </span>
            <span
              className="text-primary opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
              aria-hidden="true"
            >
              →
            </span>
          </>
        );

        return (
          <li
            key={item.name}
            className="group transition-colors duration-300 hover:bg-surface/60"
          >
            {item.href ? (
              <Link
                href={item.href}
                className="flex items-center justify-between gap-4 rounded-lg py-5 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-2"
              >
                {row}
              </Link>
            ) : (
              <div className="flex items-center justify-between gap-4 py-5 sm:px-2">
                {row}
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

/**
 * Deliberately not an icon grid — an editorial "index" list instead, so
 * ten near-identical cards don't have to carry the section on generic
 * iconography. Numbers + a shared hover motif (the same arrow used in the
 * logo) do the work.
 */
export function WhatWeBuild() {
  return (
    <section
      id="what-we-build"
      className="relative border-t border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            What we build
          </div>

          <h2 className="mt-6 text-balance text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl">
            Whatever you do, we can build for it.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-ink-muted">
            From local businesses to online brands, SHENOVA creates websites
            designed around what the client actually needs.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-x-12 gap-y-0 sm:mt-16 md:grid-cols-[1fr_auto_1fr]">
          <IndustryColumn items={columns[0]} startNumber={1} />
          <div
            className="hidden w-px self-stretch bg-border md:block"
            aria-hidden="true"
          />
          <IndustryColumn items={columns[1]} startNumber={half + 1} />
        </div>

        <div className="mx-auto mt-10 max-w-4xl border-t border-border pt-8 sm:mt-12">
          <div className="flex items-center justify-center gap-3 text-center">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
              aria-hidden="true"
            />
            <p className="text-lg text-ink-muted sm:text-xl">
              <span className="font-semibold text-ink">Something else?</span>{" "}
              We build that too.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
