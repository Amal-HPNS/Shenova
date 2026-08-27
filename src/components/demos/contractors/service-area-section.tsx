import type { ContractorDemoContent } from "@/content/demos/contractor-demo-types";

interface ServiceAreaSectionProps {
  serviceArea: ContractorDemoContent["serviceArea"];
}

export function ServiceAreaSection({ serviceArea }: ServiceAreaSectionProps) {
  return (
    <section id="service-area" className="bg-[#FAFAF9] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E0D3] bg-[#F1ECDF] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#7C6A4D]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7C6A4D]" />
              {serviceArea.eyebrow}
            </div>
            <h2 className="mt-6 font-['Archivo_Variable'] text-balance text-3xl font-bold tracking-tight text-[#2B2B28] sm:text-4xl">
              {serviceArea.heading}
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-[#6B6558]">{serviceArea.body}</p>
          </div>

          <div className="rounded-2xl border border-[#E4E0D3] bg-white p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#8a8272]">
              Towns We Serve
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
              {serviceArea.cities.map((city) => (
                <li key={city} className="flex items-center gap-2 text-sm font-medium text-[#2B2B28]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#7C6A4D]" aria-hidden="true" />
                  {city}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
