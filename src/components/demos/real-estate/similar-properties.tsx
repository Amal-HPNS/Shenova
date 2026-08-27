import type { Property } from "@/content/demos/real-estate-demo-types";
import { PropertyCard } from "./property-card";

interface SimilarPropertiesProps {
  properties: Property[];
}

/** Purely presentational — the property detail page computes which
 * listings count as "similar" (same property type or a nearby price
 * band, excluding the current one) from the same static dataset, same
 * split as FeaturedListings/PropertyCard. */
export function SimilarProperties({ properties }: SimilarPropertiesProps) {
  if (properties.length === 0) return null;

  return (
    <div className="mt-12">
      <h2 className="text-xl font-bold text-[#1E2321]">Similar Properties</h2>
      <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map((property) => (
          <PropertyCard key={property.slug} property={property} />
        ))}
      </div>
    </div>
  );
}
