import Link from "next/link";
import type { AutomotiveService } from "@/content/demos/automotive-service-demo-types";
import { EditorialImage } from "@/components/demos/shared/editorial-image";

interface ServiceCardProps {
  service: AutomotiveService;
}

/** Shared between the homepage Services section and the full Services
 * page — one card design driven entirely by an AutomotiveService
 * record, so a future client's own service list (Collision Repair,
 * Smog Check, HVAC-for-vehicles, …) renders through this same
 * component with zero changes. */
export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link
      href={`/examples/automotive-services/services#${service.slug}`}
      className="group block overflow-hidden rounded-xl border border-[#DCE3E8] bg-white outline-none transition-colors hover:border-[#B7C4CC] focus-visible:ring-2 focus-visible:ring-[#1F3A5C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F6F7]"
    >
      <EditorialImage image={service.image} aspect="4/3" framed={false} sizes="(min-width: 1024px) 33vw, 90vw" />

      <div className="p-6">
        <h3 className="font-['Space_Grotesk_Variable'] text-lg font-bold text-[#16293F] transition-colors group-hover:text-[#1F3A5C]">
          {service.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#55697A]">{service.shortDescription}</p>
        <ul className="mt-4 space-y-1.5">
          {service.highlights.map((highlight) => (
            <li key={highlight} className="flex items-center gap-2 text-sm text-[#55697A]">
              <span className="h-1 w-1 shrink-0 rounded-full bg-[#D9822B]" aria-hidden="true" />
              {highlight}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
