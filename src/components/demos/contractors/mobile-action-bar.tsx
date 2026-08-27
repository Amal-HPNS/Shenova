interface MobileActionBarProps {
  phoneDisplay: string;
  phoneHref: string;
  quoteHref: string;
  quoteLabel: string;
}

/** Fixed bottom bar, mobile only — Call + Get a Quote are the two
 * highest-intent actions for someone browsing a contractor site from a
 * phone, so they stay reachable with one thumb regardless of scroll
 * position. Height is intentionally fixed (h-16) so callers can pad
 * page content / offset the SHENOVA badge by that same amount — same
 * pattern as the automotive demo's Call/Shop bar. */
export function MobileActionBar({
  phoneDisplay,
  phoneHref,
  quoteHref,
  quoteLabel,
}: MobileActionBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex h-16 border-t border-[#E4E0D3] bg-[#FAFAF9]/95 backdrop-blur-lg md:hidden">
      <a
        href={phoneHref}
        className="flex flex-1 items-center justify-center gap-2 border-r border-[#E4E0D3] text-sm font-semibold text-[#2B2B28] transition-colors active:bg-[#F1ECDF]"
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
        href={quoteHref}
        className="flex flex-1 items-center justify-center bg-[#7C6A4D] text-sm font-semibold text-white transition-colors active:bg-[#675940]"
      >
        {quoteLabel}
      </a>
    </div>
  );
}
