"use client";

import { useId, useState, type FormEvent } from "react";
import type { ContractorDemoContent } from "@/content/demos/contractor-demo-types";

interface QuoteSectionProps {
  quote: ContractorDemoContent["quote"];
  phoneDisplay: string;
  phoneHref: string;
}

const inputClass =
  "w-full rounded-md border border-[#E4E0D3] bg-white px-3 py-2.5 text-sm text-[#2B2B28] outline-none transition-colors focus:border-[#7C6A4D] focus:ring-1 focus:ring-[#7C6A4D]";
const labelClass = "mb-1.5 block text-sm font-medium text-[#2B2B28]";

/** Same honest-demo-interaction pattern established with Ember
 * Kitchen's reservation form and reused in Apex Auto's financing/
 * trade-in/vehicle-inquiry forms: submitting flips local state to a
 * role="status" confirmation panel that says plainly nothing was
 * actually submitted, plus a "Start Over" reset. No backend exists
 * here — quote.disclaimer and quote.confirmationBody both say so. */
export function QuoteSection({ quote, phoneDisplay, phoneHref }: QuoteSectionProps) {
  const [submitted, setSubmitted] = useState(false);
  const [service, setService] = useState(quote.serviceOptions[0] ?? "");
  const [contactMethod, setContactMethod] = useState(quote.contactMethodOptions[0] ?? "");
  const formId = useId();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  function reset() {
    setSubmitted(false);
    setService(quote.serviceOptions[0] ?? "");
    setContactMethod(quote.contactMethodOptions[0] ?? "");
  }

  return (
    <section id="quote" className="bg-[#2B2B28] py-20 sm:py-28">
      <div className="mx-auto max-w-2xl px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#C9B98A]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C9B98A]" />
            {quote.eyebrow}
          </div>
          <h2 className="mt-6 font-['Archivo_Variable'] text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {quote.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-sm text-pretty leading-relaxed text-white/70">{quote.body}</p>
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-[#33322D] p-6 sm:p-8">
          {submitted ? (
            <div className="text-center" role="status">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#C9B98A] bg-[#C9B98A]/10">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <polyline
                    points="20 6 9 17 4 12"
                    stroke="#C9B98A"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="mt-4 font-['Archivo_Variable'] text-xl font-bold text-white">
                {quote.confirmationHeading}
              </h3>
              <p className="mx-auto mt-3 max-w-sm text-pretty text-sm leading-relaxed text-white/70">
                {quote.confirmationBody}
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-6 inline-flex items-center justify-center rounded-md border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Start Over
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${formId}-name`} className={`${labelClass} text-white`}>
                    Full Name
                  </label>
                  <input id={`${formId}-name`} type="text" required className={inputClass} />
                </div>
                <div>
                  <label htmlFor={`${formId}-phone`} className={`${labelClass} text-white`}>
                    Phone
                  </label>
                  <input id={`${formId}-phone`} type="tel" required className={inputClass} />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${formId}-email`} className={`${labelClass} text-white`}>
                    Email
                  </label>
                  <input id={`${formId}-email`} type="email" required className={inputClass} />
                </div>
                <div>
                  <label htmlFor={`${formId}-location`} className={`${labelClass} text-white`}>
                    City or ZIP
                  </label>
                  <input id={`${formId}-location`} type="text" required className={inputClass} />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${formId}-service`} className={`${labelClass} text-white`}>
                    Service Needed
                  </label>
                  <select
                    id={`${formId}-service`}
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className={inputClass}
                  >
                    {quote.serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor={`${formId}-contact`} className={`${labelClass} text-white`}>
                    Preferred Contact Method
                  </label>
                  <select
                    id={`${formId}-contact`}
                    value={contactMethod}
                    onChange={(e) => setContactMethod(e.target.value)}
                    className={inputClass}
                  >
                    {quote.contactMethodOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor={`${formId}-description`} className={`${labelClass} text-white`}>
                  Project Description
                </label>
                <textarea
                  id={`${formId}-description`}
                  rows={4}
                  required
                  className={`${inputClass} resize-none`}
                  placeholder="Tell us a bit about what you're looking to have done..."
                />
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center rounded-md bg-[#C9B98A] px-6 py-3.5 text-sm font-semibold text-[#2B2B28] transition-colors hover:bg-[#b9a878]"
              >
                {quote.submitLabel}
              </button>

              <p className="mt-4 text-center text-xs leading-relaxed text-white/50">
                {quote.disclaimer} Prefer to talk instead?{" "}
                <a href={phoneHref} className="font-medium text-[#C9B98A]">
                  {phoneDisplay}
                </a>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
