"use client";

import { useId, useState, type FormEvent } from "react";
import type { AutomotiveServiceDemoContent } from "@/content/demos/automotive-service-demo-types";

interface RequestServiceSectionProps {
  requestService: AutomotiveServiceDemoContent["requestService"];
  phoneDisplay: string;
  phoneHref: string;
}

const inputClass =
  "w-full rounded-md border border-white/15 bg-white/[0.06] px-3 py-2.5 text-sm text-white placeholder:text-white/35 outline-none transition-colors focus:border-[#D9822B] focus:ring-1 focus:ring-[#D9822B]";
const labelClass = "mb-1.5 block text-sm font-medium text-white";

// Computed once at module load rather than per-render — a demo form
// doesn't need to re-derive this on every keystroke, and the tiny risk
// of the list being a year stale right at a New Year's boundary is
// harmless for a request that's never actually submitted anywhere.
const CURRENT_YEAR = new Date().getFullYear();
const VEHICLE_YEARS = Array.from({ length: 30 }, (_, i) => CURRENT_YEAR - i);

/**
 * The estimate/appointment-request flow — same honest-demo-interaction
 * pattern established with Ember Kitchen's reservation form and reused
 * across every other SHENOVA demo: submitting flips local state to a
 * role="status" confirmation panel that says plainly nothing was
 * actually submitted, plus a "Start Over" reset. No backend exists
 * here — requestService.disclaimer and confirmationBody both say so.
 *
 * Field list is deliberately limited to what a real shop needs to
 * schedule a diagnostic and follow up: service/problem, vehicle year/
 * make/model, a brief description, an optional preferred date, and
 * name/phone/email. This form NEVER collects (and must never gain a
 * field for): SSN, driver's license number, payment/card information,
 * insurance policy numbers, or VIN — see the brief's explicit
 * non-sensitive-field requirement for the request-service flow.
 */
export function RequestServiceSection({ requestService, phoneDisplay, phoneHref }: RequestServiceSectionProps) {
  const [submitted, setSubmitted] = useState(false);
  const [service, setService] = useState(requestService.serviceOptions[0] ?? "");
  const formId = useId();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  function reset() {
    setSubmitted(false);
    setService(requestService.serviceOptions[0] ?? "");
  }

  return (
    <section id="request-service" className="bg-[#0F1D2A] py-20 sm:py-28">
      <div className="mx-auto max-w-2xl px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#F0B36B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F0B36B]" />
            {requestService.eyebrow}
          </div>
          <h2 className="mt-6 font-['Space_Grotesk_Variable'] text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {requestService.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-sm text-pretty leading-relaxed text-white/70">{requestService.body}</p>
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
          {submitted ? (
            <div className="text-center" role="status">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#D9822B] bg-[#D9822B]/10">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" stroke="#D9822B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="mt-4 font-['Space_Grotesk_Variable'] text-xl font-bold text-white">
                {requestService.confirmationHeading}
              </h3>
              <p className="mx-auto mt-3 max-w-sm text-pretty text-sm leading-relaxed text-white/70">
                {requestService.confirmationBody}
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
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-white/40">Your Vehicle</p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor={`${formId}-year`} className={labelClass}>
                    Year
                  </label>
                  <select id={`${formId}-year`} required defaultValue="" className={inputClass}>
                    <option value="" disabled>
                      Select
                    </option>
                    {VEHICLE_YEARS.map((year) => (
                      <option key={year} value={year} className="bg-[#0F1D2A]">
                        {year}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor={`${formId}-make`} className={labelClass}>
                    Make
                  </label>
                  <input id={`${formId}-make`} type="text" required placeholder="e.g. Honda" className={inputClass} />
                </div>
                <div>
                  <label htmlFor={`${formId}-model`} className={labelClass}>
                    Model
                  </label>
                  <input id={`${formId}-model`} type="text" required placeholder="e.g. Civic" className={inputClass} />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${formId}-service`} className={labelClass}>
                    Service Needed
                  </label>
                  <select
                    id={`${formId}-service`}
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className={inputClass}
                  >
                    {requestService.serviceOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#0F1D2A]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor={`${formId}-date`} className={labelClass}>
                    Preferred Date <span className="font-normal text-white/40">(optional)</span>
                  </label>
                  <input id={`${formId}-date`} type="date" className={inputClass} />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor={`${formId}-description`} className={labelClass}>
                  What&apos;s going on?
                </label>
                <textarea
                  id={`${formId}-description`}
                  rows={3}
                  required
                  className={`${inputClass} resize-none`}
                  placeholder="Tell us what you're noticing — a sound, a warning light, when it started..."
                />
              </div>

              <p className="mb-1.5 mt-6 text-xs font-semibold uppercase tracking-wide text-white/40">Contact Info</p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${formId}-name`} className={labelClass}>
                    Full Name
                  </label>
                  <input id={`${formId}-name`} type="text" required className={inputClass} />
                </div>
                <div>
                  <label htmlFor={`${formId}-phone`} className={labelClass}>
                    Phone
                  </label>
                  <input id={`${formId}-phone`} type="tel" required className={inputClass} />
                </div>
              </div>
              <div className="mt-4">
                <label htmlFor={`${formId}-email`} className={labelClass}>
                  Email
                </label>
                <input id={`${formId}-email`} type="email" required className={inputClass} />
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center rounded-md bg-[#D9822B] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#BF701E]"
              >
                {requestService.submitLabel}
              </button>

              <p className="mt-4 text-center text-xs leading-relaxed text-white/50">
                {requestService.disclaimer} Prefer to talk instead?{" "}
                <a href={phoneHref} className="font-medium text-[#F0B36B]">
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
