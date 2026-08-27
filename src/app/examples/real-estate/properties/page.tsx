import type { Metadata } from "next";
import { harlowRealty } from "@/content/demos/harlow-realty";
import { harlowRealtyProperties } from "@/content/demos/harlow-realty-properties";
import { PropertiesBrowser } from "@/components/demos/real-estate/properties-browser";
import type { PropertyFilterState } from "@/components/demos/real-estate/property-filters";

export const metadata: Metadata = {
  title: "Properties — Harlow Realty Group (SHENOVA Demo)",
  description: "Browse Harlow Realty Group's current listings — filter by location, price, beds, baths, and property type.",
  robots: { index: false, follow: false },
};

// Typed manually rather than via the generated PageProps<'/examples/real-estate/properties'>
// helper — this is a brand-new route and the generated route-literal
// union isn't refreshed until the next build/dev pass picks it up.
interface PropertiesPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

function firstValue(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export default async function PropertiesPage({ searchParams }: PropertiesPageProps) {
  const params = await searchParams;

  const location = firstValue(params.location);
  const propertyType = firstValue(params.propertyType);
  const minBeds = firstValue(params.minBeds);
  const minBaths = firstValue(params.minBaths);
  const minPrice = firstValue(params.minPrice);
  const maxPrice = firstValue(params.maxPrice);

  // The hero search and neighborhood cards send raw minPrice/maxPrice
  // values pulled directly from harlowRealty.hero.search.priceRanges, so
  // they always match one of those ranges exactly — find that same
  // range here and reuse its index as the filter bar's initial
  // selection, keeping every entry point speaking the same query-param
  // vocabulary (same reasoning as the automotive demo's inventory page).
  let priceIndex = "";
  if (minPrice || maxPrice) {
    const idx = harlowRealty.hero.search.priceRanges.findIndex(
      (range) =>
        (range.min !== undefined ? String(range.min) : "") === minPrice &&
        (range.max !== undefined ? String(range.max) : "") === maxPrice,
    );
    if (idx !== -1) priceIndex = String(idx);
  }

  const initialFilters: PropertyFilterState = {
    location,
    propertyType,
    priceIndex,
    minBeds,
    minBaths,
  };

  return (
    <div className="mx-auto max-w-7xl px-6 pb-16 pt-28 sm:px-8 sm:pt-32 lg:px-10">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#1F5A4E]">Properties</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-[#1E2321] sm:text-5xl">
          {harlowRealtyProperties.length} homes in Fairhaven
        </h1>
        <p className="mt-3 text-[#5C655F]">
          Filter by location, price, beds, baths, or property type to find what you&apos;re after. All listings shown are fictional demo content.
        </p>
      </div>

      <div className="mt-8">
        <PropertiesBrowser
          properties={harlowRealtyProperties}
          search={harlowRealty.hero.search}
          initialFilters={initialFilters}
        />
      </div>
    </div>
  );
}
