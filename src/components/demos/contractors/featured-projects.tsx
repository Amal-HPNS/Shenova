import type { ContractorDemoContent, Project } from "@/content/demos/contractor-demo-types";
import { ProjectCard } from "./project-card";

interface FeaturedProjectsProps {
  heading: ContractorDemoContent["projectsHeading"];
  projects: Project[];
}

export function FeaturedProjects({ heading, projects }: FeaturedProjectsProps) {
  return (
    <section className="bg-[#FAFAF9] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E0D3] bg-[#F1ECDF] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#7C6A4D]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7C6A4D]" />
              {heading.eyebrow}
            </div>
            <h2 className="mt-6 font-['Archivo_Variable'] text-balance text-3xl font-bold tracking-tight text-[#2B2B28] sm:text-4xl">
              {heading.heading}
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-[#6B6558]">{heading.body}</p>
          </div>

          <a
            href={heading.viewAllCta.href}
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border border-[#d8d2c1] px-5 py-2.5 text-sm font-semibold text-[#2B2B28] transition-colors hover:bg-white sm:self-auto"
          >
            {heading.viewAllCta.label}
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
