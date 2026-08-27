import Link from "next/link";
import type { WorkExample } from "@/content/demos/automotive-service-demo-types";
import { EditorialImage } from "@/components/demos/shared/editorial-image";

interface WorkCardProps {
  work: WorkExample;
}

/** Shared between the homepage Recent Work grid and the full Work
 * gallery — one card design driven entirely by a WorkExample record,
 * so a future client's own completed-job photos render through this
 * same component with zero changes. */
export function WorkCard({ work }: WorkCardProps) {
  return (
    <Link
      href={`/examples/automotive-services/work/${work.slug}`}
      className="group block overflow-hidden rounded-xl border border-[#DCE3E8] bg-white outline-none transition-colors hover:border-[#B7C4CC] focus-visible:ring-2 focus-visible:ring-[#1F3A5C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F6F7]"
    >
      <div className="relative">
        <EditorialImage image={work.images[0]} aspect="4/3" framed={false} sizes="(min-width: 1024px) 33vw, 90vw" />
        <span className="absolute left-3 top-3 rounded-md bg-[#0F1D2A]/70 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-white backdrop-blur">
          {work.category}
        </span>
      </div>

      <div className="p-5">
        <h3 className="font-['Space_Grotesk_Variable'] text-base font-bold text-[#16293F] transition-colors group-hover:text-[#1F3A5C]">
          {work.title}
        </h3>
        <p className="mt-1 text-xs font-medium uppercase tracking-wide text-[#8493A1]">{work.vehicleType}</p>
        <p className="mt-2.5 text-sm leading-relaxed text-[#55697A]">{work.description}</p>
      </div>
    </Link>
  );
}
