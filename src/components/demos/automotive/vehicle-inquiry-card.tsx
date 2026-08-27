"use client";

import { useId, useState } from "react";
import type { DealershipDemoContent } from "@/content/demos/dealership-demo-types";

interface VehicleInquiryCardProps {
  vehicleInquiry: DealershipDemoContent["vehicleInquiry"];
  vehicleLabel: string;
}

const inputClass =
  "w-full rounded-md border border-white/15 bg-[#0A0A0A] px-3 py-2.5 text-sm text-white outline-none transition-colors focus-visible:border-[#E11D2E] focus-visible:ring-1 focus-visible:ring-[#E11D2E]";
const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#9AA0A8]";

/** The vehicle detail page's "inquiry" CTA — same honesty pattern as the
 * homepage financing/trade-in demos: submitting flips to a status panel
 * that says plainly nothing was actually sent, never a fake success
 * implying a real dealership employee was contacted. */
export function VehicleInquiryCard({ vehicleInquiry, vehicleLabel }: VehicleInquiryCardProps) {
  const [submitted, setSubmitted] = useState(false);
  const nameId = useId();
  const emailId = useId();
  const messageId = useId();

  return (
    <div className="rounded-2xl border border-white/10 bg-[#141414] p-6">
      {submitted ? (
        <div role="status" className="py-2 text-center">
          <h3 className="font-['Oswald_Variable'] text-lg font-medium text-white">
            {vehicleInquiry.confirmationHeading}
          </h3>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[#9AA0A8]">
            {vehicleInquiry.confirmationBody}
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-4 inline-flex items-center rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10"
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
          <h3 className="font-['Oswald_Variable'] text-lg font-medium text-white">
            {vehicleInquiry.heading}
          </h3>
          <p className="mt-1.5 text-sm text-[#9AA0A8]">{vehicleInquiry.body}</p>

          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor={nameId} className={labelClass}>
                Name
              </label>
              <input id={nameId} type="text" required className={inputClass} placeholder="Your name" />
            </div>
            <div>
              <label htmlFor={emailId} className={labelClass}>
                Email
              </label>
              <input id={emailId} type="email" required className={inputClass} placeholder="you@example.com" />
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
                defaultValue={`I'm interested in the ${vehicleLabel}. Is it still available?`}
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-5 w-full rounded-md bg-[#E11D2E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C81826]"
          >
            {vehicleInquiry.submitLabel}
          </button>

          <p className="mt-3 text-xs leading-relaxed text-[#6B7078]">{vehicleInquiry.disclaimer}</p>
        </form>
      )}
    </div>
  );
}
