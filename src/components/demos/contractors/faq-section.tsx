"use client";

import { useState } from "react";
import type { ContractorDemoContent } from "@/content/demos/contractor-demo-types";

interface FaqSectionProps {
  faq: ContractorDemoContent["faq"];
}

export function FaqSection({ faq }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E0D3] bg-[#F1ECDF] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#7C6A4D]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7C6A4D]" />
            {faq.eyebrow}
          </div>
          <h2 className="mt-6 font-['Archivo_Variable'] text-balance text-3xl font-bold tracking-tight text-[#2B2B28] sm:text-4xl">
            {faq.heading}
          </h2>
        </div>

        <dl className="mt-12 divide-y divide-[#E4E0D3] rounded-2xl border border-[#E4E0D3] bg-[#FAFAF9]">
          {faq.items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;
            return (
              <div key={item.question}>
                <dt>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#7C6A4D]"
                  >
                    <span className="font-['Archivo_Variable'] text-base font-semibold text-[#2B2B28]">
                      {item.question}
                    </span>
                    <span
                      className={`shrink-0 text-[#7C6A4D] transition-transform duration-200 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                      aria-hidden="true"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M12 5v14M5 12h14"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>
                </dt>
                <dd
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`overflow-hidden px-6 text-sm leading-relaxed text-[#6B6558] transition-all duration-200 ${
                    isOpen ? "max-h-64 pb-5 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  {item.answer}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
