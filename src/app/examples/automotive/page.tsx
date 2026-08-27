import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { BrowserMockup } from "@/components/browser-mockup";

export const metadata: Metadata = {
  title: "Auto & Dealerships — SHENOVA",
  description:
    "Two different kinds of automotive websites SHENOVA can build: an inventory-focused dealership site, or a service-focused repair-shop site.",
  robots: { index: false, follow: false },
};

/**
 * The "Auto & Dealerships" industry category from the homepage covers
 * two genuinely different businesses — a dealership selling inventory,
 * and a repair shop selling labor — so it fans out to a small selector
 * instead of dropping straight into one demo. Deliberately not the
 * homepage nav (same reasoning as /start's minimal header): this page
 * exists to make one choice, not to offer nine places to wander off
 * to. Kept intentionally small — two cards, no extra sections — per
 * the brief's "do not overwhelm" instruction.
 */

function ApexAutoPreview() {
  return (
    <div className="bg-[#0A0A0A]">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
        <span className="text-sm font-extrabold tracking-wide text-white">
          APEX <span className="text-[#E11D2E]">AUTO</span>
        </span>
        <span className="rounded-full bg-[#E11D2E] px-3 py-1 text-[10px] font-semibold text-white">
          Inventory
        </span>
      </div>

      <div className="relative overflow-hidden px-5 py-8 sm:py-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1c1c1c] via-[#0A0A0A] to-[#0A0A0A]" />
        <div className="absolute -right-10 top-0 h-full w-2/3 bg-gradient-to-l from-white/[0.08] to-transparent" />
        <div className="relative">
          <span className="mb-4 block h-px w-12 bg-[#E11D2E]" />
          <p className="max-w-[220px] text-xl font-extrabold leading-tight text-white sm:text-2xl">
            Inventory worth the drive.
          </p>
          <span className="mt-4 inline-block rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold text-white">
            Shop Inventory →
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5 px-5 pb-5 sm:gap-3 sm:pb-6">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
            <div className="h-10 w-full rounded-md bg-gradient-to-br from-white/20 via-white/5 to-transparent sm:h-14" />
            <div className="mt-2 h-1.5 w-3/4 rounded-full bg-white/25" />
            <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-[#E11D2E]/70" />
          </div>
        ))}
      </div>
    </div>
  );
}

function SummitAutoCarePreview() {
  return (
    <div className="bg-[#F4F6F7]">
      <div className="flex items-center justify-between border-b border-[#DCE3E8] px-5 py-3">
        <span className="text-sm font-extrabold tracking-wide text-[#16293F]">
          Summit Auto Care
        </span>
        <span className="rounded-full bg-[#D9822B] px-3 py-1 text-[10px] font-semibold text-white">
          Request Service
        </span>
      </div>

      <div className="relative overflow-hidden px-5 py-8 sm:py-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1F3A5C] via-[#16293F] to-[#0F1D2A]" />
        <div className="relative">
          <span className="mb-4 block h-px w-12 bg-[#D9822B]" />
          <p className="max-w-[220px] text-xl font-extrabold leading-tight text-white sm:text-2xl">
            Straight answers. Solid work.
          </p>
          <span className="mt-4 inline-block rounded-full bg-[#D9822B] px-4 py-1.5 text-xs font-semibold text-white">
            Request Service →
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5 px-5 pb-5 sm:gap-3 sm:pb-6">
        {["Brakes", "Engine", "Tires"].map((label) => (
          <div key={label} className="rounded-lg border border-[#DCE3E8] bg-white p-2">
            <div className="h-10 w-full rounded-md bg-gradient-to-br from-[#1F3A5C]/20 via-[#1F3A5C]/5 to-transparent sm:h-14" />
            <div className="mt-2 text-[11px] font-semibold text-[#16293F]">{label}</div>
            <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-[#D9822B]/70" />
          </div>
        ))}
      </div>
    </div>
  );
}

interface AutomotivePath {
  eyebrow: string;
  name: string;
  description: string;
  bestFor: string;
  coreUx: string[];
  ctaLabel: string;
  href: string;
  Preview: () => React.ReactElement;
}

const paths: AutomotivePath[] = [
  {
    eyebrow: "Dealership",
    name: "Apex Auto",
    description: "Inventory-focused website for dealerships.",
    bestFor: "Used car dealerships, independent dealers, and specialty dealers.",
    coreUx: ["Inventory", "Vehicle Details", "Financing", "Trade-In", "Inquiry"],
    ctaLabel: "View Dealership Demo →",
    href: "/examples/automotive/dealership",
    Preview: ApexAutoPreview,
  },
  {
    eyebrow: "Auto Service & Repair",
    name: "Summit Auto Care",
    description: "Service-focused website for repair and automotive businesses.",
    bestFor: "Mechanics, collision shops, smog shops, tire shops, brake shops, and detailing.",
    coreUx: ["Services", "Completed Work", "Before/After", "Request Service", "Call/Visit"],
    ctaLabel: "View Auto Service Demo →",
    href: "/examples/automotive-services",
    Preview: SummitAutoCarePreview,
  },
];

export default function AutomotiveSelectorPage() {
  return (
    <main className="min-h-screen">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6 lg:px-8">
        <Logo />
        <Link
          href="/"
          className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
        >
          <span className="sm:hidden">← Home</span>
          <span className="hidden sm:inline">← Back to homepage</span>
        </Link>
      </header>

      <div className="mx-auto max-w-5xl px-6 pb-24 pt-4 sm:pt-8 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Auto &amp; Dealerships
          </div>

          <h1 className="mt-6 text-balance text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl">
            Choose the type of automotive website you&apos;d like to explore.
          </h1>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-8 sm:mt-16 md:grid-cols-2">
          {paths.map((path) => {
            const Preview = path.Preview;
            return (
              <Link
                key={path.name}
                href={path.href}
                className="group flex flex-col rounded-2xl border border-border bg-surface p-3 outline-none transition-all duration-300 hover:-translate-y-1 hover:border-border-strong focus-visible:-translate-y-1 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-4"
              >
                <BrowserMockup url={path.href.replace("/examples", "shenova.demo")} noPadding>
                  <Preview />
                </BrowserMockup>

                <div className="mt-6 px-2 pb-2 sm:px-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                    {path.eyebrow}
                  </p>
                  <h2 className="mt-2 text-xl font-bold text-ink sm:text-2xl">{path.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{path.description}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    <span className="font-semibold text-ink">Best for:</span> {path.bestFor}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {path.coreUx.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-ink-muted"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-primary">
                    {path.ctaLabel.replace(" →", "")}
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
