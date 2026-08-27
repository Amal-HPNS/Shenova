import type { DealershipDemoContent } from "@/content/demos/dealership-demo-types";

interface VisitSectionProps {
  visit: DealershipDemoContent["visit"];
}

export function VisitSection({ visit }: VisitSectionProps) {
  return (
    <section id="visit" className="bg-[#0A0A0A] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#141414] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#9AA0A8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E]" />
              {visit.eyebrow}
            </div>
            <h2 className="mt-6 font-['Oswald_Variable'] text-balance text-3xl font-semibold uppercase leading-tight text-white sm:text-4xl">
              {visit.heading}
            </h2>

            <div className="mt-8 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#9AA0A8]">
                  Address
                </p>
                <address className="mt-1 not-italic leading-relaxed text-white">
                  {visit.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#9AA0A8]">
                  Phone
                </p>
                <a
                  href={visit.phoneHref}
                  className="mt-1 block text-white transition-colors hover:text-[#E11D2E]"
                >
                  {visit.phoneDisplay}
                </a>
              </div>

              <a
                href={visit.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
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

          <div className="rounded-2xl border border-white/10 bg-[#141414] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#9AA0A8]">Hours</p>
            <dl className="mt-4 space-y-3">
              {visit.hours.map((row) => (
                <div
                  key={row.day}
                  className="flex items-baseline justify-between border-b border-white/10 pb-3 text-sm last:border-0 last:pb-0"
                >
                  <dt className="font-medium text-white">{row.day}</dt>
                  <dd className="text-[#9AA0A8]">{row.hours}</dd>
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
      className="mt-6 flex h-32 items-center justify-center rounded-xl border border-dashed border-white/15 bg-[#0A0A0A]"
    >
      <svg width="120" height="60" viewBox="0 0 120 60" fill="none" aria-hidden="true">
        <path d="M4 44 L34 20 L54 36 L82 12 L116 30" stroke="#4A4A4A" strokeWidth="2" fill="none" />
        <path d="M0 20 L46 20 M70 50 L120 50" stroke="#4A4A4A" strokeWidth="2" strokeDasharray="3 4" />
        <circle cx="82" cy="12" r="5" fill="#E11D2E" />
      </svg>
    </div>
  );
}
