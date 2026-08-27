import type { AutomotiveServiceDemoContent } from "@/content/demos/automotive-service-demo-types";

interface FinalCtaSectionProps {
  finalCta: AutomotiveServiceDemoContent["finalCta"];
}

export function FinalCtaSection({ finalCta }: FinalCtaSectionProps) {
  return (
    <section className="bg-[#1F3A5C] py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
        <h2 className="font-['Space_Grotesk_Variable'] text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {finalCta.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-white/80">{finalCta.body}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={finalCta.primaryCta.href}
            className="inline-flex items-center justify-center rounded-md bg-[#D9822B] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#BF701E]"
          >
            {finalCta.primaryCta.label}
          </a>
          <a
            href={finalCta.secondaryCta.href}
            className="inline-flex items-center justify-center rounded-md border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            {finalCta.secondaryCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
