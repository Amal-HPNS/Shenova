import type { RealEstateDemoContent } from "@/content/demos/real-estate-demo-types";

interface WhyUsSectionProps {
  whyUs: RealEstateDemoContent["whyUs"];
}

/** Honest, process-oriented value propositions only — no fake proof
 * (no rating stars, no review counts, no "#1" claims), per the
 * project's honesty requirements. */
export function WhyUsSection({ whyUs }: WhyUsSectionProps) {
  return (
    <section className="bg-[#F6F5F2] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E0D8] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#1F5A4E]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1F5A4E]" />
            {whyUs.eyebrow}
          </div>
          <h2 className="mt-6 text-balance text-3xl font-bold tracking-tight text-[#1E2321] sm:text-4xl">
            {whyUs.heading}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.points.map((point) => (
            <div key={point.title} className="rounded-xl border border-[#E2E0D8] bg-white p-6">
              <span className="block h-px w-8 bg-[#1F5A4E]" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold text-[#1E2321]">{point.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C655F]">{point.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
