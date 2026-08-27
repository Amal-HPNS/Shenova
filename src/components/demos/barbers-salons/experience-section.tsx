import type { BarbersSalonsDemoContent } from "@/content/demos/barbers-salons-demo-types";

interface ExperienceSectionProps {
  experience: BarbersSalonsDemoContent["experience"];
}

/** Process/experience-oriented value propositions only — no fabricated
 * ratings, review counts, or "#1" claims, per the project's honesty
 * requirements. */
export function ExperienceSection({ experience }: ExperienceSectionProps) {
  return (
    <section className="bg-[#F0E8DA] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E4D9C8] bg-[#FAF7F1] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#6B2737]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6B2737]" />
            {experience.eyebrow}
          </div>
          <h2 className="mt-6 text-balance font-['Newsreader_Variable'] text-3xl font-semibold tracking-tight text-[#241B16] sm:text-4xl">
            {experience.heading}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {experience.points.map((point) => (
            <div key={point.title} className="rounded-xl border border-[#E4D9C8] bg-[#FAF7F1] p-6">
              <span className="block h-px w-8 bg-[#8B6F47]" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold text-[#241B16]">{point.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B5D4F]">{point.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
