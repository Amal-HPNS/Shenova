"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Property, RealEstateDemoContent } from "@/content/demos/real-estate-demo-types";
import { PropertyCard } from "./property-card";
import { PropertyFilters, EMPTY_FILTERS, type PropertyFilterState } from "./property-filters";

interface PropertiesBrowserProps {
  properties: Property[];
  search: RealEstateDemoContent["hero"]["search"];
  initialFilters: PropertyFilterState;
}

/** Owns filter state for the full properties page. Initialized from the
 * URL (via the server-component page.tsx reading searchParams, which
 * covers the case where someone arrives from the hero search or a
 * neighborhood card), kept in sync back to the URL as the visitor
 * changes filters so the page stays shareable/bookmarkable, and drives
 * the same <PropertyFilters> component in two places at once: an
 * always-visible desktop bar, and a full-screen mobile sheet — same
 * architecture as the automotive demo's InventoryBrowser. */
export function PropertiesBrowser({ properties, search, initialFilters }: PropertiesBrowserProps) {
  const router = useRouter();
  const [filters, setFilters] = useState<PropertyFilterState>(initialFilters);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const locations = useMemo(() => search.locations, [search.locations]);
  const propertyTypes = useMemo(() => search.propertyTypes, [search.propertyTypes]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.location) params.set("location", filters.location);
    if (filters.propertyType) params.set("propertyType", filters.propertyType);
    if (filters.priceIndex !== "") {
      const range = search.priceRanges[Number(filters.priceIndex)];
      if (range?.min !== undefined) params.set("minPrice", String(range.min));
      if (range?.max !== undefined) params.set("maxPrice", String(range.max));
    }
    if (filters.minBeds) params.set("minBeds", filters.minBeds);
    if (filters.minBaths) params.set("minBaths", filters.minBaths);
    const query = params.toString();
    router.replace(`/examples/real-estate/properties${query ? `?${query}` : ""}`, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  useEffect(() => {
    if (!mobileFiltersOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileFiltersOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileFiltersOpen]);

  const filtered = useMemo(() => {
    const range = filters.priceIndex !== "" ? search.priceRanges[Number(filters.priceIndex)] : undefined;
    const minBeds = filters.minBeds ? Number(filters.minBeds) : undefined;
    const minBaths = filters.minBaths ? Number(filters.minBaths) : undefined;

    return properties.filter((p) => {
      if (filters.location && p.neighborhood !== filters.location) return false;
      if (filters.propertyType && p.propertyType !== filters.propertyType) return false;
      if (range?.min !== undefined && p.price < range.min) return false;
      if (range?.max !== undefined && p.price > range.max) return false;
      if (minBeds !== undefined && p.beds < minBeds) return false;
      if (minBaths !== undefined && p.baths < minBaths) return false;
      return true;
    });
  }, [properties, filters, search.priceRanges]);

  const hasActiveFilters =
    filters.location !== "" ||
    filters.propertyType !== "" ||
    filters.priceIndex !== "" ||
    filters.minBeds !== "" ||
    filters.minBaths !== "";

  return (
    <div>
      {/* Desktop / tablet: always-visible filter bar */}
      <div className="hidden rounded-xl border border-[#E2E0D8] bg-white p-5 md:block">
        <PropertyFilters
          filters={filters}
          onChange={setFilters}
          locations={locations}
          propertyTypes={propertyTypes}
          priceRanges={search.priceRanges}
          layout="bar"
        />
      </div>

      {/* Mobile: a button that opens a full-screen filter sheet */}
      <div className="flex items-center justify-between gap-4 md:hidden">
        <button
          type="button"
          onClick={() => setMobileFiltersOpen(true)}
          className="flex items-center gap-2 rounded-md border border-[#E2E0D8] bg-white px-4 py-2.5 text-sm font-semibold text-[#1E2321] transition-colors hover:border-[#c7c2ab]"
        >
          <span aria-hidden="true">☰</span> Filters
          {hasActiveFilters && <span className="h-2 w-2 rounded-full bg-[#1F5A4E]" aria-hidden="true" />}
        </button>
        <p className="text-sm text-[#5C655F]">
          {filtered.length} {filtered.length === 1 ? "home" : "homes"}
        </p>
      </div>

      <div className="mt-6 hidden items-center justify-between md:flex">
        <p className="text-sm text-[#5C655F]">
          {filtered.length} {filtered.length === 1 ? "home" : "homes"} found
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={() => setFilters(EMPTY_FILTERS)}
            className="text-sm font-semibold text-[#5C655F] underline-offset-4 transition-colors hover:text-[#1E2321] hover:underline"
          >
            Reset Filters
          </button>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((property) => (
            <PropertyCard key={property.slug} property={property} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-xl border border-[#E2E0D8] bg-white px-6 py-16 text-center">
          <p className="text-xl font-bold text-[#1E2321]">No homes match those filters</p>
          <p className="mt-2 text-sm text-[#5C655F]">
            Try widening your search — reset a filter or two and we&apos;ll show you what&apos;s close.
          </p>
          <button
            type="button"
            onClick={() => setFilters(EMPTY_FILTERS)}
            className="mt-5 rounded-md bg-[#1F5A4E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#17453B]"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Mobile filter sheet */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setMobileFiltersOpen(false)}
            className="absolute inset-0 bg-black/50"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Filter properties"
            className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-2xl border-t border-[#E2E0D8] bg-white p-5 pb-8"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#1E2321]">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="rounded-md p-2 text-[#5C655F] transition-colors hover:text-[#1E2321]"
              >
                ✕
              </button>
            </div>

            <div className="mt-4">
              <PropertyFilters
                filters={filters}
                onChange={setFilters}
                locations={locations}
                propertyTypes={propertyTypes}
                priceRanges={search.priceRanges}
                layout="stacked"
              />
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setFilters(EMPTY_FILTERS)}
                className="flex-1 rounded-md border border-[#E2E0D8] px-5 py-3 text-sm font-semibold text-[#1E2321] transition-colors hover:border-[#c7c2ab]"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 rounded-md bg-[#1F5A4E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#17453B]"
              >
                Show {filtered.length} {filtered.length === 1 ? "Home" : "Homes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
