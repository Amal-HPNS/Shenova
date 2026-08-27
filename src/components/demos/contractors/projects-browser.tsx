"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Project } from "@/content/demos/contractor-demo-types";
import { ProjectCard } from "./project-card";

interface ProjectsBrowserProps {
  projects: Project[];
  categories: string[];
  initialCategory: string;
}

/** Simplified relative of the automotive demo's inventory filter bar —
 * a contractor project gallery only needs one dimension (category), so
 * this is a row of pills instead of a multi-field filter bar/sheet.
 * State stays in sync with the URL (?category=) so the page remains
 * shareable/bookmarkable, same reasoning as InventoryBrowser. */
export function ProjectsBrowser({ projects, categories, initialCategory }: ProjectsBrowserProps) {
  const router = useRouter();
  const [category, setCategory] = useState(initialCategory);

  useEffect(() => {
    const query = category ? `?category=${encodeURIComponent(category)}` : "";
    router.replace(`/examples/contractors/projects${query}`, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  const filtered = useMemo(
    () => (category ? projects.filter((p) => p.category === category) : projects),
    [projects, category],
  );

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
        <button
          type="button"
          onClick={() => setCategory("")}
          aria-pressed={category === ""}
          className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
            category === ""
              ? "border-[#7C6A4D] bg-[#7C6A4D] text-white"
              : "border-[#E4E0D3] bg-white text-[#2B2B28] hover:border-[#c9c0a8]"
          }`}
        >
          All Projects
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            aria-pressed={category === cat}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              category === cat
                ? "border-[#7C6A4D] bg-[#7C6A4D] text-white"
                : "border-[#E4E0D3] bg-white text-[#2B2B28] hover:border-[#c9c0a8]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-[#6B6558]">
        {filtered.length} {filtered.length === 1 ? "project" : "projects"}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-xl border border-[#E4E0D3] bg-white px-6 py-16 text-center">
          <p className="font-['Archivo_Variable'] text-xl font-bold text-[#2B2B28]">
            No projects in this category yet
          </p>
          <p className="mt-2 text-sm text-[#6B6558]">Try a different category, or view all projects.</p>
          <button
            type="button"
            onClick={() => setCategory("")}
            className="mt-5 rounded-md bg-[#7C6A4D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#675940]"
          >
            View All Projects
          </button>
        </div>
      )}
    </div>
  );
}
