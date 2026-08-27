interface MobileActionBarProps {
  phoneDisplay: string;
  phoneHref: string;
  propertiesHref: string;
  propertiesLabel: string;
}

/** Fixed bottom bar, mobile only — Call + View Properties are the two
 * highest-intent actions for someone browsing a real-estate site from a
 * phone, so they stay reachable with one thumb regardless of scroll
 * position. Same fixed-height pattern as the contractor and automotive
 * demos' mobile bars, so callers can offset the SHENOVA badge by the
 * same amount. */
export function MobileActionBar({
  phoneDisplay,
  phoneHref,
  propertiesHref,
  propertiesLabel,
}: MobileActionBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex h-16 border-t border-[#E2E0D8] bg-white/95 backdrop-blur-lg md:hidden">
      <a
        href={phoneHref}
        className="flex flex-1 items-center justify-center gap-2 border-r border-[#E2E0D8] text-sm font-semibold text-[#1E2321] transition-colors active:bg-[#F6F5F2]"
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
        href={propertiesHref}
        className="flex flex-1 items-center justify-center bg-[#1F5A4E] text-sm font-semibold text-white transition-colors active:bg-[#17453B]"
      >
        {propertiesLabel}
      </a>
    </div>
  );
}
