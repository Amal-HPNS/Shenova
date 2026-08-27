import type { BarbersSalonsDemoContent } from "@/content/demos/barbers-salons-demo-types";

interface FinalCtaSectionProps {
  finalCta: BarbersSalonsDemoContent["finalCta"];
}

/** The homepage's closing CTA — a deep-wine dark section for contrast
 * against every ivory section above it, mirroring the dark contact/CTA
 * band pattern used at the bottom of the other SHENOVA demos. */
export function FinalCtaSection({ finalCta }: FinalCtaSectionProps) {
  return (
    <section className="bg-[#2A0F17] py-20 sm:py-28">
      <div className="mx-auto max-w-2xl px-6 text-center lg:px-8">
        <h2 className="text-balance font-['Newsreader_Variable'] text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {finalCta.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-sm text-pretty leading-relaxed text-white/70">{finalCta.body}</p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={finalCta.primaryCta.href}
            className="inline-flex items-center justify-center rounded-md bg-[#8B6F47] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#6E5638]"
          >
            {finalCta.primaryCta.label}
          </a>
          <a
            href={finalCta.secondaryCta.href}
            className="inline-flex items-center justify-center rounded-md border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            {finalCta.secondaryCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
