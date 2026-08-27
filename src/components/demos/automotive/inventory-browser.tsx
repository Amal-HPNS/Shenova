"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { DealershipDemoContent, Vehicle } from "@/content/demos/dealership-demo-types";
import { VehicleCard } from "./vehicle-card";
import { InventoryFilters, EMPTY_FILTERS, type InventoryFilterState } from "./inventory-filters";

interface InventoryBrowserProps {
  vehicles: Vehicle[];
  quickSearch: DealershipDemoContent["quickSearch"];
  initialFilters: InventoryFilterState;
}

/** Owns filter state for the full inventory page. Initialized from the
 * URL (via the server-component page.tsx reading searchParams, which
 * covers the case where someone arrives from the homepage quick
 * search), kept in sync back to the URL as the visitor changes filters
 * so the page stays shareable/bookmarkable, and drives the same
 * <InventoryFilters> component in two places at once: an always-visible
 * desktop bar, and a full-screen mobile sheet — both fully wired, never
 * decorative. */
export function InventoryBrowser({ vehicles, quickSearch, initialFilters }: InventoryBrowserProps) {
  const router = useRouter();
  const [filters, setFilters] = useState<InventoryFilterState>(initialFilters);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const makes = useMemo(
    () => Array.from(new Set(vehicles.map((v) => v.make))).sort(),
    [vehicles],
  );
  const bodyStyles = useMemo(
    () => Array.from(new Set(vehicles.map((v) => v.bodyStyle))).sort(),
    [vehicles],
  );
  const years = useMemo(
    () => Array.from(new Set(vehicles.map((v) => v.year))).sort((a, b) => b - a),
    [vehicles],
  );

  // Keep the URL in sync with the current filters so the page stays
  // shareable/bookmarkable and the back button behaves sensibly.
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.make) params.set("make", filters.make);
    if (filters.bodyStyle) params.set("bodyStyle", filters.bodyStyle);
    if (filters.priceIndex !== "") {
      const range = quickSearch.priceRanges[Number(filters.priceIndex)];
      if (range?.min !== undefined) params.set("minPrice", String(range.min));
      if (range?.max !== undefined) params.set("maxPrice", String(range.max));
    }
    if (filters.minYear) params.set("minYear", filters.minYear);
    if (filters.maxMileage) params.set("maxMileage", filters.maxMileage);
    const query = params.toString();
    router.replace(`/examples/automotive/dealership/inventory${query ? `?${query}` : ""}`, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  // Lock body scroll and allow Escape to close the mobile sheet.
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
    const range = filters.priceIndex !== "" ? quickSearch.priceRanges[Number(filters.priceIndex)] : undefined;
    const minYear = filters.minYear ? Number(filters.minYear) : undefined;
    const maxMileage = filters.maxMileage ? Number(filters.maxMileage) : undefined;

    return vehicles.filter((v) => {
      if (filters.make && v.make !== filters.make) return false;
      if (filters.bodyStyle && v.bodyStyle !== filters.bodyStyle) return false;
      if (range?.min !== undefined && v.price < range.min) return false;
      if (range?.max !== undefined && v.price > range.max) return false;
      if (minYear !== undefined && v.year < minYear) return false;
      if (maxMileage !== undefined && v.mileage > maxMileage) return false;
      return true;
    });
  }, [vehicles, filters, quickSearch.priceRanges]);

  const hasActiveFilters =
    filters.make !== "" ||
    filters.bodyStyle !== "" ||
    filters.priceIndex !== "" ||
    filters.minYear !== "" ||
    filters.maxMileage !== "";

  return (
    <div>
      {/* Desktop / tablet: always-visible filter bar */}
      <div className="hidden rounded-xl border border-white/10 bg-[#141414] p-5 md:block">
        <InventoryFilters
          filters={filters}
          onChange={setFilters}
          makes={makes}
          bodyStyles={bodyStyles}
          priceRanges={quickSearch.priceRanges}
          years={years}
          layout="bar"
        />
      </div>

      {/* Mobile: a button that opens a full-screen filter sheet */}
      <div className="flex items-center justify-between gap-4 md:hidden">
        <button
          type="button"
          onClick={() => setMobileFiltersOpen(true)}
          className="flex items-center gap-2 rounded-md border border-white/15 bg-[#141414] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white/30"
        >
          <span aria-hidden="true">☰</span> Filters
          {hasActiveFilters && <span className="h-2 w-2 rounded-full bg-[#E11D2E]" aria-hidden="true" />}
        </button>
        <p className="text-sm text-[#9AA0A8]">
          {filtered.length} {filtered.length === 1 ? "vehicle" : "vehicles"}
        </p>
      </div>

      <div className="mt-6 hidden items-center justify-between md:flex">
        <p className="text-sm text-[#9AA0A8]">
          {filtered.length} {filtered.length === 1 ? "vehicle" : "vehicles"} found
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={() => setFilters(EMPTY_FILTERS)}
            className="text-sm font-semibold text-[#9AA0A8] underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            Clear Filters
          </button>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((vehicle) => (
            <VehicleCard key={vehicle.slug} vehicle={vehicle} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-xl border border-white/10 bg-[#141414] px-6 py-16 text-center">
          <p className="font-['Oswald_Variable'] text-xl font-medium text-white">
            No vehicles match those filters
          </p>
          <p className="mt-2 text-sm text-[#9AA0A8]">
            Try widening your search — clear a filter or two and we&apos;ll show you what&apos;s close.
          </p>
          <button
            type="button"
            onClick={() => setFilters(EMPTY_FILTERS)}
            className="mt-5 rounded-md bg-[#E11D2E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C81826]"
          >
            Clear Filters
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
            className="absolute inset-0 bg-black/70"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Filter inventory"
            className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-2xl border-t border-white/10 bg-[#141414] p-5 pb-8"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-['Oswald_Variable'] text-lg font-medium text-white">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="rounded-md p-2 text-[#9AA0A8] transition-colors hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="mt-4">
              <InventoryFilters
                filters={filters}
                onChange={setFilters}
                makes={makes}
                bodyStyles={bodyStyles}
                priceRanges={quickSearch.priceRanges}
                years={years}
                layout="stacked"
              />
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setFilters(EMPTY_FILTERS)}
                className="flex-1 rounded-md border border-white/15 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/30"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 rounded-md bg-[#E11D2E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C81826]"
              >
                Show {filtered.length} {filtered.length === 1 ? "Vehicle" : "Vehicles"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
