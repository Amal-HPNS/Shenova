import type { AutomotiveServiceDemoContent } from "@/content/demos/automotive-service-demo-types";
import { EditorialImage } from "@/components/demos/shared/editorial-image";

interface SummitHeroProps {
  hero: AutomotiveServiceDemoContent["hero"];
}

export function SummitHero({ hero }: SummitHeroProps) {
  return (
    <section id="top" className="relative">
      <div className="relative flex min-h-[78vh] items-center overflow-hidden">
        <div className="absolute inset-0">
          <EditorialImage image={hero.image} framed={false} className="h-full w-full" sizes="100vw" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D2A]/85 via-[#0F1D2A]/45 to-[#0F1D2A]/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F1D2A]/60 via-transparent to-transparent" />
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-6 pb-16 pt-32 sm:pb-20 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D9822B]" />
              {hero.eyebrow}
            </div>

            <h1 className="mt-6 font-['Space_Grotesk_Variable'] text-balance text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]">
              {hero.headline}
            </h1>

            <p className="mt-5 max-w-lg text-pretty text-base leading-relaxed text-white/85 sm:text-lg">
              {hero.subhead}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={hero.primaryCta.href}
                className="inline-flex items-center justify-center rounded-md bg-[#D9822B] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#BF701E]"
              >
                {hero.primaryCta.label}
              </a>
              <a
                href={hero.secondaryCta.href}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1Z"
                    fill="currentColor"
                  />
                </svg>
                {hero.secondaryCta.label}
              </a>
            </div>

            {hero.trustBadges.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
                {hero.trustBadges.map((badge) => (
                  <span key={badge} className="inline-flex items-center gap-1.5 text-sm font-medium text-white/80">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" stroke="#D9822B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {badge}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
