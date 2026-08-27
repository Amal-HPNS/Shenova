import type { Metadata } from "next";
import { stoneRidgeProjects } from "@/content/demos/stone-ridge-projects";
import { ProjectsBrowser } from "@/components/demos/contractors/projects-browser";

export const metadata: Metadata = {
  title: "Projects — Stone Ridge Construction (SHENOVA Demo)",
  description: "Recent roofing, remodeling, and concrete projects from Stone Ridge Construction.",
  robots: { index: false, follow: false },
};

// Typed manually rather than via the generated PageProps<'/examples/contractors/projects'>
// helper — this is a brand-new route and the generated route-literal
// union isn't refreshed until the next build/dev pass picks it up.
interface ProjectsPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

function firstValue(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const params = await searchParams;
  const initialCategory = firstValue(params.category);
  const categories = Array.from(new Set(stoneRidgeProjects.map((p) => p.category)));

  return (
    <div className="mx-auto max-w-6xl px-6 pb-20 pt-28 sm:px-8 sm:pt-32 lg:px-10">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#7C6A4D]">Projects</p>
        <h1 className="mt-2 font-['Archivo_Variable'] text-4xl font-bold tracking-tight text-[#2B2B28] sm:text-5xl">
          {stoneRidgeProjects.length} recent projects
        </h1>
        <p className="mt-3 text-[#6B6558]">
          A look at recent roofing, remodeling, and concrete work around Ashford and the surrounding towns.
        </p>
      </div>

      <div className="mt-8">
        <ProjectsBrowser
          projects={stoneRidgeProjects}
          categories={categories}
          initialCategory={initialCategory}
        />
      </div>
    </div>
  );
}
