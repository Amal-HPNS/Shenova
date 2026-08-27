import type { DealershipDemoContent, Vehicle } from "@/content/demos/dealership-demo-types";
import { VehicleCard } from "./vehicle-card";

interface FeaturedVehiclesProps {
  heading: DealershipDemoContent["featuredVehiclesHeading"];
  vehicles: Vehicle[];
}

export function FeaturedVehicles({ heading, vehicles }: FeaturedVehiclesProps) {
  return (
    <section className="bg-[#0A0A0A] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#141414] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#9AA0A8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E]" />
              {heading.eyebrow}
            </div>
            <h2 className="mt-6 font-['Oswald_Variable'] text-balance text-3xl font-semibold uppercase leading-tight text-white sm:text-4xl">
              {heading.heading}
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-[#9AA0A8]">{heading.body}</p>
          </div>

          <a
            href={heading.viewAllCta.href}
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border border-white/15 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:self-auto"
          >
            {heading.viewAllCta.label}
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {vehicles.map((vehicle) => (
            <VehicleCard key={vehicle.slug} vehicle={vehicle} />
          ))}
        </div>
      </div>
    </section>
  );
}
