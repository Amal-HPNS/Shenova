"use client";

import { useId, useState } from "react";
import Link from "next/link";

/**
 * Deliberately just five — the questions a visitor is likely to have
 * BEFORE they've talked to SHENOVA, not every legal/business-policy
 * question that could ever come up. See the homepage-simplification
 * report for the longer list this replaced (12 questions, several
 * re-explaining things already covered elsewhere on the page).
 */
const faqs = [
  {
    question: "How much does a website cost?",
    answer:
      "Starter is $199 one-time (or $20/month), Business is $299 one-time (or $30/month), and Max is $499 one-time (or $60/month right now, down from $80). You choose one-time or monthly — not both.",
  },
  {
    question: "Can I pay monthly?",
    answer:
      "Yes. Every package has a monthly option that keeps your website active, instead of paying the one-time price all at once.",
  },
  {
    question: "Do I have to pay before submitting a project?",
    answer:
      "No. Telling us about your project is free and doesn't obligate you to anything. Payment is only arranged after we've talked through your project and you decide to move forward.",
  },
  {
    question: "What happens after I submit?",
    answer:
      "We review your project personally and reach out to talk through scope, timeline, and pricing — nothing is agreed or charged until then.",
  },
  {
    question: "What is Website Care?",
    answer:
      "An optional $15/month add-on, separate from the plans above, for small ongoing updates after your site is live — text, photos, hours, and similar changes.",
  },
];

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 text-ink-muted transition-transform duration-300 ${
        open ? "rotate-180 text-primary" : "rotate-0"
      }`}
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function FaqItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const baseId = useId();
  const triggerId = `${baseId}-trigger`;
  const panelId = `${baseId}-panel`;

  return (
    <div className="border-b border-border">
      <h3>
        <button
          type="button"
          id={triggerId}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-200 hover:text-primary sm:py-6"
        >
          <span className="text-base font-semibold text-ink sm:text-lg">
            {question}
          </span>
          <ChevronIcon open={isOpen} />
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        aria-hidden={!isOpen}
        className="grid transition-[grid-template-rows] duration-300 ease-out"
        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl text-pretty pb-5 leading-relaxed text-ink-muted sm:pb-6">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Single-open accordion — clicking a question closes any other open one.
 * Built on plain buttons + native Tab/Enter/Space (no keyboard library
 * needed) with a CSS grid-rows trick for the smooth expand/collapse so
 * no height-measuring JS is needed either.
 */
export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative border-t border-border py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            FAQ
          </div>

          <h2 className="mt-6 text-balance text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl">
            Common questions, answered.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-ink-muted">
            Still unsure about something? Here&apos;s what clients ask us
            most.
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-3xl border-t border-border sm:mt-16">
          {faqs.map((item, i) => (
            <FaqItem
              key={item.question}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-3xl text-center text-sm text-ink-muted sm:mt-12">
          Still have questions?{" "}
          <Link
            href="/start"
            className="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:text-primary-hover"
          >
            Tell us about your project
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
