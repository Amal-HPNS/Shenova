"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import type { DealershipDemoContent } from "@/content/demos/dealership-demo-types";

interface QuickInventorySearchProps {
  quickSearch: DealershipDemoContent["quickSearch"];
  className?: string;
}

/** A real, wired-up search — submitting builds a query string
 * (make / bodyStyle / minPrice / maxPrice) and navigates to
 * /examples/automotive/dealership/inventory, which reads those same params as its
 * initial filter state. Nothing here is decorative; every control here
 * has a matching filter on the inventory page. */
export function QuickInventorySearch({ quickSearch, className = "" }: QuickInventorySearchProps) {
  const router = useRouter();
  const [make, setMake] = useState("");
  const [bodyStyle, setBodyStyle] = useState("");
  const [priceIndex, setPriceIndex] = useState("");
  const makeId = useId();
  const bodyStyleId = useId();
  const priceId = useId();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (make) params.set("make", make);
    if (bodyStyle) params.set("bodyStyle", bodyStyle);
    if (priceIndex !== "") {
      const range = quickSearch.priceRanges[Number(priceIndex)];
      if (range?.min !== undefined) params.set("minPrice", String(range.min));
      if (range?.max !== undefined) params.set("maxPrice", String(range.max));
    }
    const query = params.toString();
    router.push(`/examples/automotive/dealership/inventory${query ? `?${query}` : ""}`);
  }

  const selectClass =
    "w-full rounded-md border border-white/15 bg-[#0A0A0A] px-3 py-2.5 text-sm text-white outline-none transition-colors focus-visible:border-[#E11D2E] focus-visible:ring-1 focus-visible:ring-[#E11D2E]";
  const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#9AA0A8]";

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-2xl border border-white/10 bg-[#141414] p-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] sm:p-6 ${className}`}
    >
      <h2 className="font-['Oswald_Variable'] text-lg font-medium text-white">
        {quickSearch.heading}
      </h2>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor={makeId} className={labelClass}>
            Make
          </label>
          <select
            id={makeId}
            value={make}
            onChange={(e) => setMake(e.target.value)}
            className={selectClass}
          >
            <option value="">Any Make</option>
            {quickSearch.makes.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={bodyStyleId} className={labelClass}>
            Body Style
          </label>
          <select
            id={bodyStyleId}
            value={bodyStyle}
            onChange={(e) => setBodyStyle(e.target.value)}
            className={selectClass}
          >
            <option value="">Any Body Style</option>
            {quickSearch.bodyStyles.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={priceId} className={labelClass}>
            Price Range
          </label>
          <select
            id={priceId}
            value={priceIndex}
            onChange={(e) => setPriceIndex(e.target.value)}
            className={selectClass}
          >
            <option value="">Any Price</option>
            {quickSearch.priceRanges.map((range, i) => (
              <option key={range.label} value={i}>
                {range.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            className="w-full rounded-md bg-[#E11D2E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C81826]"
          >
            Search Inventory
          </button>
        </div>
      </div>
    </form>
  );
}
