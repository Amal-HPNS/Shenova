import type { BarbersSalonsDemoContent } from "@/content/demos/barbers-salons-demo-types";
import { EditorialImage } from "@/components/demos/shared/editorial-image";

interface VisitSectionProps {
  visit: BarbersSalonsDemoContent["visit"];
}

/** Fictional address/hours/phone — see rowan-studio.ts, whose
 * addressLines note "(Demo studio — fictional)" so this never reads as
 * a real, unrelated business's real contact info. `social` is entirely
 * optional (omit any entry a real client doesn't use — see the type). */
export function VisitSection({ visit }: VisitSectionProps) {
  return (
    <section id="visit" className="scroll-mt-20 bg-[#FAF7F1] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E4D9C8] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#6B2737]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6B2737]" />
              {visit.eyebrow}
            </div>
            <h2 className="mt-6 text-balance font-['Newsreader_Variable'] text-3xl font-semibold tracking-tight text-[#241B16] sm:text-4xl">
              {visit.heading}
            </h2>

            <address className="mt-6 space-y-1 text-sm not-italic leading-relaxed text-[#6B5D4F]">
              {visit.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>

            <div className="mt-4 flex flex-col gap-1">
              <a href={visit.phoneHref} className="text-sm font-semibold text-[#241B16] transition-colors hover:text-[#6B2737]">
                {visit.phoneDisplay}
              </a>
              <a href={`mailto:${visit.email}`} className="text-sm text-[#6B5D4F] transition-colors hover:text-[#241B16]">
                {visit.email}
              </a>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={visit.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#6B2737] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#551E2B]"
              >
                Get Directions <span aria-hidden="true">→</span>
              </a>
              {visit.social?.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-md border border-[#E4D9C8] bg-white px-6 py-3 text-sm font-semibold text-[#241B16] transition-colors hover:border-[#8B6F47]"
                >
                  {s.label}
                </a>
              ))}
            </div>

            <div className="mt-10 overflow-hidden rounded-xl border border-[#E4D9C8]">
              <table className="w-full text-sm">
                <tbody className="divide-y divide-[#E4D9C8]">
                  {visit.hours.map((h) => (
                    <tr key={h.day} className="bg-white">
                      <th scope="row" className="px-4 py-2.5 text-left font-medium text-[#241B16]">
                        {h.day}
                      </th>
                      <td className="px-4 py-2.5 text-right text-[#6B5D4F]">{h.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <EditorialImage
            image={{
              src: "/demos/barbers-salons/rowan-studio/visit-storefront-exterior.jpg",
              alt: "Storefront exterior with black-framed windows and warm interior lighting visible through the glass",
              variant: "umber",
              seed: 20,
            }}
            aspect="4/5"
            className="lg:h-full"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>
      </div>
    </section>
  );
}
