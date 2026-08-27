import type { AutomotiveServiceDemoContent } from "@/content/demos/automotive-service-demo-types";

interface VisitSectionProps {
  visit: AutomotiveServiceDemoContent["visit"];
  directionsHref: string;
}

/** Hours + location + directions + phone in one scannable block — a
 * repair shop is a fixed place customers drive to (unlike Stone
 * Ridge's contractors, who travel to the customer), so this demo gets
 * its own dedicated homepage section for this instead of folding hours
 * into the footer alone. No embedded map (no real address to plot,
 * and no third-party map script for a demo) — the "Get Directions"
 * link instead opens the fictional address in Google Maps, same as a
 * real client site would, just pointed at demo content. */
export function VisitSection({ visit, directionsHref }: VisitSectionProps) {
  return (
    <section id="visit" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE3E8] bg-[#F4F6F7] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#1F3A5C]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1F3A5C]" />
              Hours &amp; Location
            </div>
            <h2 className="mt-6 font-['Space_Grotesk_Variable'] text-balance text-3xl font-bold tracking-tight text-[#16293F] sm:text-4xl">
              Visit the shop
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-[#55697A]">{visit.areaNote}</p>

            <address className="mt-6 space-y-1 text-sm not-italic leading-relaxed text-[#16293F]">
              {visit.addressLines.map((line) => (
                <span key={line} className="block font-medium">
                  {line}
                </span>
              ))}
            </address>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1F3A5C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#16293F]"
              >
                Get Directions
              </a>
              <a
                href={visit.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#C7D1D8] px-5 py-2.5 text-sm font-semibold text-[#16293F] transition-colors hover:bg-[#F4F6F7]"
              >
                Call {visit.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-[#DCE3E8] bg-[#F4F6F7] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#8493A1]">Hours</p>
            <dl className="mt-4 divide-y divide-[#DCE3E8]">
              {visit.hours.map((row) => (
                <div key={row.day} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                  <dt className="text-sm font-medium text-[#16293F]">{row.day}</dt>
                  <dd className="text-sm text-[#55697A]">{row.hours}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
