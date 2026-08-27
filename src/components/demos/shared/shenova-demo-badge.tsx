import Link from "next/link";

interface ShenovaDemoBadgeProps {
  label: string;
  ctaLabel: string;
  ctaHref: string;
  homeHref: string;
  /** Bottom offset on mobile only (sm: and up always use bottom-6) —
   * override when a demo has its own fixed mobile bottom bar (e.g. the
   * automotive demo's call/shop bar) so the two don't overlap. Defaults
   * to the badge's original spacing. */
  mobileBottomClassName?: string;
}

/**
 * The one piece of SHENOVA chrome allowed inside an industry demo.
 * Deliberately styled in SHENOVA's own dark/navy system (not the
 * demo's brand colors) so it reads as a small tool overlaid on the
 * page rather than part of the restaurant's own branding — the same
 * reasoning the brief gave for keeping the demo's identity separate
 * from SHENOVA's. Shared across every future demo in the library, not
 * restaurant-specific, so it lives under demos/shared rather than
 * demos/restaurant.
 */
export function ShenovaDemoBadge({
  label,
  ctaLabel,
  ctaHref,
  homeHref,
  mobileBottomClassName = "bottom-4",
}: ShenovaDemoBadgeProps) {
  return (
    <div className={`fixed right-4 z-50 sm:bottom-6 sm:right-6 ${mobileBottomClassName}`}>
      <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#081426]/95 py-1.5 pl-1.5 pr-3 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] backdrop-blur sm:gap-3 sm:py-2 sm:pl-2 sm:pr-4">
        {/* 44px is the minimum comfortable touch target — this icon's
         * visual glyph is smaller, but the tappable area itself isn't. */}
        <Link
          href={homeHref}
          aria-label="Back to SHENOVA"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/5 transition-colors hover:bg-white/10"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M11 3.5 3.5 9.8V20a1 1 0 0 0 1 1H9v-6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6h4.5a1 1 0 0 0 1-1V9.8L12 3.5a1 1 0 0 0-1 0Z"
              fill="#f8fafc"
            />
          </svg>
        </Link>
        <div className="hidden flex-col leading-tight sm:flex">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-[#a8b3c7]">
            {label}
          </span>
          <Link
            href={ctaHref}
            className="text-xs font-semibold text-white transition-colors hover:text-[#4c6ff8]"
          >
            {ctaLabel}
          </Link>
        </div>
        <Link
          href={ctaHref}
          className="flex min-h-11 items-center text-xs font-semibold text-white transition-colors hover:text-[#4c6ff8] sm:hidden"
        >
          {ctaLabel}
        </Link>
      </div>
    </div>
  );
}
