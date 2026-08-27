import type { ContractorDemoContent } from "@/content/demos/contractor-demo-types";

interface ProcessSectionProps {
  process: ContractorDemoContent["process"];
}

export function ProcessSection({ process }: ProcessSectionProps) {
  return (
    <section id="process" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E0D3] bg-[#F1ECDF] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#7C6A4D]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7C6A4D]" />
            {process.eyebrow}
          </div>
          <h2 className="mt-6 font-['Archivo_Variable'] text-balance text-3xl font-bold tracking-tight text-[#2B2B28] sm:text-4xl">
            {process.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-[#6B6558]">
            {process.body}
          </p>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {process.steps.map((step) => (
            <li key={step.step} className="rounded-xl border border-[#E4E0D3] bg-[#FAFAF9] p-6">
              <span className="font-['Archivo_Variable'] text-3xl font-bold text-[#c9c0a8]">
                {String(step.step).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-['Archivo_Variable'] text-base font-bold text-[#2B2B28]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B6558]">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
