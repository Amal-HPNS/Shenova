interface MobileActionBarProps {
  phoneDisplay: string;
  phoneHref: string;
  shopHref: string;
  shopLabel: string;
}

/** Fixed bottom bar, mobile only — Call + Shop Inventory are the two
 * highest-intent actions for someone browsing a dealership site from a
 * phone, so they stay reachable with one thumb regardless of scroll
 * position. Height is intentionally fixed (h-16) so callers can pad
 * page content / offset the SHENOVA badge by that same amount. */
export function MobileActionBar({
  phoneDisplay,
  phoneHref,
  shopHref,
  shopLabel,
}: MobileActionBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex h-16 border-t border-white/10 bg-[#0A0A0A]/95 backdrop-blur-lg md:hidden">
      <a
        href={phoneHref}
        className="flex flex-1 items-center justify-center gap-2 border-r border-white/10 text-sm font-semibold text-white transition-colors active:bg-white/5"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1Z"
            fill="currentColor"
          />
        </svg>
        {phoneDisplay}
      </a>
      <a
        href={shopHref}
        className="flex flex-1 items-center justify-center bg-[#E11D2E] text-sm font-semibold text-white transition-colors active:bg-[#C81826]"
      >
        {shopLabel}
      </a>
    </div>
  );
}
