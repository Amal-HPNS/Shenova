import type { ReactNode } from "react";

/**
 * A reusable "premium website mockup" frame — browser chrome around
 * arbitrary content. Used in the hero now; the portfolio section will
 * reuse this for project placeholders.
 */
export function BrowserMockup({
  children,
  url = "yourbusiness.com",
  className = "",
  noPadding = false,
}: {
  children: ReactNode;
  url?: string;
  className?: string;
  /** Skip the default content padding — for previews that should bleed
   * edge-to-edge like a real page instead of sitting in a padded card. */
  noPadding?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_40px_100px_-30px_rgba(0,0,0,0.7)] ${className}`}
    >
      <div className="flex items-center gap-1.5 border-b border-border bg-surface px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-ink-muted/25" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink-muted/25" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink-muted/25" />
        <div className="ml-3 flex-1 truncate rounded-md bg-background/60 px-3 py-1 text-[11px] text-ink-muted/70">
          {url}
        </div>
      </div>
      {noPadding ? children : <div className="p-4 sm:p-6">{children}</div>}
    </div>
  );
}
