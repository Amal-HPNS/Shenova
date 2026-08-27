import type { ContractorDemoContent } from "@/content/demos/contractor-demo-types";
import { EditorialImage } from "@/components/demos/shared/editorial-image";

interface AboutSectionProps {
  about: ContractorDemoContent["about"];
}

export function AboutSection({ about }: AboutSectionProps) {
  return (
    <section id="about" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <EditorialImage
            image={about.image}
            aspect="4/3"
            className="rounded-2xl"
            sizes="(min-width: 1024px) 45vw, 90vw"
          />

          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E0D3] bg-[#F1ECDF] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#7C6A4D]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7C6A4D]" />
              {about.eyebrow}
            </div>
            <h2 className="mt-6 font-['Archivo_Variable'] text-balance text-3xl font-bold tracking-tight text-[#2B2B28] sm:text-4xl">
              {about.heading}
            </h2>
            <div className="mt-5 space-y-4">
              {about.paragraphs.map((p, i) => (
                <p key={i} className="text-pretty leading-relaxed text-[#6B6558]">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
