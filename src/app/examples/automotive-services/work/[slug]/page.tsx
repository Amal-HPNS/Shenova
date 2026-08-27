import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { summitAutoCare } from "@/content/demos/summit-auto-care";
import { summitAutoCareWork } from "@/content/demos/summit-auto-care-work";
import { WorkGallery } from "@/components/demos/automotive-services/work-gallery";
import { BeforeAfterSlider } from "@/components/demos/automotive-services/before-after-slider";

// Typed manually rather than via the generated PageProps<'/examples/automotive-services/work/[slug]'>
// helper — same reasoning as every other SHENOVA demo detail route:
// this is a brand-new route and the generated route-literal union
// isn't refreshed until the next build/dev pass picks it up.
interface WorkDetailPageProps {
  params: Promise<{ slug: string }>;
}

/** One route architecture shared by all 9 (and any future) jobs —
 * nothing here is hardcoded per-job, so adding a 10th job to
 * summit-auto-care-work.ts is enough to get it a working detail page
 * with zero new code. The before/after slider only renders when a job
 * actually has a beforeAfter pair, so this same template scales down
 * cleanly for every other job's single-photo case. */
export function generateStaticParams() {
  return summitAutoCareWork.map((work) => ({ slug: work.slug }));
}

function findWork(slug: string) {
  return summitAutoCareWork.find((w) => w.slug === slug);
}

export async function generateMetadata({ params }: WorkDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const work = findWork(slug);
  if (!work) return { title: "Job Not Found — Summit Auto Care" };

  return {
    title: `${work.title} — Summit Auto Care (SHENOVA Demo)`,
    description: work.description,
    robots: { index: false, follow: false },
  };
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { slug } = await params;
  const work = findWork(slug);
  if (!work) notFound();

  return (
    <div className="mx-auto max-w-5xl px-6 pb-16 pt-28 sm:px-8 sm:pt-32 lg:px-10">
      <Link
        href="/examples/automotive-services/work"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#55697A] outline-none transition-colors hover:text-[#16293F] focus-visible:text-[#16293F]"
      >
        <span aria-hidden="true">←</span> Back to Our Work
      </Link>

      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#1F3A5C]">
          {work.category} · {work.vehicleType}
        </p>
        <h1 className="mt-2 font-['Space_Grotesk_Variable'] text-3xl font-bold tracking-tight text-[#16293F] sm:text-4xl">
          {work.title}
        </h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-[#55697A]">{work.description}</p>
      </div>

      <div className="mt-10">
        <WorkGallery images={work.images} workLabel={work.title} />
      </div>

      {work.beforeAfter && (
        <div className="mt-12">
          <h2 className="font-['Space_Grotesk_Variable'] text-xl font-bold text-[#16293F]">Before &amp; After</h2>
          <div className="mt-4 max-w-2xl">
            <BeforeAfterSlider before={work.beforeAfter.before} after={work.beforeAfter.after} workLabel={work.title} />
          </div>
        </div>
      )}

      <div className="mt-12 rounded-2xl border border-[#DCE3E8] bg-white p-6 text-center sm:p-8">
        <h2 className="font-['Space_Grotesk_Variable'] text-xl font-bold text-[#16293F]">
          Dealing with something similar?
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#55697A]">
          Tell us what&apos;s going on and we&apos;ll follow up to schedule a diagnostic and estimate.
        </p>
        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href="/examples/automotive-services#request-service"
            className="inline-flex items-center justify-center rounded-md bg-[#D9822B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#BF701E]"
          >
            Request Service
          </a>
          <a
            href={summitAutoCare.visit.phoneHref}
            className="inline-flex items-center justify-center rounded-md border border-[#C7D1D8] px-6 py-3 text-sm font-semibold text-[#16293F] transition-colors hover:bg-[#F4F6F7]"
          >
            Call {summitAutoCare.visit.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
