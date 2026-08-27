import Link from "next/link";
import type { Project } from "@/content/demos/contractor-demo-types";
import { EditorialImage } from "@/components/demos/shared/editorial-image";

interface ProjectCardProps {
  project: Project;
}

/** Shared between the homepage Recent Projects grid and the full
 * Projects gallery — one card design driven entirely by a Project
 * record, so a future client's own project photos render through this
 * same component with zero changes. */
export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/examples/contractors/projects/${project.slug}`}
      className="group block overflow-hidden rounded-xl border border-[#E4E0D3] bg-white outline-none transition-colors hover:border-[#c9c0a8] focus-visible:ring-2 focus-visible:ring-[#7C6A4D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF9]"
    >
      <div className="relative">
        <EditorialImage
          image={project.images[0]}
          aspect="4/3"
          framed={false}
          sizes="(min-width: 1024px) 33vw, 90vw"
        />
        <span className="absolute left-3 top-3 rounded-md bg-black/60 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-white backdrop-blur">
          {project.category}
        </span>
      </div>

      <div className="p-5">
        <h3 className="font-['Archivo_Variable'] text-base font-bold text-[#2B2B28] transition-colors group-hover:text-[#7C6A4D]">
          {project.title}
        </h3>
        <p className="mt-1 text-xs font-medium uppercase tracking-wide text-[#8a8272]">
          {project.location}
        </p>
        <p className="mt-2.5 text-sm leading-relaxed text-[#6B6558]">{project.description}</p>
      </div>
    </Link>
  );
}
