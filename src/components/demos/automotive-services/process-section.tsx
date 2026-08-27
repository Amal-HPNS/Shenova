import type { AutomotiveServiceDemoContent } from "@/content/demos/automotive-service-demo-types";

interface ProcessSectionProps {
  process: AutomotiveServiceDemoContent["process"];
}

export function ProcessSection({ process }: ProcessSectionProps) {
  return (
    <section id="process" className="bg-[#F4F6F7] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE3E8] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#1F3A5C]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1F3A5C]" />
            {process.eyebrow}
          </div>
          <h2 className="mt-6 font-['Space_Grotesk_Variable'] text-balance text-3xl font-bold tracking-tight text-[#16293F] sm:text-4xl">
            {process.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-[#55697A]">{process.body}</p>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((step) => (
            <li key={step.step} className="rounded-xl border border-[#DCE3E8] bg-white p-6">
              <span className="font-['Space_Grotesk_Variable'] text-3xl font-bold text-[#B7C4CC]">
                {String(step.step).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-['Space_Grotesk_Variable'] text-base font-bold text-[#16293F]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#55697A]">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
