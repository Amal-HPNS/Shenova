import Link from "next/link";
import type { AutomotiveServiceDemoContent } from "@/content/demos/automotive-service-demo-types";

interface CommonProblemsSectionProps {
  commonProblems: AutomotiveServiceDemoContent["commonProblems"];
}

/** A symptom-first, plain-language second entry point into the same
 * service content the Services grid already covers — most people
 * arriving at an automotive shop's site are describing a problem
 * ("brakes are squeaking"), not naming a service ("brake service"), so
 * this section meets them where they are and routes straight to the
 * relevant service via `relatedServiceSlug`. */
export function CommonProblemsSection({ commonProblems }: CommonProblemsSectionProps) {
  return (
    <section id="problems" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE3E8] bg-[#F4F6F7] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#1F3A5C]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1F3A5C]" />
            {commonProblems.eyebrow}
          </div>
          <h2 className="mt-6 font-['Space_Grotesk_Variable'] text-balance text-3xl font-bold tracking-tight text-[#16293F] sm:text-4xl">
            {commonProblems.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-[#55697A]">{commonProblems.body}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {commonProblems.items.map((problem) => (
            <Link
              key={problem.symptom}
              href={`/examples/automotive-services/services#${problem.relatedServiceSlug}`}
              className="group flex flex-col rounded-xl border border-[#DCE3E8] bg-[#F4F6F7] p-6 outline-none transition-colors hover:border-[#B7C4CC] hover:bg-white focus-visible:ring-2 focus-visible:ring-[#1F3A5C] focus-visible:ring-offset-2"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-['Space_Grotesk_Variable'] text-base font-bold text-[#16293F]">
                  {problem.symptom}
                </h3>
                <span
                  className="mt-1 shrink-0 text-[#D9822B] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  →
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#55697A]">{problem.explanation}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
