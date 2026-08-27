import type { RealEstateDemoContent } from "@/content/demos/real-estate-demo-types";
import { EditorialImage } from "@/components/demos/shared/editorial-image";
import { PropertySearchForm } from "./property-search-form";

interface HarlowHeroProps {
  hero: RealEstateDemoContent["hero"];
}

/** Unlike the contractor/automotive heroes (headline-led, CTA buttons
 * below the fold of the copy block), this hero's job is to start the
 * core task immediately — the embedded PropertySearchForm is the real
 * focal point, sitting directly over the photo rather than as a
 * separate section further down the page. */
export function HarlowHero({ hero }: HarlowHeroProps) {
  return (
    <section id="top" className="relative">
      <div className="relative flex min-h-[640px] items-end overflow-hidden pb-16 pt-32 sm:min-h-[720px] sm:pb-20">
        <div className="absolute inset-0">
          <EditorialImage image={hero.image} framed={false} className="h-full w-full" sizes="100vw" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C99A44]" />
              {hero.eyebrow}
            </div>

            <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {hero.headline}
            </h1>

            <p className="mt-4 max-w-lg text-pretty text-base leading-relaxed text-white/85 sm:text-lg">
              {hero.subhead}
            </p>

            <div className="mt-5">
              <a
                href={hero.secondaryCta.href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
              >
                {hero.secondaryCta.label}
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div className="mt-8 max-w-4xl">
            <PropertySearchForm search={hero.search} />
          </div>
        </div>
      </div>
    </section>
  );
}
