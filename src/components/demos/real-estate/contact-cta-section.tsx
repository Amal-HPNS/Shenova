"use client";

import { useId, useState, type FormEvent } from "react";
import type { RealEstateDemoContent } from "@/content/demos/real-estate-demo-types";

interface ContactCtaSectionProps {
  contactCta: RealEstateDemoContent["contactCta"];
}

const inputClass =
  "w-full rounded-md border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-white/40 focus:border-[#C99A44] focus:ring-1 focus:ring-[#C99A44]";
const labelClass = "mb-1.5 block text-sm font-medium text-white";

/** The homepage's general, property-agnostic contact CTA — "Start Your
 * Search" / "Schedule a Conversation" territory (distinct from
 * RequestShowingForm, which is specific to one property). Same honest-
 * demo-interaction pattern as every other form in the library:
 * submitting flips to a role="status" confirmation that says plainly
 * nothing was actually sent, plus a "Start Over" reset. */
export function ContactCtaSection({ contactCta }: ContactCtaSectionProps) {
  const [submitted, setSubmitted] = useState(false);
  const [contactMethod, setContactMethod] = useState(contactCta.contactMethodOptions[0] ?? "");
  const formId = useId();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  function reset() {
    setSubmitted(false);
    setContactMethod(contactCta.contactMethodOptions[0] ?? "");
  }

  return (
    <section id="contact" className="scroll-mt-20 bg-[#1E2321] py-20 sm:py-28">
      <div className="mx-auto max-w-2xl px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#C99A44]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C99A44]" />
            {contactCta.eyebrow}
          </div>
          <h2 className="mt-6 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {contactCta.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-sm text-pretty leading-relaxed text-white/70">{contactCta.body}</p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={contactCta.primaryCta.href}
              className="inline-flex items-center justify-center rounded-md bg-[#C99A44] px-6 py-3 text-sm font-semibold text-[#1E2321] transition-colors hover:bg-[#b3873a]"
            >
              {contactCta.primaryCta.label}
            </a>
            <a
              href={contactCta.secondaryCta.href}
              className="inline-flex items-center justify-center rounded-md border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              {contactCta.secondaryCta.label}
            </a>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          {submitted ? (
            <div className="text-center" role="status">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#C99A44] bg-[#C99A44]/10">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" stroke="#C99A44" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="mt-4 text-xl font-bold text-white">{contactCta.confirmationHeading}</h3>
              <p className="mx-auto mt-3 max-w-sm text-pretty text-sm leading-relaxed text-white/70">
                {contactCta.confirmationBody}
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
              <p className="text-sm font-semibold text-white">{contactCta.formHeading}</p>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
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

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${formId}-email`} className={labelClass}>
                    Email
                  </label>
                  <input id={`${formId}-email`} type="email" required className={inputClass} />
                </div>
                <div>
                  <label htmlFor={`${formId}-contact`} className={labelClass}>
                    Preferred Contact Method
                  </label>
                  <select
                    id={`${formId}-contact`}
                    value={contactMethod}
                    onChange={(e) => setContactMethod(e.target.value)}
                    className={inputClass}
                  >
                    {contactCta.contactMethodOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#1E2321]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor={`${formId}-message`} className={labelClass}>
                  Message
                </label>
                <textarea
                  id={`${formId}-message`}
                  rows={3}
                  required
                  className={`${inputClass} resize-none`}
                  placeholder="Tell us a bit about what you're looking for..."
                />
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center rounded-md bg-[#C99A44] px-6 py-3.5 text-sm font-semibold text-[#1E2321] transition-colors hover:bg-[#b3873a]"
              >
                {contactCta.submitLabel}
              </button>

              <p className="mt-4 text-center text-xs leading-relaxed text-white/50">{contactCta.disclaimer}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
