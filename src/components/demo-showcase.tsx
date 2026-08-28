import Image from "next/image";
import Link from "next/link";

/**
 * The ONE primary demo showcase on the homepage — see the architecture
 * report for why this replaced the old Portfolio + What We Build pair.
 * Both of those tried to communicate "here's what SHENOVA can build"
 * in different ways (fabricated preview mockups vs. a text index of
 * industries, several without a real demo behind them); this section
 * says it once, with real screenshots of the six actual working demo
 * sites, each linking straight to the live page.
 *
 * Deliberately only these six — every category listed here has a real,
 * built-out demo behind it. Do not add an entry without a working
 * /examples route and a real screenshot in public/demos/_showcase.
 *
 * Card labeling is deliberately business-type-first, not demo-name-
 * first: the target visitor is a local business owner (often older,
 * not especially tech-comfortable) scanning for "is there an example
 * for a business like mine?" — they think in terms of their own
 * business type, not in terms of a fictional demo company they've
 * never heard of. So the big, bold title on each card is the plain-
 * English category ("BARBERS & SALONS"), and the fictional demo name
 * (Rowan Studio, Apex Auto, etc.) is left out of the card entirely —
 * kept here only as a comment for future maintainers.
 */
interface Demo {
  slug: string;
  /** The large, bold title shown on the card. Plain English, exact
   * business-type wording — never the fictional demo company name. */
  category: string;
  href: string;
  /** Screenshot aspect ratio is fixed at capture time (1400x1000,
   * cropped to the top of each live page) — see the report for how
   * these were generated. */
  image: string;
}

const demos: Demo[] = [
  {
    slug: "ember-kitchen", // fictional demo name: Ember Kitchen
    category: "RESTAURANT",
    href: "/examples/restaurant",
    image: "/demos/_showcase/ember-kitchen.jpg",
  },
  {
    slug: "apex-auto", // fictional demo name: Apex Auto
    category: "CAR DEALERSHIP",
    href: "/examples/automotive/dealership",
    image: "/demos/_showcase/apex-auto.jpg",
  },
  {
    slug: "summit-auto-care", // fictional demo name: Summit Auto Care
    category: "AUTO REPAIR",
    href: "/examples/automotive-services",
    image: "/demos/_showcase/summit-auto-care.jpg",
  },
  {
    slug: "stone-ridge", // fictional demo name: Stone Ridge Construction
    category: "CONTRACTORS",
    href: "/examples/contractors",
    image: "/demos/_showcase/stone-ridge.jpg",
  },
  {
    slug: "harlow-realty", // fictional demo name: Harlow Realty Group
    category: "REAL ESTATE",
    href: "/examples/real-estate",
    image: "/demos/_showcase/harlow-realty.jpg",
  },
  {
    slug: "rowan-studio", // fictional demo name: Rowan Studio
    category: "BARBERS & SALONS",
    href: "/examples/barbers-salons",
    image: "/demos/_showcase/rowan-studio.jpg",
  },
];

function DemoCard({ demo }: { demo: Demo }) {
  return (
    <Link
      href={demo.href}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface outline-none transition-colors duration-300 hover:border-primary/40 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <div className="relative aspect-[7/5] w-full overflow-hidden bg-background">
        <Image
          src={demo.image}
          alt={`${demo.category} example website`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />
      </div>

      {/* Business type first, in the biggest boldest text on the card —
       * a visitor should recognize their own business at a glance,
       * with no need to know or care what the demo is "called." */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-2xl font-extrabold uppercase leading-tight tracking-tight text-ink sm:text-[1.75rem]">
          {demo.category}
        </h3>

        <span className="mt-4 inline-flex items-center gap-2 text-base font-semibold text-primary sm:text-lg">
          See Example Website
          <span
            aria-hidden="true"
            className="text-lg transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </div>
    </Link>
  );
}

export function DemoShowcase() {
  return (
    <section
      id="demos"
      className="relative border-t border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Real demos
          </div>

          <h2 className="mt-6 text-balance text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl">
            See what we can build.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-ink-muted">
            Six real, working websites SHENOVA built — across six different
            industries. Click any of them to explore the live site.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {demos.map((demo) => (
            <DemoCard key={demo.slug} demo={demo} />
          ))}
        </div>
      </div>
    </section>
  );
}
