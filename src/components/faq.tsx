"use client";

import { useId, useState } from "react";
import Link from "next/link";

const faqs = [
  {
    question: "How fast can my website be ready?",
    answer:
      "Eligible Starter and Business projects can be ready in as little as 24 hours once we have the content, branding, and information we need. Max projects vary depending on scope.",
  },
  {
    question: "What do I need to send you?",
    answer:
      "Whatever you already have — your business name, logo or branding, services or products, text, photos, contact info, social links, and any examples you like. If you're missing something, we'll help you figure out what's needed.",
  },
  {
    question: "Do I need to already have a domain?",
    answer:
      "No. You can use a domain you already own or connect one later — we'll guide you through it either way.",
  },
  {
    question: "Is hosting included?",
    answer:
      "Hosting depends on the project and is confirmed with you before launch, so there are no surprises.",
  },
  {
    question: "Can you build a website for my type of business?",
    answer:
      "Most likely, yes. We build for restaurants, automotive, contractors, professional services, e-commerce, churches and nonprofits, personal brands, startups, and more. Unusually advanced or specialized needs are reviewed as a Max project.",
  },
  {
    question: "How do revisions work?",
    answer:
      "Starter includes 1 revision, Business includes 2, and Max includes 3 — each a round of changes after you review the build. Need ongoing changes after launch? That's what Website Care is for.",
  },
  {
    question: "What does Website Care include?",
    answer:
      "Website Care is an optional $15/month add-on after launch — separate from the Monthly Website Plan. It covers unlimited normal updates — text, images, pricing, hours, services, promotions, and similar changes. Redesigns and major new functionality are quoted separately.",
  },
  {
    question: "Can you build online stores or accept payments?",
    answer:
      "Yes — e-commerce and payment functionality fall under Max projects, starting at $499. Any third-party platform or processing fees are separate.",
  },
  {
    question: "Will my website work on phones?",
    answer:
      "Yes. Every SHENOVA site is built responsive, so it works across desktop, tablet, and mobile screens.",
  },
  {
    question: "What happens after I submit a project inquiry?",
    answer:
      "No payment is taken when you submit. We review your project and reach out personally to discuss scope, timeline, and pricing — and may put together a sample or concept. Once we're both ready to move forward, we arrange payment, then design and build your site, and you review it using your included revisions before we launch.",
  },
  {
    question: "Do I have to pay anything to get started?",
    answer:
      "No. Telling us about your project is completely free and doesn't obligate you to anything. Payment is only arranged after we've talked through your project and you decide to move forward.",
  },
  {
    question: "What's the difference between one-time and the Monthly Website Plan?",
    answer:
      "The one-time price is a single payment for your website. The Monthly Website Plan is a low monthly price to keep your website active going forward — it's a separate way to get a SHENOVA website, not a payment plan toward the one-time price, and there's currently no minimum commitment. If a Monthly Website Plan is ever canceled or a payment is missed, the website may be taken offline — the exact terms will be spelled out in SHENOVA's Terms before you're on a monthly plan.",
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
      className="relative border-t border-border py-20 sm:py-28"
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
