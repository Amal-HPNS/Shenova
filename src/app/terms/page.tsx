import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { LegalSection, type LegalSectionData } from "@/components/legal-section";

export const metadata: Metadata = {
  title: "Terms of Service — SHENOVA",
  description:
    "SHENOVA's Terms of Service — website services, purchases, hosting, monthly plans, cancellation, refunds, and related policies.",
};

const CONTACT_EMAIL = "shenovatech@gmail.com";

/**
 * Finalized Terms content, published verbatim as approved. Do not add
 * policy this document doesn't state — anything not covered here
 * (e.g. more granular cancellation/billing mechanics) is intentionally
 * left for a future revision rather than invented on the page.
 */
const SECTIONS: LegalSectionData[] = [
  {
    heading: "Website Services",
    blocks: [
      {
        p: "SHENOVA provides website design, development, hosting, maintenance, and related digital services. Exact scope, features, pricing, and requirements may be agreed with the customer before work begins.",
      },
      {
        p: "Submitting an inquiry does not constitute a purchase or require payment. SHENOVA contacts the customer first to discuss the project before payment is requested.",
      },
    ],
  },
  {
    heading: "One-Time Website Purchases",
    blocks: [
      { p: "One-time website purchases use the prices displayed on the SHENOVA website." },
      {
        p: "After the agreed project is completed and full payment is made, the customer owns the completed website and its custom project code, subject to third-party licenses, services, software, assets, and technologies used within it.",
      },
      { p: "The customer remains responsible for third-party services and costs not expressly included." },
    ],
  },
  {
    heading: "Hosting for One-Time Purchases",
    blocks: [
      {
        p: "One-time website purchases include 12 months of SHENOVA hosting beginning when the completed site launches.",
      },
      { p: "Afterward, the current SHENOVA hosting price is $50/year." },
      {
        p: "Because the customer owns the website, they may instead move it to another compatible hosting provider.",
      },
    ],
  },
  {
    heading: "Monthly Website Plans",
    blocks: [
      { p: "Monthly Website Plans are subscription services and are not financing or installment plans for ownership." },
      {
        p: "While the subscription is active and paid, SHENOVA provides and hosts the website according to the applicable plan.",
      },
      { p: "Monthly payments do not automatically transfer ownership or accumulate credit toward ownership." },
      {
        p: "Customers may request a separate website buyout quote from SHENOVA at any time. Any ownership transfer must be separately agreed upon.",
      },
    ],
  },
  {
    heading: "Monthly Plan Cancellation",
    blocks: [
      { p: "Customers may cancel anytime with no cancellation fee." },
      {
        p: "The website remains active through the end of the already-paid billing period and may then be taken offline.",
      },
      { p: "No partial-period refunds." },
    ],
  },
  {
    heading: "Failed Monthly Payments",
    blocks: [
      { p: "If payment fails, SHENOVA may notify the customer and allow a 7-day grace period." },
      { p: "If still unpaid after 7 days, SHENOVA may suspend or take the website offline." },
      { p: "Once payment is resolved, SHENOVA may restore the site with no separate reactivation fee." },
    ],
  },
  {
    heading: "Domains",
    blocks: [
      { p: "Customers own and are responsible for their domain names for both one-time and monthly plans." },
      {
        p: "SHENOVA may assist with purchasing, connecting, configuring, or managing a domain, but ownership remains with the customer.",
      },
      { p: "Domain registration and renewal fees are the customer's responsibility unless otherwise expressly agreed." },
      { p: "Canceling a monthly website plan does not affect ownership of the customer's domain." },
    ],
  },
  {
    heading: "Website Care",
    blocks: [
      { p: "Website Care is currently $15/month." },
      {
        p: "Website Care may include ongoing changes including content, photos, sections, pages, layouts, design changes, features, and other website updates.",
      },
      {
        p: "Website Care is subject to reasonable use. SHENOVA may apply reasonable scheduling, prioritization, technical, or operational limits where requests become excessive, abusive, impractical, unlawful, or materially different from ordinary website development/maintenance.",
      },
      { p: "Third-party paid services are not included unless expressly stated." },
      { p: "Website Care may be canceled anytime with no cancellation fee and no partial-month refund." },
      { p: "Service continues through the already-paid billing period." },
      { p: "Canceling Website Care does not affect ownership of a website the customer owns." },
      { p: "If Website Care is restarted later, the then-current Website Care price applies." },
    ],
  },
  {
    heading: "Revisions",
    blocks: [
      { p: "Unlimited revisions are included during initial website development until the customer approves the completed site." },
      { p: "Unlimited revisions apply to the originally agreed project and are subject to reasonable use." },
      {
        p: "Requests that fundamentally change the purpose, nature, or scope of the project may require a new agreement or separate quote.",
      },
    ],
  },
  {
    heading: "Project Approval",
    blocks: [
      { p: "Once the customer approves the completed website, the initial development project is considered completed." },
      { p: "Future changes may be handled through Website Care or separately quoted services." },
    ],
  },
  {
    heading: "Refunds",
    blocks: [
      { p: "Before custom work begins, customers may request a full refund." },
      { p: "After custom work begins, payments are generally non-refundable because customized services have begun." },
      { p: "SHENOVA may make exceptions or issue refunds at its discretion where appropriate." },
      { p: "Monthly Website Plan and Website Care payments are non-refundable for partially used billing periods." },
    ],
  },
  {
    heading: "Delivery Times",
    blocks: [
      { p: "Delivery and turnaround times are estimates unless expressly agreed otherwise in writing." },
      { p: "The timeline begins only after:" },
      {
        ul: [
          "Required payment is received",
          "Project scope is agreed",
          "Required information, materials, access, and other necessary items are received",
        ],
      },
      { p: "Customer delays, revisions, integrations, scope changes, or technical complications may extend timelines." },
      {
        p: 'Any claim such as "as fast as 24 hours" is not a guarantee that every project will be completed within that exact timeframe.',
      },
    ],
  },
  {
    heading: "Inactive or Abandoned Projects",
    blocks: [
      {
        p: "If SHENOVA is waiting on information, access, materials, feedback, or approval and the customer does not respond for 30 days, the project may be placed on paused/inactive status.",
      },
      { p: "The project may resume later based on SHENOVA availability." },
      { p: "Customer inactivity does not automatically create a refund right." },
    ],
  },
  {
    heading: "Customer Content",
    blocks: [
      {
        p: "Customers are responsible for materials they provide, including photos, videos, logos, trademarks, written content, business claims, and other materials.",
      },
      { p: "By supplying content, customers represent that they have the right or permission to use it." },
      {
        p: "SHENOVA may refuse or remove content reasonably believed to be unlawful, infringing, deceptive, harmful, or otherwise inappropriate.",
      },
    ],
  },
  {
    heading: "Third-Party Services",
    blocks: [
      {
        p: "Some websites may require third-party APIs, software, plugins, booking systems, e-commerce services, email services, premium assets, or integrations.",
      },
      { p: "Unless expressly included, these third-party costs are the customer's responsibility." },
      {
        p: "SHENOVA should obtain customer approval before intentionally adding a paid third-party service for which the customer will be responsible.",
      },
      { p: "Third-party services are governed by their respective providers." },
    ],
  },
  {
    heading: "Portfolio & Promotional Use",
    blocks: [
      {
        p: "Unless the customer requests otherwise, SHENOVA may display completed projects in its portfolio, social media, advertisements, demonstrations, sales presentations, and other promotional materials.",
      },
      { p: "Customers may request not to be featured." },
    ],
  },
  {
    heading: "SHENOVA Website Credit",
    blocks: [
      { p: 'SHENOVA may place a small, unobtrusive credit such as "Website by SHENOVA" on websites it creates.' },
      { p: "Customers may request its removal at no additional charge." },
    ],
  },
  {
    heading: "Hosting, Availability & Backups",
    blocks: [
      { p: "SHENOVA will take reasonable measures to maintain hosted websites and protect website data." },
      {
        p: "SHENOVA does not guarantee 100% uptime, complete security, or recovery from every outage, cyberattack, software failure, third-party failure, corruption, or event beyond reasonable control.",
      },
      { p: "SHENOVA will make reasonable efforts to resolve or restore affected services when appropriate." },
    ],
  },
  {
    heading: "Limitation of Liability",
    blocks: [
      {
        p: "To the maximum extent permitted by applicable law, SHENOVA is not liable for indirect, incidental, special, consequential, or lost-profit damages arising from its services, hosting, third-party services, outages, or interruptions.",
      },
      {
        p: "To the maximum extent permitted by law, SHENOVA's total liability arising from a particular paid service will not exceed the amount the customer paid SHENOVA for that service during the applicable period giving rise to the claim.",
      },
      {
        p: "Nothing in these Terms excludes or limits any rights or liabilities that cannot lawfully be excluded or limited.",
      },
    ],
  },
  {
    heading: "Changes to Services and Pricing",
    blocks: [
      { p: "SHENOVA may change future pricing, packages, features, or services." },
      { p: "Changes do not retroactively change amounts already paid for completed one-time purchases." },
      { p: "Recurring services may move to updated pricing when permitted by applicable law and after required notice." },
    ],
  },
  {
    heading: "Changes to Terms",
    blocks: [
      { p: "SHENOVA may update the Terms periodically and publish the latest version with an updated revision date." },
    ],
  },
  {
    heading: "Governing Law",
    blocks: [
      { p: "These Terms are governed by the laws of the State of California, without regard to conflict-of-law principles." },
    ],
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen">
      <header className="mx-auto flex max-w-2xl items-center justify-between px-6 py-6 lg:px-8">
        <Logo />
        <Link
          href="/"
          className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
        >
          <span className="sm:hidden">← Home</span>
          <span className="hidden sm:inline">← Back to homepage</span>
        </Link>
      </header>

      <div className="mx-auto max-w-2xl px-6 pb-24 pt-4 sm:pt-8 lg:px-8">
        <h1 className="text-balance text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-3 text-sm text-ink-muted">Last Updated: August 27, 2026</p>

        {SECTIONS.map((section, i) => (
          <LegalSection key={section.heading} index={i + 1} heading={section.heading} blocks={section.blocks} />
        ))}

        <section className="mt-10 border-t border-border pt-8 sm:mt-12 sm:pt-10">
          <h2 className="text-lg font-bold leading-snug text-ink sm:text-xl">Contact</h2>
          <p className="mt-3 text-pretty leading-relaxed text-ink-muted">
            Questions regarding these Terms may be sent to:{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:text-primary-hover"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
