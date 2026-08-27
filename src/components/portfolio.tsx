import Link from "next/link";
import { BrowserMockup } from "./browser-mockup";

/**
 * Three fictional demo concepts, each with its OWN palette and
 * typographic voice — deliberately not SHENOVA navy/blue/orange — to
 * prove range rather than reuse. Every preview is built from divs,
 * gradients, and text; no images, no icon library.
 */

function ApexAutoPreview() {
  return (
    <div className="bg-[#0a0a0a]">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
        <span className="text-sm font-extrabold tracking-wide text-white">
          APEX <span className="text-[#E11D2E]">AUTO</span>
        </span>
        <div className="flex items-center gap-3">
          <span className="hidden h-2 w-10 rounded-full bg-white/15 sm:block" />
          <span className="hidden h-2 w-10 rounded-full bg-white/15 sm:block" />
          <span className="rounded-full bg-[#E11D2E] px-3 py-1 text-[10px] font-semibold text-white">
            Inventory
          </span>
        </div>
      </div>

      <div className="relative overflow-hidden px-5 py-8 sm:py-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1c1c1c] via-[#0a0a0a] to-[#0a0a0a]" />
        <div className="absolute -right-10 top-0 h-full w-2/3 bg-gradient-to-l from-white/[0.08] to-transparent" />
        <div className="relative">
          <span className="mb-4 block h-px w-12 bg-[#E11D2E]" />
          <p className="max-w-[220px] text-xl font-extrabold leading-tight text-white sm:text-2xl">
            The 2025 Lineup Has Arrived
          </p>
          <p className="mt-2 max-w-[200px] text-xs text-white/50">
            Premium inventory, transparent pricing.
          </p>
          <span className="mt-4 inline-block rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold text-white">
            Shop Inventory →
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5 px-5 pb-5 sm:gap-3 sm:pb-6">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="rounded-lg border border-white/10 bg-white/[0.03] p-2"
          >
            <div className="h-10 w-full rounded-md bg-gradient-to-br from-white/20 via-white/5 to-transparent sm:h-14" />
            <div className="mt-2 h-1.5 w-3/4 rounded-full bg-white/25" />
            <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-[#E11D2E]/70" />
          </div>
        ))}
      </div>
    </div>
  );
}

function EmberKitchenPreview() {
  return (
    <div className="bg-[#F7F1E6]">
      <div className="flex items-center justify-between border-b border-black/5 px-5 py-3">
        <span className="font-serif text-base italic text-[#3B2A20]">
          Ember Kitchen
        </span>
        <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-wide text-[#8a6a52]">
          <span className="hidden sm:inline">Menu</span>
          <span className="rounded-full bg-[#A23E32] px-3 py-1 text-white">
            Reserve
          </span>
        </div>
      </div>

      <div className="relative overflow-hidden px-5 py-8 sm:py-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#E7C9A0] via-[#D8A876] to-[#B9805A]" />
        <div className="relative max-w-[240px]">
          <p className="font-serif text-2xl italic leading-tight text-[#2c1d14] sm:text-3xl">
            A table worth the wait.
          </p>
          <p className="mt-2 text-xs text-[#4a3626]">
            Seasonal plates, made from scratch.
          </p>
          <span className="mt-4 inline-block rounded-full bg-[#2c1d14] px-4 py-1.5 text-xs font-semibold text-[#F7F1E6]">
            Reserve a Table
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5 px-5 pb-5 sm:gap-3 sm:pb-6">
        {["Starter", "Entrée", "Dessert"].map((label) => (
          <div
            key={label}
            className="rounded-lg border border-black/5 bg-white/40 p-2"
          >
            <div className="h-10 w-full rounded-md bg-gradient-to-br from-[#C98A55]/60 to-[#8a5a34]/40 sm:h-14" />
            <div className="mt-2 font-serif text-[11px] italic text-[#3B2A20]">
              {label}
            </div>
            <div className="mt-1 h-1.5 w-1/3 rounded-full bg-[#A23E32]/50" />
          </div>
        ))}
      </div>
    </div>
  );
}

function StoneRidgePreview() {
  return (
    <div className="bg-[#FAFAF9]">
      <div className="flex items-center justify-between border-b border-black/5 px-5 py-3">
        <span className="text-sm font-extrabold tracking-wide text-[#2b2b28]">
          STONE RIDGE
        </span>
        <span className="rounded-full bg-[#7C6A4D] px-3 py-1 text-[10px] font-semibold text-white">
          Get a Quote
        </span>
      </div>

      <div className="px-5 py-8 sm:py-10">
        <p className="max-w-[240px] text-xl font-extrabold leading-tight text-[#2b2b28] sm:text-2xl">
          Built to last. Priced to trust.
        </p>
        <p className="mt-2 max-w-[220px] text-xs text-[#6b6b63]">
          Licensed general contractors serving the region for 15+ years.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {["Licensed", "Insured", "5-Star Rated"].map((badge) => (
            <span
              key={badge}
              className="inline-flex items-center gap-1 rounded-md border border-black/10 bg-white px-2.5 py-1 text-[10px] font-medium text-[#4b4b45]"
            >
              <span className="h-1 w-1 rounded-full bg-[#7C6A4D]" />
              {badge}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5 border-t border-black/5 px-5 py-5 sm:gap-3">
        {["Roofing", "Remodeling", "Concrete"].map((service) => (
          <div
            key={service}
            className="rounded-lg border border-black/5 bg-white p-2.5"
          >
            <div className="h-1 w-6 rounded-full bg-[#7C6A4D]" />
            <div className="mt-2 text-[11px] font-semibold text-[#2b2b28]">
              {service}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const projects = [
  {
    category: "Automotive",
    name: "Apex Auto",
    description:
      "A premium dealership concept built around inventory, not just curb appeal.",
    url: "apexauto.com",
    Preview: ApexAutoPreview,
    /** Real, built-out demo — see /examples/automotive/dealership.
     * Links directly to Apex Auto, not the automotive category
     * selector — a portfolio card should always take a visitor
     * straight to the project it's showcasing. */
    href: "/examples/automotive/dealership",
  },
  {
    category: "Restaurant",
    name: "Ember Kitchen",
    description:
      "A warm, editorial concept designed to make the menu the main event.",
    url: "emberkitchen.com",
    Preview: EmberKitchenPreview,
    /** Real, built-out demo — see /examples/restaurant. */
    href: "/examples/restaurant",
  },
  {
    category: "Contractor",
    name: "Stone Ridge Construction",
    description:
      "A clean, trust-first concept built to turn visits into quote requests.",
    url: "stoneridgeconstruction.com",
    Preview: StoneRidgePreview,
    /** Real, built-out demo — see /examples/contractors. */
    href: "/examples/contractors",
  },
];

export function Portfolio() {
  return (
    <section
      id="examples"
      className="relative border-t border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Demo concepts
          </div>

          <h2 className="mt-6 text-balance text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl">
            See what we can build.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-ink-muted">
            A few example concepts showing how SHENOVA can adapt to
            completely different businesses and styles.
          </p>
        </div>

        <div className="mt-16 space-y-16 sm:mt-20 sm:space-y-24">
          {projects.map((project, i) => {
            const reversed = i % 2 === 1;
            const Preview = project.Preview;

            const inner = (
              <>
                <div className={reversed ? "lg:order-2" : undefined}>
                  <BrowserMockup
                    url={project.url}
                    noPadding
                    className={
                      project.href
                        ? "transition-transform duration-300 group-hover:-translate-y-1"
                        : undefined
                    }
                  >
                    <Preview />
                  </BrowserMockup>
                </div>

                <div className={reversed ? "lg:order-1" : undefined}>
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                    {project.category}
                  </p>
                  <h3 className="mt-3 text-2xl font-bold text-ink sm:text-3xl">
                    {project.name}
                  </h3>
                  <p className="mt-3 max-w-md text-pretty leading-relaxed text-ink-muted">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    {project.href ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white transition-transform duration-300 group-hover:translate-x-0.5">
                        View Full Demo →
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-ink-muted">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        Demo Concept
                      </span>
                    )}
                  </div>
                </div>
              </>
            );

            return project.href ? (
              <Link
                key={project.name}
                href={project.href}
                className="group grid grid-cols-1 items-center gap-8 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:grid-cols-2 lg:gap-16"
              >
                {inner}
              </Link>
            ) : (
              <div
                key={project.name}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16"
              >
                {inner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
