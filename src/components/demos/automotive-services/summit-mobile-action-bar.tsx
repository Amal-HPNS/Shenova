interface SummitMobileActionBarProps {
  phoneDisplay: string;
  phoneHref: string;
  directionsHref: string;
  requestServiceHref: string;
}

/** Fixed bottom bar, mobile only — Call, Directions, and Request
 * Service are the three highest-intent actions for someone browsing an
 * automotive shop's site from a phone (often while already dealing
 * with a car problem), so all three stay reachable with one thumb
 * regardless of scroll position. Three items instead of the two used
 * by the contractors/restaurant demos' bars — the brief specifically
 * calls out Call/Directions/Request Service for a shop customers drive
 * to, unlike a contractor who travels to the customer. Height is
 * intentionally fixed (h-16) so callers can pad page content / offset
 * the SHENOVA badge by that same amount. */
export function SummitMobileActionBar({
  phoneDisplay,
  phoneHref,
  directionsHref,
  requestServiceHref,
}: SummitMobileActionBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex h-16 border-t border-[#DCE3E8] bg-[#F4F6F7]/95 backdrop-blur-lg md:hidden">
      <a
        href={phoneHref}
        aria-label={`Call ${phoneDisplay}`}
        className="flex flex-1 flex-col items-center justify-center gap-0.5 border-r border-[#DCE3E8] text-[11px] font-semibold text-[#16293F] transition-colors active:bg-[#E9EDEF]"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1Z"
            fill="currentColor"
          />
        </svg>
        Call
      </a>
      <a
        href={directionsHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get directions"
        className="flex flex-1 flex-col items-center justify-center gap-0.5 border-r border-[#DCE3E8] text-[11px] font-semibold text-[#16293F] transition-colors active:bg-[#E9EDEF]"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2C7.6 2 4 5.6 4 10c0 6 8 12 8 12s8-6 8-12c0-4.4-3.6-8-8-8Zm0 10.8a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6Z"
            fill="currentColor"
          />
        </svg>
        Directions
      </a>
      <a
        href={requestServiceHref}
        className="flex flex-1 items-center justify-center bg-[#D9822B] text-sm font-semibold text-white transition-colors active:bg-[#BF701E]"
      >
        Request Service
      </a>
    </div>
  );
}
