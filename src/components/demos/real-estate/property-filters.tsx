export interface PropertyFilterState {
  location: string;
  propertyType: string;
  priceIndex: string;
  minBeds: string;
  minBaths: string;
}

export const EMPTY_FILTERS: PropertyFilterState = {
  location: "",
  propertyType: "",
  priceIndex: "",
  minBeds: "",
  minBaths: "",
};

const BEDS_OPTIONS = ["1", "2", "3", "4", "5"];
const BATHS_OPTIONS = ["1", "2", "3", "4"];

interface PropertyFiltersProps {
  filters: PropertyFilterState;
  onChange: (next: PropertyFilterState) => void;
  locations: string[];
  propertyTypes: string[];
  priceRanges: { label: string; min?: number; max?: number }[];
  /** Renders a denser, stacked layout for the mobile sheet vs. the desktop bar. */
  layout?: "bar" | "stacked";
}

const selectClass =
  "w-full rounded-md border border-[#E2E0D8] bg-white px-3 py-2.5 text-sm text-[#1E2321] outline-none transition-colors focus-visible:border-[#1F5A4E] focus-visible:ring-1 focus-visible:ring-[#1F5A4E]";
const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#5C655F]";

/** The actual filter fields — no state of its own, purely controlled.
 * Shared between the always-visible desktop bar and the mobile filter
 * sheet so the two never drift out of sync, same reasoning as the
 * automotive demo's InventoryFilters. */
export function PropertyFilters({
  filters,
  onChange,
  locations,
  propertyTypes,
  priceRanges,
  layout = "bar",
}: PropertyFiltersProps) {
  const set = (patch: Partial<PropertyFilterState>) => onChange({ ...filters, ...patch });

  const fields = (
    <>
      <div>
        <label className={labelClass}>Location</label>
        <select value={filters.location} onChange={(e) => set({ location: e.target.value })} className={selectClass}>
          <option value="">Any Location</option>
          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>Property Type</label>
        <select value={filters.propertyType} onChange={(e) => set({ propertyType: e.target.value })} className={selectClass}>
          <option value="">Any Type</option>
          {propertyTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>Price</label>
        <select value={filters.priceIndex} onChange={(e) => set({ priceIndex: e.target.value })} className={selectClass}>
          <option value="">Any Price</option>
          {priceRanges.map((range, i) => (
            <option key={range.label} value={i}>
              {range.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>Beds</label>
        <select value={filters.minBeds} onChange={(e) => set({ minBeds: e.target.value })} className={selectClass}>
          <option value="">Any Beds</option>
          {BEDS_OPTIONS.map((b) => (
            <option key={b} value={b}>
              {b}+
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>Baths</label>
        <select value={filters.minBaths} onChange={(e) => set({ minBaths: e.target.value })} className={selectClass}>
          <option value="">Any Baths</option>
          {BATHS_OPTIONS.map((b) => (
            <option key={b} value={b}>
              {b}+
            </option>
          ))}
        </select>
      </div>
    </>
  );

  if (layout === "stacked") {
    return <div className="space-y-4">{fields}</div>;
  }

  return <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">{fields}</div>;
}
