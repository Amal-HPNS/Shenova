import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/logo";

export const metadata: Metadata = {
  title: "Terms of Service — SHENOVA",
  robots: { index: false, follow: false },
};

/**
 * Deliberately a placeholder, not real legal text — SHENOVA hasn't
 * supplied approved terms, a refund policy, or cancellation language
 * yet. This page exists so the footer link and the /start consent
 * checkbox have somewhere real to point, without inventing binding
 * terms on SHENOVA's behalf. Replace the body copy once real terms
 * (including refund/cancellation policy) are approved.
 */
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
        <p className="mt-4 text-pretty leading-relaxed text-ink-muted">
          This page is a placeholder. SHENOVA&apos;s full terms of
          service — including payment terms, project scope, delivery
          expectations, and our refund/cancellation policy — are being
          finalized and will replace this notice.
        </p>
        <p className="mt-4 text-pretty leading-relaxed text-ink-muted">
          If you have questions about an order, a package you&apos;ve
          purchased, or anything else before formal terms are posted,
          please contact us directly — we&apos;re glad to answer them.
        </p>
      </div>
    </main>
  );
}
