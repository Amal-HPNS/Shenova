"use client";

import { useId, useState, type FormEvent } from "react";
import type { RealEstateDemoContent } from "@/content/demos/real-estate-demo-types";

interface RequestShowingFormProps {
  requestShowing: RealEstateDemoContent["requestShowing"];
  propertyLabel: string;
}

const inputClass =
  "w-full rounded-md border border-[#E2E0D8] bg-white px-3 py-2.5 text-sm text-[#1E2321] outline-none transition-colors focus-visible:border-[#1F5A4E] focus-visible:ring-1 focus-visible:ring-[#1F5A4E]";
const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#5C655F]";

/** The property detail page's request-showing CTA — same honesty
 * pattern as every other demo form in the library: submitting flips to
 * a status panel that says plainly nothing was actually submitted or
 * scheduled, never a fake success implying a real agent was contacted.
 * Message is pre-filled with the property's address, same "context
 * carried into the form" trick as the automotive demo's
 * VehicleInquiryCard. */
export function RequestShowingForm({ requestShowing, propertyLabel }: RequestShowingFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [contactMethod, setContactMethod] = useState(requestShowing.contactMethodOptions[0] ?? "");
  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const dateId = useId();
  const contactId = useId();
  const messageId = useId();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="rounded-2xl border border-[#E2E0D8] bg-white p-6">
      {submitted ? (
        <div role="status" className="py-2 text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#1F5A4E] bg-[#1F5A4E]/10">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <polyline points="20 6 9 17 4 12" stroke="#1F5A4E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h3 className="mt-3 text-lg font-bold text-[#1E2321]">{requestShowing.confirmationHeading}</h3>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[#5C655F]">
            {requestShowing.confirmationBody}
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-4 inline-flex items-center rounded-md border border-[#E2E0D8] px-4 py-2 text-sm font-semibold text-[#1E2321] transition-colors hover:bg-[#F6F5F2]"
          >
            Start Over
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <h3 className="text-lg font-bold text-[#1E2321]">{requestShowing.heading}</h3>
          <p className="mt-1.5 text-sm text-[#5C655F]">{requestShowing.body}</p>

          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor={nameId} className={labelClass}>
                Name
              </label>
              <input id={nameId} type="text" required className={inputClass} placeholder="Your name" />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={emailId} className={labelClass}>
                  Email
                </label>
                <input id={emailId} type="email" required className={inputClass} placeholder="you@example.com" />
              </div>
              <div>
                <label htmlFor={phoneId} className={labelClass}>
                  Phone
                </label>
                <input id={phoneId} type="tel" required className={inputClass} placeholder="(555) 555-5555" />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={dateId} className={labelClass}>
                  Preferred Date &amp; Time
                </label>
                <input id={dateId} type="text" className={inputClass} placeholder="e.g. Saturday afternoon" />
              </div>
              <div>
                <label htmlFor={contactId} className={labelClass}>
                  Preferred Contact Method
                </label>
                <select
                  id={contactId}
                  value={contactMethod}
                  onChange={(e) => setContactMethod(e.target.value)}
                  className={inputClass}
                >
                  {requestShowing.contactMethodOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor={messageId} className={labelClass}>
                Message
              </label>
              <textarea
                id={messageId}
                required
                rows={3}
                className={inputClass}
                defaultValue={`I'd like to schedule a showing for ${propertyLabel}.`}
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-5 w-full rounded-md bg-[#1F5A4E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#17453B]"
          >
            {requestShowing.submitLabel}
          </button>

          <p className="mt-3 text-xs leading-relaxed text-[#8f9188]">{requestShowing.disclaimer}</p>
        </form>
      )}
    </div>
  );
}
