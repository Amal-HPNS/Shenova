import type { BarbersSalonsDemoContent } from "@/content/demos/barbers-salons-demo-types";

interface BookingBandSectionProps {
  bookingBand: BarbersSalonsDemoContent["bookingBand"];
}

/** A short, high-contrast mid-page band whose only job is to get
 * someone into the booking flow — a second chance at the hero's CTA
 * once a visitor has scrolled past it, positioned right after pricing
 * (the moment someone has just seen a price they like). */
export function BookingBandSection({ bookingBand }: BookingBandSectionProps) {
  return (
    <section className="bg-[#F0E8DA] py-14 sm:py-16">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E4D9C8] bg-[#FAF7F1] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#6B2737]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6B2737]" />
            {bookingBand.eyebrow}
          </div>
          <h2 className="mt-4 text-balance font-['Newsreader_Variable'] text-2xl font-semibold tracking-tight text-[#241B16] sm:text-3xl">
            {bookingBand.heading}
          </h2>
          <p className="mt-3 max-w-md text-pretty leading-relaxed text-[#6B5D4F]">{bookingBand.body}</p>
        </div>

        <a
          href={bookingBand.cta.href}
          className="inline-flex shrink-0 items-center justify-center rounded-md bg-[#6B2737] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#551E2B]"
        >
          {bookingBand.cta.label}
        </a>
      </div>
    </section>
  );
}
