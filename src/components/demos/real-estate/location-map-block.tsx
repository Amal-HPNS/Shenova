interface LocationMapBlockProps {
  address: string;
  neighborhood: string;
  neighborhoodDescription?: string;
}

/** A styled "location" treatment, deliberately NOT a real embedded map
 * — this demo makes no claim of live geocoding or a real map service.
 * The abstract line-grid suggests a map without pretending to be one;
 * the actual information (address + neighborhood context) is honest,
 * static text. */
export function LocationMapBlock({ address, neighborhood, neighborhoodDescription }: LocationMapBlockProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#E2E0D8] bg-[#F6F5F2]">
      <div className="relative h-40 overflow-hidden bg-[#EAE6DA]">
        <svg
          viewBox="0 0 400 160"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <pattern id="map-grid" width="26" height="26" patternUnits="userSpaceOnUse">
              <path d="M 26 0 L 0 0 0 26" fill="none" stroke="#C7C2AB" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="400" height="160" fill="url(#map-grid)" />
          <path d="M0 100 Q 100 60 200 90 T 400 70" fill="none" stroke="#1F5A4E" strokeWidth="2.5" opacity="0.35" />
        </svg>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1F5A4E] text-white shadow-[0_6px_16px_-4px_rgba(31,90,78,0.6)]">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 22s7-7.58 7-13a7 7 0 1 0-14 0c0 5.42 7 13 7 13Z"
                stroke="white"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="9" r="2.5" stroke="white" strokeWidth="2" />
            </svg>
          </span>
        </div>
      </div>
      <div className="p-5">
        <p className="text-sm font-semibold text-[#1E2321]">{address}</p>
        <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-[#8f9188]">{neighborhood}</p>
        {neighborhoodDescription && (
          <p className="mt-2 text-sm leading-relaxed text-[#5C655F]">{neighborhoodDescription}</p>
        )}
        <p className="mt-3 text-xs text-[#8f9188]">
          Illustrative location graphic — not a live or interactive map.
        </p>
      </div>
    </div>
  );
}
