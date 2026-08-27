export interface InventoryFilterState {
  make: string;
  bodyStyle: string;
  priceIndex: string;
  minYear: string;
  maxMileage: string;
}

export const EMPTY_FILTERS: InventoryFilterState = {
  make: "",
  bodyStyle: "",
  priceIndex: "",
  minYear: "",
  maxMileage: "",
};

const MILEAGE_OPTIONS = [
  { label: "Under 15,000 mi", value: "15000" },
  { label: "Under 25,000 mi", value: "25000" },
  { label: "Under 40,000 mi", value: "40000" },
  { label: "Under 50,000 mi", value: "50000" },
];

interface InventoryFiltersProps {
  filters: InventoryFilterState;
  onChange: (next: InventoryFilterState) => void;
  makes: string[];
  bodyStyles: string[];
  priceRanges: { label: string; min?: number; max?: number }[];
  years: number[];
  /** Renders a denser, stacked layout for the mobile sheet vs. the desktop bar. */
  layout?: "bar" | "stacked";
}

const selectClass =
  "w-full rounded-md border border-white/15 bg-[#0A0A0A] px-3 py-2.5 text-sm text-white outline-none transition-colors focus-visible:border-[#E11D2E] focus-visible:ring-1 focus-visible:ring-[#E11D2E]";
const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#9AA0A8]";

/** The actual filter fields — no state of its own, purely controlled.
 * Shared between the always-visible desktop bar and the mobile filter
 * sheet so the two never drift out of sync with each other. */
export function InventoryFilters({
  filters,
  onChange,
  makes,
  bodyStyles,
  priceRanges,
  years,
  layout = "bar",
}: InventoryFiltersProps) {
  const set = (patch: Partial<InventoryFilterState>) => onChange({ ...filters, ...patch });

  const fields = (
    <>
      <div>
        <label className={labelClass}>Make</label>
        <select
          value={filters.make}
          onChange={(e) => set({ make: e.target.value })}
          className={selectClass}
        >
          <option value="">Any Make</option>
          {makes.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>Body Style</label>
        <select
          value={filters.bodyStyle}
          onChange={(e) => set({ bodyStyle: e.target.value })}
          className={selectClass}
        >
          <option value="">Any Body Style</option>
          {bodyStyles.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>Price</label>
        <select
          value={filters.priceIndex}
          onChange={(e) => set({ priceIndex: e.target.value })}
          className={selectClass}
        >
          <option value="">Any Price</option>
          {priceRanges.map((range, i) => (
            <option key={range.label} value={i}>
              {range.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>Year</label>
        <select
          value={filters.minYear}
          onChange={(e) => set({ minYear: e.target.value })}
          className={selectClass}
        >
          <option value="">Any Year</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}+
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>Mileage</label>
        <select
          value={filters.maxMileage}
          onChange={(e) => set({ maxMileage: e.target.value })}
          className={selectClass}
        >
          <option value="">Any Mileage</option>
          {MILEAGE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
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
