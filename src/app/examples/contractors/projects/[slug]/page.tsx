import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { stoneRidge } from "@/content/demos/stone-ridge";
import { stoneRidgeProjects } from "@/content/demos/stone-ridge-projects";
import { ProjectGallery } from "@/components/demos/contractors/project-gallery";
import { BeforeAfterSlider } from "@/components/demos/contractors/before-after-slider";

// Typed manually rather than via the generated PageProps<'/examples/contractors/projects/[slug]'>
// helper — same reasoning as the automotive vehicle detail route: this
// is a brand-new route and the generated route-literal union isn't
// refreshed until the next build/dev pass picks it up.
interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

/** One route architecture shared by all 9 (and any future) projects —
 * nothing here is hardcoded per-project, so adding a 10th project to
 * stone-ridge-projects.ts is enough to get it a working detail page
 * with zero new code. The before/after slider only renders when a
 * project actually has a beforeAfter pair (currently just the flagship
 * Ashford roof replacement), so this same template scales down cleanly
 * for every other project's single-photo case. */
export function generateStaticParams() {
  return stoneRidgeProjects.map((project) => ({ slug: project.slug }));
}

function findProject(slug: string) {
  return stoneRidgeProjects.find((p) => p.slug === slug);
}

export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) return { title: "Project Not Found — Stone Ridge Construction" };

  return {
    title: `${project.title} — Stone Ridge Construction (SHENOVA Demo)`,
    description: project.description,
    robots: { index: false, follow: false },
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();

  return (
    <div className="mx-auto max-w-5xl px-6 pb-16 pt-28 sm:px-8 sm:pt-32 lg:px-10">
      <Link
        href="/examples/contractors/projects"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6B6558] outline-none transition-colors hover:text-[#2B2B28] focus-visible:text-[#2B2B28]"
      >
        <span aria-hidden="true">←</span> Back to Projects
      </Link>

      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#7C6A4D]">
          {project.category} · {project.location}
        </p>
        <h1 className="mt-2 font-['Archivo_Variable'] text-3xl font-bold tracking-tight text-[#2B2B28] sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-[#6B6558]">{project.description}</p>
      </div>

      <div className="mt-10">
        <ProjectGallery images={project.images} projectLabel={project.title} />
      </div>

      {project.beforeAfter && (
        <div className="mt-12">
          <h2 className="font-['Archivo_Variable'] text-xl font-bold text-[#2B2B28]">Before &amp; After</h2>
          <div className="mt-4 max-w-2xl">
            <BeforeAfterSlider
              before={project.beforeAfter.before}
              after={project.beforeAfter.after}
              projectLabel={project.title}
            />
          </div>
        </div>
      )}

      <div className="mt-12 rounded-2xl border border-[#E4E0D3] bg-white p-6 text-center sm:p-8">
        <h2 className="font-['Archivo_Variable'] text-xl font-bold text-[#2B2B28]">
          Have a similar project in mind?
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#6B6558]">
          Tell us about it and we&apos;ll follow up to schedule a free on-site assessment.
        </p>
        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href="/examples/contractors#quote"
            className="inline-flex items-center justify-center rounded-md bg-[#7C6A4D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#675940]"
          >
            Get a Quote
          </a>
          <a
            href={stoneRidge.visit.phoneHref}
            className="inline-flex items-center justify-center rounded-md border border-[#d8d2c1] px-6 py-3 text-sm font-semibold text-[#2B2B28] transition-colors hover:bg-[#FAFAF9]"
          >
            Call {stoneRidge.visit.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
