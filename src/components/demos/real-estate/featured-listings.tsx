import type { Property, RealEstateDemoContent } from "@/content/demos/real-estate-demo-types";
import { PropertyCard } from "./property-card";

interface FeaturedListingsProps {
  heading: RealEstateDemoContent["featuredListingsHeading"];
  properties: Property[];
}

export function FeaturedListings({ heading, properties }: FeaturedListingsProps) {
  return (
    <section id="featured" className="bg-[#F6F5F2] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E0D8] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#1F5A4E]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1F5A4E]" />
              {heading.eyebrow}
            </div>
            <h2 className="mt-6 text-balance text-3xl font-bold tracking-tight text-[#1E2321] sm:text-4xl">
              {heading.heading}
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-[#5C655F]">{heading.body}</p>
          </div>

          <a
            href={heading.viewAllCta.href}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#E2E0D8] bg-white px-5 py-2.5 text-sm font-semibold text-[#1E2321] transition-colors hover:border-[#c7c2ab]"
          >
            {heading.viewAllCta.label} <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {properties.map((property) => (
            <PropertyCard key={property.slug} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}
