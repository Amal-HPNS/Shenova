"use client";

import { useId, useState, type FormEvent } from "react";
import type { RealEstateDemoContent } from "@/content/demos/real-estate-demo-types";

interface HomeValueFormProps {
  homeValue: RealEstateDemoContent["buySell"]["homeValue"];
}

const inputClass =
  "w-full rounded-md border border-[#E2E0D8] bg-white px-3 py-2.5 text-sm text-[#1E2321] outline-none transition-colors focus-visible:border-[#1F5A4E] focus-visible:ring-1 focus-visible:ring-[#1F5A4E]";
const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#5C655F]";

/** The honest "What's My Home Worth?" flow. Deliberately NOT an
 * automated instant-value calculator — it collects a request, then the
 * confirmation panel explicitly says so and names what a real
 * implementation could connect to (an agent review, a CMA workflow, a
 * property-data service), matching the project's seller-experience
 * honesty requirement. Same submit → role="status" confirmation →
 * "Start Over" pattern as every other demo form in the library. Starts
 * collapsed behind a button so it doesn't visually compete with the
 * Buy/Sell copy above it; expands inline on click. */
export function HomeValueForm({ homeValue }: HomeValueFormProps) {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [timeline, setTimeline] = useState(homeValue.timelineOptions[0] ?? "");
  const formId = useId();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  function reset() {
    setSubmitted(false);
    setTimeline(homeValue.timelineOptions[0] ?? "");
  }

  if (!open) {
    return (
      <div className="mt-6 rounded-xl border border-dashed border-[#c7c2ab] bg-white/60 p-5">
        <p className="text-sm font-semibold text-[#1E2321]">{homeValue.heading}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-[#5C655F]">{homeValue.body}</p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-4 inline-flex items-center justify-center rounded-md border border-[#1F5A4E] px-5 py-2.5 text-sm font-semibold text-[#1F5A4E] transition-colors hover:bg-[#1F5A4E]/5"
        >
          {homeValue.heading}
        </button>
      </div>
    );
  }

  return (
    <div className="mt-6 rounded-xl border border-[#E2E0D8] bg-white p-5 sm:p-6">
      {submitted ? (
        <div role="status" className="py-2 text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#1F5A4E] bg-[#1F5A4E]/10">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <polyline points="20 6 9 17 4 12" stroke="#1F5A4E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h3 className="mt-3 text-lg font-bold text-[#1E2321]">{homeValue.confirmationHeading}</h3>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[#5C655F]">{homeValue.confirmationBody}</p>
          <button
            type="button"
            onClick={reset}
            className="mt-4 inline-flex items-center rounded-md border border-[#E2E0D8] px-4 py-2 text-sm font-semibold text-[#1E2321] transition-colors hover:bg-[#F6F5F2]"
          >
            Start Over
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <p className="text-sm font-semibold text-[#1E2321]">{homeValue.heading}</p>
          <p className="mt-1 text-sm leading-relaxed text-[#5C655F]">{homeValue.body}</p>

          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor={`${formId}-address`} className={labelClass}>
                {homeValue.addressLabel}
              </label>
              <input id={`${formId}-address`} type="text" required className={inputClass} placeholder="Street address" />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`${formId}-timeline`} className={labelClass}>
                  {homeValue.timelineLabel}
                </label>
                <select
                  id={`${formId}-timeline`}
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className={inputClass}
                >
                  {homeValue.timelineOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor={`${formId}-email`} className={labelClass}>
                  Email
                </label>
                <input id={`${formId}-email`} type="email" required className={inputClass} placeholder="you@example.com" />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="mt-5 w-full rounded-md bg-[#1F5A4E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#17453B] sm:w-auto"
          >
            {homeValue.submitLabel}
          </button>

          <p className="mt-3 text-xs leading-relaxed text-[#8f9188]">{homeValue.disclaimer}</p>
        </form>
      )}
    </div>
  );
}
