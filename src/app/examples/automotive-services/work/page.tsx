import type { Metadata } from "next";
import { summitAutoCareWork } from "@/content/demos/summit-auto-care-work";
import { WorkBrowser } from "@/components/demos/automotive-services/work-browser";

export const metadata: Metadata = {
  title: "Our Work — Summit Auto Care (SHENOVA Demo)",
  description: "Recent brake, diagnostic, engine, and maintenance work from Summit Auto Care.",
  robots: { index: false, follow: false },
};

// Typed manually rather than via the generated PageProps<'/examples/automotive-services/work'>
// helper — this is a brand-new route and the generated route-literal
// union isn't refreshed until the next build/dev pass.
interface WorkPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

function firstValue(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export default async function WorkPage({ searchParams }: WorkPageProps) {
  const params = await searchParams;
  const initialCategory = firstValue(params.category);
  const categories = Array.from(new Set(summitAutoCareWork.map((w) => w.category)));

  return (
    <div className="mx-auto max-w-6xl px-6 pb-20 pt-28 sm:px-8 sm:pt-32 lg:px-10">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#1F3A5C]">Our Work</p>
        <h1 className="mt-2 font-['Space_Grotesk_Variable'] text-4xl font-bold tracking-tight text-[#16293F] sm:text-5xl">
          {summitAutoCareWork.length} recent jobs
        </h1>
        <p className="mt-3 text-[#55697A]">
          A look at recent brake, diagnostic, engine, and maintenance work at Summit Auto Care.
        </p>
      </div>

      <div className="mt-8">
        <WorkBrowser work={summitAutoCareWork} categories={categories} initialCategory={initialCategory} />
      </div>
    </div>
  );
}
