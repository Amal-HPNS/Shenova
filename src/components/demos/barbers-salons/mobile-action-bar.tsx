interface MobileActionBarProps {
  phoneDisplay: string;
  phoneHref: string;
  bookHref: string;
  bookLabel: string;
}

/** Fixed bottom bar, mobile only — Call + Book Now are the two
 * highest-intent actions for someone landing on a salon/barber site
 * from Instagram, TikTok, Google Maps, or Yelp, so they stay reachable
 * with one thumb regardless of scroll position. Same fixed-height
 * pattern as the real-estate demo's mobile bar, so callers can offset
 * the SHENOVA badge by the same amount. */
export function MobileActionBar({ phoneDisplay, phoneHref, bookHref, bookLabel }: MobileActionBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex h-16 border-t border-[#E4D9C8] bg-[#FAF7F1]/95 backdrop-blur-lg md:hidden">
      <a
        href={phoneHref}
        className="flex flex-1 items-center justify-center gap-2 border-r border-[#E4D9C8] text-sm font-semibold text-[#241B16] transition-colors active:bg-[#F0E8DA]"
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
        href={bookHref}
        className="flex flex-1 items-center justify-center bg-[#6B2737] text-sm font-semibold text-white transition-colors active:bg-[#551E2B]"
      >
        {bookLabel}
      </a>
    </div>
  );
}
