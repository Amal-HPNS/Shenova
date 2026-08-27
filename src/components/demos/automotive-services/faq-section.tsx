"use client";

import { useState } from "react";
import type { AutomotiveServiceDemoContent } from "@/content/demos/automotive-service-demo-types";

interface FaqSectionProps {
  faq: AutomotiveServiceDemoContent["faq"];
}

export function FaqSection({ faq }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE3E8] bg-[#F4F6F7] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#1F3A5C]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1F3A5C]" />
            {faq.eyebrow}
          </div>
          <h2 className="mt-6 font-['Space_Grotesk_Variable'] text-balance text-3xl font-bold tracking-tight text-[#16293F] sm:text-4xl">
            {faq.heading}
          </h2>
        </div>

        <dl className="mt-12 divide-y divide-[#DCE3E8] rounded-2xl border border-[#DCE3E8] bg-[#F4F6F7]">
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
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#1F3A5C]"
                  >
                    <span className="font-['Space_Grotesk_Variable'] text-base font-semibold text-[#16293F]">
                      {item.question}
                    </span>
                    <span
                      className={`shrink-0 text-[#1F3A5C] transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                      aria-hidden="true"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                </dt>
                <dd
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`overflow-hidden px-6 text-sm leading-relaxed text-[#55697A] transition-all duration-200 ${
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
