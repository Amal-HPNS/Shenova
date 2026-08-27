import type { Metadata } from "next";
import { apexAuto } from "@/content/demos/apex-auto";
import { apexAutoInventory } from "@/content/demos/apex-auto-inventory";
import { InventoryBrowser } from "@/components/demos/automotive/inventory-browser";
import type { InventoryFilterState } from "@/components/demos/automotive/inventory-filters";

export const metadata: Metadata = {
  title: "Inventory — Apex Auto (SHENOVA Demo)",
  description: "Browse Apex Auto's current inventory — filter by make, body style, price, year, and mileage.",
  robots: { index: false, follow: false },
};

// Typed manually rather than via the generated PageProps<'/examples/automotive/dealership/inventory'>
// helper — this is a brand-new route and the generated route-literal union
// isn't refreshed until the next build/dev pass picks it up.
interface InventoryPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

function firstValue(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export default async function InventoryPage({ searchParams }: InventoryPageProps) {
  const params = await searchParams;

  const make = firstValue(params.make);
  const bodyStyle = firstValue(params.bodyStyle);
  const minYear = firstValue(params.minYear);
  const maxMileage = firstValue(params.maxMileage);
  const minPrice = firstValue(params.minPrice);
  const maxPrice = firstValue(params.maxPrice);

  // The homepage quick search sends raw minPrice/maxPrice values pulled
  // directly from apexAuto.quickSearch.priceRanges, so they always match
  // one of those ranges exactly — find that same range here and reuse
  // its index as the inventory filter bar's initial selection, keeping
  // both surfaces speaking the same query-param vocabulary.
  let priceIndex = "";
  if (minPrice || maxPrice) {
    const idx = apexAuto.quickSearch.priceRanges.findIndex(
      (range) =>
        (range.min !== undefined ? String(range.min) : "") === minPrice &&
        (range.max !== undefined ? String(range.max) : "") === maxPrice,
    );
    if (idx !== -1) priceIndex = String(idx);
  }

  const initialFilters: InventoryFilterState = {
    make,
    bodyStyle,
    priceIndex,
    minYear,
    maxMileage,
  };

  return (
    <div className="mx-auto max-w-7xl px-6 pb-16 pt-28 sm:px-8 sm:pt-32 lg:px-10">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#E11D2E]">Inventory</p>
        <h1 className="mt-2 font-['Oswald_Variable'] text-4xl font-medium text-white sm:text-5xl">
          {apexAutoInventory.length} vehicles on the lot
        </h1>
        <p className="mt-3 text-[#9AA0A8]">
          Filter by make, body style, price, year, or mileage to find what you&apos;re after.
        </p>
      </div>

      <div className="mt-8">
        <InventoryBrowser
          vehicles={apexAutoInventory}
          quickSearch={apexAuto.quickSearch}
          initialFilters={initialFilters}
        />
      </div>
    </div>
  );
}
