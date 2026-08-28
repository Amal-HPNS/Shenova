import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { LegalSection, type LegalSectionData } from "@/components/legal-section";

export const metadata: Metadata = {
  title: "Privacy Policy — SHENOVA",
  description:
    "SHENOVA's Privacy Policy — what information is collected through inquiries and projects, how it's used, and how to make privacy requests.",
};

const CONTACT_EMAIL = "shenovatech@gmail.com";

/**
 * Finalized Privacy Policy content, published verbatim as approved.
 * Do not add data practices this document doesn't state.
 */
const SECTIONS: LegalSectionData[] = [
  {
    heading: "Information We Collect",
    blocks: [
      { p: "When someone submits an inquiry, SHENOVA may collect:" },
      {
        ul: [
          "Name",
          "Business name",
          "Phone number",
          "Email address",
          "Business type",
          "Whether they currently have a website",
          "Existing website URL if provided",
          "Package preference",
          "Payment preference",
          "Information voluntarily entered in their message",
          "Inquiry/reference number",
        ],
      },
      { p: "SHENOVA may also receive information later supplied during project discussions or delivery." },
    ],
  },
  {
    heading: "How We Use Information",
    blocks: [
      { p: "Information may be used to:" },
      {
        ul: [
          "Respond to inquiries",
          "Communicate regarding potential or active projects",
          "Provide website services",
          "Maintain inquiry/project records",
          "Provide customer support",
          "Send service-related communications",
          "Administer payments/subscriptions",
          "Prevent fraud, abuse, and security issues",
          "Operate and improve SHENOVA services",
        ],
      },
    ],
  },
  {
    heading: "Payments",
    blocks: [
      { p: "When online payments are offered, payments may be processed through third-party processors such as Stripe." },
      {
        p: "SHENOVA does not need to directly store full payment-card numbers when payment processing is handled by the payment processor.",
      },
      { p: "Payment processors operate according to their own privacy/security practices." },
    ],
  },
  {
    heading: "Service Providers",
    blocks: [
      {
        p: "SHENOVA may use third-party providers for hosting, databases, email delivery, payment processing, analytics, and infrastructure.",
      },
      { p: "These providers may process information as necessary to provide their services." },
      { p: "SHENOVA does not sell personal information to advertisers or data brokers." },
    ],
  },
  {
    heading: "Communications",
    blocks: [
      {
        p: "If someone submits an inquiry, SHENOVA may contact them using the phone number or email they provided regarding their inquiry or requested services.",
      },
      { p: "Submitting an inquiry does not automatically enroll the person in unrelated marketing communications." },
    ],
  },
  {
    heading: "Information Retention",
    blocks: [
      {
        p: "SHENOVA may retain inquiry, customer, project, transaction, and business records for as long as reasonably necessary for providing services, maintaining records, resolving disputes, preventing fraud, and meeting legal obligations.",
      },
    ],
  },
  {
    heading: "Security",
    blocks: [
      { p: "SHENOVA uses reasonable administrative and technical measures intended to protect information." },
      { p: "No internet transmission, hosting service, database, or storage system can be guaranteed completely secure." },
    ],
  },
  {
    heading: "Privacy Choices",
    blocks: [
      {
        p: "Users may contact SHENOVA to request access to, correction of, or deletion of personal information associated with them, subject to applicable legal, security, accounting, and record-retention requirements.",
      },
      { p: "Users may also request that SHENOVA stop non-essential communications." },
    ],
  },
  {
    heading: "Third-Party Websites and Services",
    blocks: [
      { p: "SHENOVA websites may link to or integrate third-party services." },
      { p: "SHENOVA is not responsible for independent third parties' privacy practices." },
    ],
  },
  {
    heading: "Children's Privacy",
    blocks: [
      {
        p: "SHENOVA services are intended for businesses and people seeking website services and are not directed toward children under 13.",
      },
      { p: "SHENOVA does not knowingly seek to collect personal information from children under 13 through the inquiry process." },
    ],
  },
  {
    heading: "California Privacy Rights",
    blocks: [
      { p: "California residents may have additional rights under applicable California privacy laws." },
      {
        p: "Where applicable, SHENOVA will honor legally valid requests involving access, correction, deletion, or other rights required by law.",
      },
    ],
  },
  {
    heading: "Changes to Privacy Policy",
    blocks: [
      { p: "SHENOVA may update this Privacy Policy periodically and publish the current version with a revised Last Updated date." },
    ],
  },
];

export default function PrivacyPage() {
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
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-ink-muted">Last Updated: August 27, 2026</p>

        {SECTIONS.map((section, i) => (
          <LegalSection key={section.heading} index={i + 1} heading={section.heading} blocks={section.blocks} />
        ))}

        <section className="mt-10 border-t border-border pt-8 sm:mt-12 sm:pt-10">
          <h2 className="text-lg font-bold leading-snug text-ink sm:text-xl">Contact</h2>
          <p className="mt-3 text-pretty leading-relaxed text-ink-muted">
            Privacy questions or requests may be sent to:{" "}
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
