"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { WorkExample } from "@/content/demos/automotive-service-demo-types";
import { WorkCard } from "./work-card";

interface WorkBrowserProps {
  work: WorkExample[];
  categories: string[];
  initialCategory: string;
}

/** Simplified relative of the contractors demo's ProjectsBrowser — a
 * completed-work gallery only needs one dimension (category), so this
 * is a row of pills instead of a multi-field filter bar. State stays
 * in sync with the URL (?category=) so the page remains shareable/
 * bookmarkable, same reasoning as every other SHENOVA demo browser. */
export function WorkBrowser({ work, categories, initialCategory }: WorkBrowserProps) {
  const router = useRouter();
  const [category, setCategory] = useState(initialCategory);

  useEffect(() => {
    const query = category ? `?category=${encodeURIComponent(category)}` : "";
    router.replace(`/examples/automotive-services/work${query}`, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  const filtered = useMemo(() => (category ? work.filter((w) => w.category === category) : work), [work, category]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter work by category">
        <button
          type="button"
          onClick={() => setCategory("")}
          aria-pressed={category === ""}
          className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
            category === "" ? "border-[#1F3A5C] bg-[#1F3A5C] text-white" : "border-[#DCE3E8] bg-white text-[#16293F] hover:border-[#B7C4CC]"
          }`}
        >
          All Work
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            aria-pressed={category === cat}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              category === cat ? "border-[#1F3A5C] bg-[#1F3A5C] text-white" : "border-[#DCE3E8] bg-white text-[#16293F] hover:border-[#B7C4CC]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-[#55697A]">
        {filtered.length} {filtered.length === 1 ? "job" : "jobs"}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <WorkCard key={item.slug} work={item} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-xl border border-[#DCE3E8] bg-white px-6 py-16 text-center">
          <p className="font-['Space_Grotesk_Variable'] text-xl font-bold text-[#16293F]">No work in this category yet</p>
          <p className="mt-2 text-sm text-[#55697A]">Try a different category, or view all work.</p>
          <button
            type="button"
            onClick={() => setCategory("")}
            className="mt-5 rounded-md bg-[#1F3A5C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#16293F]"
          >
            View All Work
          </button>
        </div>
      )}
    </div>
  );
}
