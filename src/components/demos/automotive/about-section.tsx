import type { DealershipDemoContent } from "@/content/demos/dealership-demo-types";
import { EditorialImage } from "@/components/demos/shared/editorial-image";

interface AboutSectionProps {
  about: DealershipDemoContent["about"];
}

export function AboutSection({ about }: AboutSectionProps) {
  return (
    <section id="about" className="bg-[#0F0F0F] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <EditorialImage
            image={about.image}
            aspect="4/3"
            className="rounded-2xl"
            sizes="(min-width: 1024px) 45vw, 90vw"
          />

          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#141414] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#9AA0A8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E]" />
              {about.eyebrow}
            </div>
            <h2 className="mt-6 font-['Oswald_Variable'] text-balance text-3xl font-semibold uppercase leading-tight text-white sm:text-4xl">
              {about.heading}
            </h2>
            <div className="mt-5 space-y-4">
              {about.paragraphs.map((p, i) => (
                <p key={i} className="text-pretty leading-relaxed text-[#9AA0A8]">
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
