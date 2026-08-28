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
 */
interface Demo {
  slug: string;
  category: string;
  name: string;
  description: string;
  href: string;
  /** Screenshot aspect ratio is fixed at capture time (1400x1000,
   * cropped to the top of each live page) — see the report for how
   * these were generated. */
  image: string;
}

const demos: Demo[] = [
  {
    slug: "ember-kitchen",
    category: "Restaurant",
    name: "Ember Kitchen",
    description:
      "A warm, editorial concept designed to make the menu the main event.",
    href: "/examples/restaurant",
    image: "/demos/_showcase/ember-kitchen.jpg",
  },
  {
    slug: "apex-auto",
    category: "Car Dealership",
    name: "Apex Auto",
    description:
      "A premium dealership concept built around inventory, not just curb appeal.",
    href: "/examples/automotive/dealership",
    image: "/demos/_showcase/apex-auto.jpg",
  },
  {
    slug: "summit-auto-care",
    category: "Auto Repair",
    name: "Summit Auto Care",
    description:
      "A trust-first repair shop concept built around clear estimates and straight answers.",
    href: "/examples/automotive-services",
    image: "/demos/_showcase/summit-auto-care.jpg",
  },
  {
    slug: "stone-ridge",
    category: "Contractor",
    name: "Stone Ridge Construction",
    description:
      "A clean, trust-first concept built to turn visits into quote requests.",
    href: "/examples/contractors",
    image: "/demos/_showcase/stone-ridge.jpg",
  },
  {
    slug: "harlow-realty",
    category: "Real Estate",
    name: "Harlow Realty Group",
    description:
      "A polished listings concept built to make searching and inquiring effortless.",
    href: "/examples/real-estate",
    image: "/demos/_showcase/harlow-realty.jpg",
  },
  {
    slug: "rowan-studio",
    category: "Barbers & Salons",
    name: "Rowan Studio",
    description:
      "A modern studio concept built around fast, effortless online booking.",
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
          alt={`${demo.name} — live SHENOVA demo website`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">
          {demo.category}
        </p>
        <h3 className="mt-2 text-lg font-bold text-ink sm:text-xl">
          {demo.name}
        </h3>
        <p className="mt-2 flex-1 text-pretty text-sm leading-relaxed text-ink-muted">
          {demo.description}
        </p>

        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
          View Live Demo
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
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
