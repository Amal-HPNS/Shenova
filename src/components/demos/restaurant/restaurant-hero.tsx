import type { RestaurantDemoContent } from "@/content/demos/restaurant-demo-types";
import { EditorialImage } from "@/components/demos/shared/editorial-image";

interface RestaurantHeroProps {
  hero: RestaurantDemoContent["hero"];
}

export function RestaurantHero({ hero }: RestaurantHeroProps) {
  return (
    <section id="top" className="relative flex min-h-[92vh] items-end overflow-hidden">
      <div className="absolute inset-0">
        {/* Full-bleed background — width/height come from the absolute
         * inset-0 wrapper, so the `aspect` prop is moot here (it only
         * matters for a slot without both dimensions already fixed). */}
        <EditorialImage
          image={hero.image}
          framed={false}
          className="h-full w-full"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#150C08] via-[#150C08]/55 to-[#150C08]/10" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-6 pb-16 pt-40 sm:pb-24 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-wide text-[#F3E6D2] backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E4A855]" />
            {hero.eyebrow}
          </div>

          <h1 className="mt-6 font-['Fraunces_Variable'] text-balance text-4xl italic leading-[1.1] text-[#FBF6EC] sm:text-6xl">
            {hero.headline}
          </h1>

          <p className="mt-5 max-w-lg text-pretty text-base leading-relaxed text-[#EFE3CC] sm:text-lg">
            {hero.subhead}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={hero.primaryCta.href}
              className="inline-flex items-center justify-center rounded-full bg-[#A23E32] px-6 py-3.5 text-sm font-semibold text-[#F7F1E6] transition-all hover:-translate-y-0.5 hover:bg-[#8B3226]"
            >
              {hero.primaryCta.label}
            </a>
            <a
              href={hero.secondaryCta.href}
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold text-[#FBF6EC] transition-colors hover:bg-white/10"
            >
              {hero.secondaryCta.label}
            </a>
          </div>

          <p className="mt-6 text-xs font-medium uppercase tracking-wide text-[#C9AE86]">
            {hero.locationCue}
          </p>
        </div>
      </div>
    </section>
  );
}
