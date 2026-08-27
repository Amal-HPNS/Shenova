import type { RestaurantDemoContent } from "@/content/demos/restaurant-demo-types";

interface RestaurantVisitProps {
  visit: RestaurantDemoContent["visit"];
}

export function RestaurantVisit({ visit }: RestaurantVisitProps) {
  return (
    <section id="visit" className="bg-[#FBF6EC] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e3d5b8] bg-[#F7F1E6] px-4 py-1.5 text-xs font-medium uppercase tracking-wide text-[#8a6a52]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A23E32]" />
              {visit.eyebrow}
            </div>
            <h2 className="mt-6 font-['Fraunces_Variable'] text-balance text-3xl italic leading-tight text-[#2c1d14] sm:text-4xl">
              {visit.heading}
            </h2>

            <div className="mt-8 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#8a6a52]">
                  Address
                </p>
                <address className="mt-1 not-italic leading-relaxed text-[#2c1d14]">
                  {visit.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#8a6a52]">
                  Phone
                </p>
                <a
                  href={visit.phoneHref}
                  className="mt-1 block text-[#2c1d14] transition-colors hover:text-[#A23E32]"
                >
                  {visit.phone}
                </a>
              </div>

              <a
                href={visit.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#2c1d14]/20 px-5 py-2.5 text-sm font-semibold text-[#2c1d14] transition-colors hover:bg-[#2c1d14] hover:text-[#F7F1E6]"
              >
                Get Directions
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M7 17 17 7M17 7H9M17 7v8"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-[#e3d5b8] bg-[#F7F1E6] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#8a6a52]">
              Hours
            </p>
            <dl className="mt-4 space-y-3">
              {visit.hours.map((row) => (
                <div
                  key={row.day}
                  className="flex items-baseline justify-between border-b border-[#e3d5b8] pb-3 text-sm last:border-0 last:pb-0"
                >
                  <dt className="font-medium text-[#2c1d14]">{row.day}</dt>
                  <dd className="text-[#5c4636]">{row.hours}</dd>
                </div>
              ))}
            </dl>

            <MapPlaceholder />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Stylized line-art stand-in for an embedded map — wiring up a real
 * one needs live coordinates and a maps API key, which is a natural
 * next step once this becomes a real client site, not something to
 * fake here. */
function MapPlaceholder() {
  return (
    <div
      role="img"
      aria-label="Stylized map placeholder"
      className="mt-6 flex h-32 items-center justify-center rounded-xl border border-dashed border-[#c9ae86] bg-[#EFE3CC]"
    >
      <svg width="120" height="60" viewBox="0 0 120 60" fill="none" aria-hidden="true">
        <path d="M4 44 L34 20 L54 36 L82 12 L116 30" stroke="#C9AE86" strokeWidth="2" fill="none" />
        <path d="M0 20 L46 20 M70 50 L120 50" stroke="#C9AE86" strokeWidth="2" strokeDasharray="3 4" />
        <circle cx="82" cy="12" r="5" fill="#A23E32" />
      </svg>
    </div>
  );
}
