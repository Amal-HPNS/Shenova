"use client";

import { useId, useState } from "react";
import type { DealershipDemoContent } from "@/content/demos/dealership-demo-types";

interface TradeInSectionProps {
  tradeIn: DealershipDemoContent["tradeIn"];
}

const inputClass =
  "w-full rounded-md border border-white/15 bg-[#0A0A0A] px-3 py-2.5 text-sm text-white outline-none transition-colors focus-visible:border-[#E11D2E] focus-visible:ring-1 focus-visible:ring-[#E11D2E]";
const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#9AA0A8]";

const currentYear = new Date().getFullYear();

export function TradeInSection({ tradeIn }: TradeInSectionProps) {
  const [submitted, setSubmitted] = useState(false);
  const yearId = useId();
  const makeId = useId();
  const modelId = useId();
  const mileageId = useId();
  const conditionId = useId();

  return (
    <section id="trade-in" className="bg-[#0A0A0A] py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#141414] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#9AA0A8]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E]" />
            {tradeIn.eyebrow}
          </div>
          <h2 className="mt-6 font-['Oswald_Variable'] text-balance text-3xl font-semibold uppercase leading-tight text-white sm:text-4xl">
            {tradeIn.heading}
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-[#9AA0A8]">{tradeIn.body}</p>
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-[#141414] p-6 sm:p-8">
          {submitted ? (
            <div role="status" className="py-4 text-center">
              <h3 className="font-['Oswald_Variable'] text-xl font-medium text-white">
                {tradeIn.confirmationHeading}
              </h3>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#9AA0A8]">
                {tradeIn.confirmationBody}
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-5 inline-flex items-center rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Start Over
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={yearId} className={labelClass}>
                    Year
                  </label>
                  <select id={yearId} required className={inputClass} defaultValue="">
                    <option value="" disabled>
                      Select year
                    </option>
                    {Array.from({ length: 25 }, (_, i) => currentYear - i).map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor={conditionId} className={labelClass}>
                    Condition
                  </label>
                  <select id={conditionId} required className={inputClass} defaultValue="">
                    <option value="" disabled>
                      Select condition
                    </option>
                    {tradeIn.conditionOptions.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor={makeId} className={labelClass}>
                    Make
                  </label>
                  <input id={makeId} type="text" required className={inputClass} placeholder="e.g. Honda" />
                </div>
                <div>
                  <label htmlFor={modelId} className={labelClass}>
                    Model
                  </label>
                  <input id={modelId} type="text" required className={inputClass} placeholder="e.g. Accord" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor={mileageId} className={labelClass}>
                    Mileage
                  </label>
                  <input
                    id={mileageId}
                    type="number"
                    min={0}
                    required
                    className={inputClass}
                    placeholder="e.g. 45000"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 w-full rounded-md bg-[#E11D2E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C81826] sm:w-auto"
              >
                {tradeIn.submitLabel}
              </button>

              <p className="mt-3 text-xs leading-relaxed text-[#6B7078]">{tradeIn.disclaimer}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
