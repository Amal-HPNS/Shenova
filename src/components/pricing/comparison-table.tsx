import { PRICING_CONFIG } from "@/lib/pricing";
import {
  COMPARISON_FOOTNOTES,
  COMPARISON_GROUPS,
  type ComparisonRow,
} from "./data";
import { CheckIcon, DashIcon } from "./icons";

/**
 * Real semantic <table> markup (not a div grid pretending to be one)
 * wrapped in a horizontally-scrolling container, with the feature-name
 * column pinned via `sticky left-0` — this is the "horizontally
 * scrollable accessible comparison" option from the brief. Chosen over
 * a mobile-only accordion rebuild because a real <table> keeps proper
 * row/column semantics for screen readers everywhere (no duplicate
 * markup tree to maintain for mobile vs desktop), and sticky-left
 * keeps the visitor oriented ("what feature am I looking at") while
 * swiping through Starter/Business/Max on a narrow screen. Type stays
 * full-size at every breakpoint — the page scrolls sideways instead of
 * shrinking text, per the brief's explicit "no tiny unreadable text"
 * requirement.
 */
function Cell({ value }: { value: boolean | string }) {
  if (value === true) {
    return (
      <span className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
        <CheckIcon className="h-3.5 w-3.5" />
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="mx-auto flex h-6 w-6 items-center justify-center text-ink-muted/50">
        <DashIcon />
      </span>
    );
  }
  return <span className="text-sm font-semibold text-ink">{value}</span>;
}

function Row({ row }: { row: ComparisonRow }) {
  return (
    <tr className="border-b border-border last:border-b-0">
      <th
        scope="row"
        className="sticky left-0 z-10 bg-surface px-4 py-3.5 text-left text-sm font-medium text-ink sm:px-6"
      >
        {row.label}
        {row.note && (
          <sup className="ml-0.5 text-[10px] font-semibold text-primary">*</sup>
        )}
      </th>
      <td className="px-4 py-3.5 text-center sm:px-6">
        <Cell value={row.starter} />
      </td>
      <td className="bg-primary/[0.04] px-4 py-3.5 text-center sm:px-6">
        <Cell value={row.business} />
      </td>
      <td className="px-4 py-3.5 text-center sm:px-6">
        <Cell value={row.max} />
      </td>
    </tr>
  );
}

export function ComparisonTable() {
  const usedNotes = new Set<string>();
  COMPARISON_GROUPS.forEach((g) => g.rows.forEach((r) => r.note && usedNotes.add(r.note)));

  return (
    <div className="mx-auto mt-16 max-w-5xl sm:mt-20">
      <div className="text-center">
        <h3 className="text-balance text-2xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-3xl">
          Compare everything.
        </h3>
        <p className="mx-auto mt-3 max-w-lg text-pretty text-sm leading-relaxed text-ink-muted">
          The full picture for anyone who wants to see exactly what&apos;s
          included at each tier.
        </p>
      </div>

      <p className="mt-6 text-center text-xs text-ink-muted sm:hidden">
        Swipe sideways to compare →
      </p>

      <div className="mt-4 overflow-x-auto rounded-2xl border border-border sm:mt-6">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-border">
              <th
                scope="col"
                className="sticky left-0 z-10 bg-surface px-4 py-4 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted sm:px-6"
              >
                Feature
              </th>
              <th
                scope="col"
                className="px-4 py-4 text-center text-sm font-bold text-ink sm:px-6"
              >
                {PRICING_CONFIG.starter.name}
              </th>
              <th
                scope="col"
                className="bg-primary/[0.06] px-4 py-4 text-center text-sm font-bold text-primary sm:px-6"
              >
                {PRICING_CONFIG.business.name}
              </th>
              <th
                scope="col"
                className="px-4 py-4 text-center text-sm font-bold text-ink sm:px-6"
              >
                {PRICING_CONFIG.max.name}
              </th>
            </tr>
          </thead>
          {COMPARISON_GROUPS.map((group) => (
            <tbody key={group.title}>
              <tr className="border-b border-border bg-background/60">
                <th
                  colSpan={4}
                  scope="colgroup"
                  className="sticky left-0 z-10 bg-background/60 px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted sm:px-6"
                >
                  {group.title}
                </th>
              </tr>
              {group.rows.map((row) => (
                <Row key={row.label} row={row} />
              ))}
            </tbody>
          ))}
        </table>
      </div>

      {usedNotes.size > 0 && (
        <div className="mx-auto mt-6 max-w-3xl space-y-1.5">
          {Array.from(usedNotes).map((key) => (
            <p key={key} className="text-pretty text-xs leading-relaxed text-ink-muted">
              <sup className="mr-0.5 font-semibold text-primary">*</sup>
              {COMPARISON_FOOTNOTES[key]}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
