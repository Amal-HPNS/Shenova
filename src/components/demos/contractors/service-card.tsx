import Link from "next/link";
import type { Service } from "@/content/demos/contractor-demo-types";
import { EditorialImage } from "@/components/demos/shared/editorial-image";

interface ServiceCardProps {
  service: Service;
}

/** Shared between the homepage Services section and the full Services
 * page — one card design driven entirely by a Service record, so a
 * future client's own service list (HVAC, plumbing, landscaping, …)
 * renders through this same component with zero changes. */
export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link
      href={`/examples/contractors/services#${service.slug}`}
      className="group block overflow-hidden rounded-xl border border-[#E4E0D3] bg-white outline-none transition-colors hover:border-[#c9c0a8] focus-visible:ring-2 focus-visible:ring-[#7C6A4D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF9]"
    >
      <EditorialImage image={service.image} aspect="4/3" framed={false} sizes="(min-width: 1024px) 33vw, 90vw" />

      <div className="p-6">
        <h3 className="font-['Archivo_Variable'] text-lg font-bold text-[#2B2B28] transition-colors group-hover:text-[#7C6A4D]">
          {service.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#6B6558]">{service.shortDescription}</p>
        <ul className="mt-4 space-y-1.5">
          {service.highlights.map((highlight) => (
            <li key={highlight} className="flex items-center gap-2 text-sm text-[#6B6558]">
              <span className="h-1 w-1 shrink-0 rounded-full bg-[#7C6A4D]" aria-hidden="true" />
              {highlight}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
