import type { AutomotiveServiceDemoContent } from "@/content/demos/automotive-service-demo-types";

interface WhyUsSectionProps {
  whyUs: AutomotiveServiceDemoContent["whyUs"];
}

export function WhyUsSection({ whyUs }: WhyUsSectionProps) {
  return (
    <section className="bg-[#F4F6F7] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE3E8] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#1F3A5C]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1F3A5C]" />
            {whyUs.eyebrow}
          </div>
          <h2 className="mt-6 font-['Space_Grotesk_Variable'] text-balance text-3xl font-bold tracking-tight text-[#16293F] sm:text-4xl">
            {whyUs.heading}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.points.map((point) => (
            <div key={point.title} className="rounded-xl border border-[#DCE3E8] bg-white p-6">
              <span className="block h-px w-8 bg-[#D9822B]" aria-hidden="true" />
              <h3 className="mt-4 font-['Space_Grotesk_Variable'] text-lg font-bold text-[#16293F]">{point.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#55697A]">{point.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
