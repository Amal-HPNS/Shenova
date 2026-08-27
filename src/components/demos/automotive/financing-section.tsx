"use client";

import { useId, useMemo, useState } from "react";
import type { DealershipDemoContent } from "@/content/demos/dealership-demo-types";

interface FinancingSectionProps {
  financing: DealershipDemoContent["financing"];
}

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const inputClass =
  "w-full rounded-md border border-white/15 bg-[#0A0A0A] px-3 py-2.5 text-sm text-white outline-none transition-colors focus-visible:border-[#E11D2E] focus-visible:ring-1 focus-visible:ring-[#E11D2E]";
const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#9AA0A8]";

export function FinancingSection({ financing }: FinancingSectionProps) {
  return (
    <section id="financing" className="bg-[#0F0F0F] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#141414] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#9AA0A8]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E]" />
            {financing.eyebrow}
          </div>
          <h2 className="mt-6 font-['Oswald_Variable'] text-balance text-3xl font-semibold uppercase leading-tight text-white sm:text-4xl">
            {financing.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-[#9AA0A8]">
            {financing.body}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <PreApprovalCard preApproval={financing.preApproval} />
          <PaymentEstimatorCard estimator={financing.estimator} />
        </div>
      </div>
    </section>
  );
}

function PreApprovalCard({
  preApproval,
}: {
  preApproval: DealershipDemoContent["financing"]["preApproval"];
}) {
  const [submitted, setSubmitted] = useState(false);
  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const typeId = useId();

  if (submitted) {
    return (
      <div
        role="status"
        className="flex flex-col justify-center rounded-2xl border border-white/10 bg-[#141414] p-6 sm:p-8"
      >
        <h3 className="font-['Oswald_Variable'] text-xl font-medium text-white">
          {preApproval.confirmationHeading}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#9AA0A8]">
          {preApproval.confirmationBody}
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-5 inline-flex w-fit items-center rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10"
        >
          Start Over
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="rounded-2xl border border-white/10 bg-[#141414] p-6 sm:p-8"
    >
      <h3 className="font-['Oswald_Variable'] text-xl font-medium text-white">
        {preApproval.heading}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[#9AA0A8]">{preApproval.body}</p>

      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor={nameId} className={labelClass}>
            Full Name
          </label>
          <input id={nameId} type="text" required className={inputClass} />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={emailId} className={labelClass}>
              Email
            </label>
            <input id={emailId} type="email" required className={inputClass} />
          </div>
          <div>
            <label htmlFor={phoneId} className={labelClass}>
              Phone
            </label>
            <input id={phoneId} type="tel" required className={inputClass} />
          </div>
        </div>
        <div>
          <label htmlFor={typeId} className={labelClass}>
            Vehicle Type
          </label>
          <select id={typeId} className={inputClass} defaultValue="">
            <option value="" disabled>
              Select one
            </option>
            {preApproval.vehicleTypeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 w-full rounded-md bg-[#E11D2E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C81826]"
      >
        {preApproval.submitLabel}
      </button>

      <p className="mt-3 text-xs leading-relaxed text-[#6B7078]">{preApproval.disclaimer}</p>
    </form>
  );
}

function PaymentEstimatorCard({
  estimator,
}: {
  estimator: DealershipDemoContent["financing"]["estimator"];
}) {
  const [price, setPrice] = useState(30000);
  const [downPayment, setDownPayment] = useState(3000);
  const [termMonths, setTermMonths] = useState(estimator.termsMonths[Math.floor(estimator.termsMonths.length / 2)]);
  const priceId = useId();
  const downId = useId();
  const termId = useId();

  const monthlyPayment = useMemo(() => {
    const principal = Math.max(price - downPayment, 0);
    const monthlyRate = estimator.illustrativeAprPercent / 100 / 12;
    if (monthlyRate === 0) return principal / termMonths;
    const factor = Math.pow(1 + monthlyRate, termMonths);
    return (principal * monthlyRate * factor) / (factor - 1);
  }, [price, downPayment, termMonths, estimator.illustrativeAprPercent]);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#141414] p-6 sm:p-8">
      <h3 className="font-['Oswald_Variable'] text-xl font-medium text-white">
        {estimator.heading}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[#9AA0A8]">{estimator.body}</p>

      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor={priceId} className={labelClass}>
            Vehicle Price
          </label>
          <input
            id={priceId}
            type="number"
            min={0}
            step={500}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value) || 0)}
            className={inputClass}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={downId} className={labelClass}>
              Down Payment
            </label>
            <input
              id={downId}
              type="number"
              min={0}
              step={250}
              value={downPayment}
              onChange={(e) => setDownPayment(Number(e.target.value) || 0)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor={termId} className={labelClass}>
              Term
            </label>
            <select
              id={termId}
              value={termMonths}
              onChange={(e) => setTermMonths(Number(e.target.value))}
              className={inputClass}
            >
              {estimator.termsMonths.map((term) => (
                <option key={term} value={term}>
                  {term} months
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-lg border border-white/10 bg-[#0A0A0A] p-5 text-center">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#9AA0A8]">
          Estimated Monthly Payment
        </p>
        <p className="mt-1.5 font-['Oswald_Variable'] text-4xl font-semibold text-white">
          {currency.format(Math.max(monthlyPayment, 0))}
          <span className="text-base font-normal text-[#9AA0A8]">/mo</span>
        </p>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-[#6B7078]">{estimator.disclaimer}</p>
    </div>
  );
}
