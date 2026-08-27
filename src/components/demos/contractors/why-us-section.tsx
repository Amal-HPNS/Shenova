import type { ContractorDemoContent } from "@/content/demos/contractor-demo-types";

interface WhyUsSectionProps {
  whyUs: ContractorDemoContent["whyUs"];
}

export function WhyUsSection({ whyUs }: WhyUsSectionProps) {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E0D3] bg-[#F1ECDF] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#7C6A4D]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7C6A4D]" />
            {whyUs.eyebrow}
          </div>
          <h2 className="mt-6 font-['Archivo_Variable'] text-balance text-3xl font-bold tracking-tight text-[#2B2B28] sm:text-4xl">
            {whyUs.heading}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.points.map((point) => (
            <div key={point.title} className="rounded-xl border border-[#E4E0D3] bg-[#FAFAF9] p-6">
              <span className="block h-px w-8 bg-[#7C6A4D]" aria-hidden="true" />
              <h3 className="mt-4 font-['Archivo_Variable'] text-lg font-bold text-[#2B2B28]">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B6558]">{point.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
