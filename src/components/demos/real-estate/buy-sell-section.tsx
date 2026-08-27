import type { RealEstateDemoContent } from "@/content/demos/real-estate-demo-types";
import { HomeValueForm } from "./home-value-form";

interface BuySellSectionProps {
  buySell: RealEstateDemoContent["buySell"];
}

/** Two clear, equally-weighted pathways rather than one generic
 * "Contact" catch-all — see the project's buyer/seller conversion
 * requirement. Each column gets its own scroll-anchor id so the nav's
 * "Buy" and "Sell" links land on the right half of this section. */
export function BuySellSection({ buySell }: BuySellSectionProps) {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E0D8] bg-[#F6F5F2] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#1F5A4E]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1F5A4E]" />
            {buySell.eyebrow}
          </div>
          <h2 className="mt-6 text-balance text-3xl font-bold tracking-tight text-[#1E2321] sm:text-4xl">
            {buySell.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-[#5C655F]">{buySell.body}</p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div id="buy" className="scroll-mt-24 rounded-2xl border border-[#E2E0D8] bg-[#F6F5F2] p-6 sm:p-8">
            <h3 className="text-2xl font-bold text-[#1E2321]">{buySell.buy.heading}</h3>
            <p className="mt-3 text-pretty leading-relaxed text-[#5C655F]">{buySell.buy.body}</p>
            <ul className="mt-5 space-y-2.5">
              {buySell.buy.bullets.map((b) => (
                <li key={b} className="flex items-center gap-3 text-sm font-medium text-[#1E2321]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" stroke="#1F5A4E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <a
              href={buySell.buy.cta.href}
              className="mt-6 inline-flex items-center justify-center rounded-md bg-[#1F5A4E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#17453B]"
            >
              {buySell.buy.cta.label}
            </a>
          </div>

          <div id="sell" className="scroll-mt-24 rounded-2xl border border-[#E2E0D8] bg-[#F6F5F2] p-6 sm:p-8">
            <h3 className="text-2xl font-bold text-[#1E2321]">{buySell.sell.heading}</h3>
            <p className="mt-3 text-pretty leading-relaxed text-[#5C655F]">{buySell.sell.body}</p>
            <ul className="mt-5 space-y-2.5">
              {buySell.sell.bullets.map((b) => (
                <li key={b} className="flex items-center gap-3 text-sm font-medium text-[#1E2321]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" stroke="#1F5A4E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <a
              href={buySell.sell.cta.href}
              className="mt-6 inline-flex items-center justify-center rounded-md border border-[#1F5A4E] px-6 py-3 text-sm font-semibold text-[#1F5A4E] transition-colors hover:bg-[#1F5A4E]/5"
            >
              {buySell.sell.cta.label}
            </a>

            <HomeValueForm homeValue={buySell.homeValue} />
          </div>
        </div>
      </div>
    </section>
  );
}
