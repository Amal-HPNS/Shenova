import type { DealershipDemoContent } from "@/content/demos/dealership-demo-types";

interface WhyApexProps {
  whyUs: DealershipDemoContent["whyUs"];
}

export function WhyApex({ whyUs }: WhyApexProps) {
  return (
    <section className="bg-[#0F0F0F] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#141414] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#9AA0A8]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E]" />
            {whyUs.eyebrow}
          </div>
          <h2 className="mt-6 font-['Oswald_Variable'] text-balance text-3xl font-semibold uppercase leading-tight text-white sm:text-4xl">
            {whyUs.heading}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.points.map((point) => (
            <div
              key={point.title}
              className="rounded-xl border border-white/10 bg-[#141414] p-6"
            >
              <span className="block h-px w-8 bg-[#E11D2E]" aria-hidden="true" />
              <h3 className="mt-4 font-['Oswald_Variable'] text-lg font-medium text-white">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9AA0A8]">{point.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
