import Link from "next/link";
import type { Property } from "@/content/demos/real-estate-demo-types";
import { EditorialImage } from "@/components/demos/shared/editorial-image";

interface PropertyCardProps {
  property: Property;
}

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const numberFormatter = new Intl.NumberFormat("en-US");

/** Shared between the homepage Featured Listings grid and the full
 * Properties grid — one card design driven entirely by a Property
 * record, so a future client's real listings render through this same
 * component with zero changes. Whole card is one link (matching
 * VehicleCard / ProjectCard), status badge is a neutral demo label
 * only — never implies a live MLS feed. */
export function PropertyCard({ property }: PropertyCardProps) {
  const isLand = property.propertyType === "Land";

  return (
    <Link
      href={`/examples/real-estate/properties/${property.slug}`}
      className="group block overflow-hidden rounded-xl border border-[#E2E0D8] bg-white outline-none transition-colors hover:border-[#c7c2ab] focus-visible:ring-2 focus-visible:ring-[#1F5A4E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F5F2]"
    >
      <div className="relative">
        <EditorialImage
          image={property.images[0]}
          aspect="4/3"
          framed={false}
          sizes="(min-width: 1024px) 33vw, 90vw"
        />
        <span className="absolute left-3 top-3 rounded-md bg-black/60 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-white backdrop-blur">
          {property.status}
        </span>
        <span className="absolute right-3 top-3 rounded-md bg-[#1F5A4E] px-2.5 py-1 text-sm font-bold text-white">
          {priceFormatter.format(property.price)}
        </span>
      </div>

      <div className="p-5">
        <h3 className="text-base font-bold text-[#1E2321] transition-colors group-hover:text-[#1F5A4E]">
          {property.address}
        </h3>
        <p className="mt-1 text-xs font-medium uppercase tracking-wide text-[#8f9188]">
          {property.neighborhood} · {property.propertyType}
        </p>

        {!isLand ? (
          <p className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#5C655F]">
            <span>{property.beds} bd</span>
            <span aria-hidden="true">·</span>
            <span>{property.baths} ba</span>
            <span aria-hidden="true">·</span>
            <span>{numberFormatter.format(property.sqft)} sqft</span>
          </p>
        ) : (
          <p className="mt-2.5 text-sm text-[#5C655F]">{numberFormatter.format(property.sqft)} sqft lot</p>
        )}
      </div>
    </Link>
  );
}
