import type { BarbersSalonsDemoContent } from "@/content/demos/barbers-salons-demo-types";
import { EditorialImage } from "@/components/demos/shared/editorial-image";

interface RowanHeroProps {
  hero: BarbersSalonsDemoContent["hero"];
}

/** Photography-led and booking-first, not search-first — unlike Harlow's
 * hero (which embeds a property search form as the real focal point),
 * this hero's only job is to get someone to "Book an Appointment" or
 * browse services; there's no widget to build here, just a clear,
 * uncluttered headline over a studio photo. */
export function RowanHero({ hero }: RowanHeroProps) {
  return (
    <section id="top" className="relative">
      <div className="relative flex min-h-[600px] items-end overflow-hidden pb-16 pt-32 sm:min-h-[680px] sm:pb-20">
        <div className="absolute inset-0">
          <EditorialImage image={hero.image} framed={false} className="h-full w-full" sizes="100vw" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C9A876]" />
              {hero.eyebrow}
            </div>

            <h1 className="mt-6 text-balance font-['Newsreader_Variable'] text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {hero.headline}
            </h1>

            <p className="mt-4 max-w-lg text-pretty text-base leading-relaxed text-white/85 sm:text-lg">
              {hero.subhead}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={hero.primaryCta.href}
                className="inline-flex items-center justify-center rounded-md bg-[#6B2737] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#551E2B]"
              >
                {hero.primaryCta.label}
              </a>
              <a
                href={hero.secondaryCta.href}
                className="inline-flex items-center justify-center gap-1.5 rounded-md border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/15"
              >
                {hero.secondaryCta.label}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
