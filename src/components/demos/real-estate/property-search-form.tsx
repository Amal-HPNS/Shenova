"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import type { RealEstateDemoContent } from "@/content/demos/real-estate-demo-types";

interface PropertySearchFormProps {
  search: RealEstateDemoContent["hero"]["search"];
  className?: string;
}

/** The hero's embedded search — a real, wired control, not decorative.
 * Submitting builds a query string (location / propertyType / minPrice /
 * maxPrice) and navigates to /examples/real-estate/properties, which
 * reads those same params as its initial filter state — identical
 * wiring to the automotive demo's QuickInventorySearch → InventoryBrowser
 * handoff. */
export function PropertySearchForm({ search, className = "" }: PropertySearchFormProps) {
  const router = useRouter();
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [priceIndex, setPriceIndex] = useState("");
  const locationId = useId();
  const typeId = useId();
  const priceId = useId();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (propertyType) params.set("propertyType", propertyType);
    if (priceIndex !== "") {
      const range = search.priceRanges[Number(priceIndex)];
      if (range?.min !== undefined) params.set("minPrice", String(range.min));
      if (range?.max !== undefined) params.set("maxPrice", String(range.max));
    }
    const query = params.toString();
    router.push(`/examples/real-estate/properties${query ? `?${query}` : ""}`);
  }

  const selectClass =
    "w-full rounded-md border border-[#E2E0D8] bg-white px-3 py-2.5 text-sm text-[#1E2321] outline-none transition-colors focus-visible:border-[#1F5A4E] focus-visible:ring-1 focus-visible:ring-[#1F5A4E]";
  const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#5C655F]";

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-2xl border border-[#E2E0D8] bg-white p-5 shadow-[0_30px_80px_-30px_rgba(20,30,25,0.35)] sm:p-6 ${className}`}
    >
      <h2 className="text-lg font-semibold text-[#1E2321]">{search.heading}</h2>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor={locationId} className={labelClass}>
            Location
          </label>
          <select id={locationId} value={location} onChange={(e) => setLocation(e.target.value)} className={selectClass}>
            <option value="">Anywhere in Fairhaven</option>
            {search.locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={typeId} className={labelClass}>
            Property Type
          </label>
          <select id={typeId} value={propertyType} onChange={(e) => setPropertyType(e.target.value)} className={selectClass}>
            <option value="">Any Type</option>
            {search.propertyTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={priceId} className={labelClass}>
            Price Range
          </label>
          <select id={priceId} value={priceIndex} onChange={(e) => setPriceIndex(e.target.value)} className={selectClass}>
            <option value="">Any Price</option>
            {search.priceRanges.map((range, i) => (
              <option key={range.label} value={i}>
                {range.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            className="w-full rounded-md bg-[#1F5A4E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#17453B]"
          >
            {search.submitLabel}
          </button>
        </div>
      </div>
    </form>
  );
}
