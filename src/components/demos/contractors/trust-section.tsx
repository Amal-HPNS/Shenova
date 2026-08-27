import type { ContractorDemoContent } from "@/content/demos/contractor-demo-types";

interface TrustSectionProps {
  trust: ContractorDemoContent["trust"];
}

/** Deliberately the most conservative section in the demo — badges are
 * neutral status labels only ("Licensed", "Insured"), never a rating,
 * review count, years-in-business figure, award, or certification, and
 * the disclaimer below says outright that a real client's site would
 * show its own verified credentials here, not these placeholders. See
 * ContractorDemoContent.trust's doc comment for the full reasoning. */
export function TrustSection({ trust }: TrustSectionProps) {
  return (
    <section className="bg-[#FAFAF9] py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E0D3] bg-[#F1ECDF] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#7C6A4D]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#7C6A4D]" />
          {trust.eyebrow}
        </div>
        <h2 className="mt-6 font-['Archivo_Variable'] text-balance text-3xl font-bold tracking-tight text-[#2B2B28] sm:text-4xl">
          {trust.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-[#6B6558]">{trust.body}</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {trust.badges.map((badge) => (
            <span
              key={badge}
              className="inline-flex items-center gap-2 rounded-full border border-[#E4E0D3] bg-white px-5 py-2.5 text-sm font-semibold text-[#2B2B28]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 2 4 5v6c0 5 3.5 8.5 8 11 4.5-2.5 8-6 8-11V5l-8-3Z"
                  stroke="#7C6A4D"
                  strokeWidth="1.75"
                  strokeLinejoin="round"
                />
              </svg>
              {badge}
            </span>
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-lg text-pretty text-xs leading-relaxed text-[#8a8272]">
          {trust.disclaimer}
        </p>
      </div>
    </section>
  );
}
