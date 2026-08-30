/**
 * Deliberately small and secondary — see the homepage-simplification
 * report for why the old full-size "Website Care" section was
 * removed. This callout must never visually compete with the three
 * website packages above it; it's an optional add-on, not a fourth
 * package.
 */
export function WebsiteCareCallout() {
  return (
    <div
      id="care"
      className="mx-auto mt-10 max-w-2xl scroll-mt-24 rounded-2xl border border-border bg-surface/60 px-6 py-6 sm:mt-12 sm:px-8"
    >
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center sm:gap-6">
        <div>
          <p className="text-sm font-bold text-ink">
            Website Care{" "}
            <span className="font-normal text-ink-muted">— $15/month, optional</span>
          </p>
          <p className="mt-1.5 max-w-md text-pretty text-sm leading-relaxed text-ink-muted">
            Ongoing updates to your site after launch — content, photos, and
            small changes, handled by SHENOVA.
          </p>
        </div>
      </div>
      <p className="mt-4 text-xs text-ink-muted">
        Not required to own your one-time website — Website Care is a
        separate, optional add-on.
      </p>
    </div>
  );
}
