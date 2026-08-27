import type { DealershipDemoContent } from "@/content/demos/dealership-demo-types";
import { EditorialImage } from "@/components/demos/shared/editorial-image";
import { QuickInventorySearch } from "./quick-inventory-search";

interface AutomotiveHeroProps {
  hero: DealershipDemoContent["hero"];
  quickSearch: DealershipDemoContent["quickSearch"];
}

export function AutomotiveHero({ hero, quickSearch }: AutomotiveHeroProps) {
  return (
    <section id="top" className="relative">
      <div className="relative flex min-h-[82vh] items-center overflow-hidden">
        <div className="absolute inset-0">
          <EditorialImage image={hero.image} framed={false} className="h-full w-full" sizes="100vw" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-[#0A0A0A]/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/70 via-transparent to-transparent" />
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-6 pb-28 pt-32 sm:pb-32 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#C6CAD0] backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E]" />
              {hero.eyebrow}
            </div>

            <h1 className="mt-6 font-['Oswald_Variable'] text-balance text-5xl font-semibold uppercase leading-[1.05] text-white sm:text-6xl lg:text-7xl">
              {hero.headline}
            </h1>

            <p className="mt-5 max-w-lg text-pretty text-base leading-relaxed text-[#C6CAD0] sm:text-lg">
              {hero.subhead}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={hero.primaryCta.href}
                className="inline-flex items-center justify-center rounded-md bg-[#E11D2E] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#C81826]"
              >
                {hero.primaryCta.label}
              </a>
              <a
                href={hero.secondaryCta.href}
                className="inline-flex items-center justify-center rounded-md border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                {hero.secondaryCta.label}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Overlaps the hero's bottom edge so the search feels embedded
       * in it rather than bolted on below — the brief's "integrate
       * into or immediately below the hero". */}
      <div className="relative z-10 mx-auto -mt-16 max-w-4xl px-6 sm:-mt-20 lg:px-8">
        <QuickInventorySearch quickSearch={quickSearch} />
      </div>
    </section>
  );
}
