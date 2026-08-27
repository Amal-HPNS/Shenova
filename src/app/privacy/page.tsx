import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/logo";

export const metadata: Metadata = {
  title: "Privacy Policy — SHENOVA",
  robots: { index: false, follow: false },
};

/**
 * Deliberately a placeholder, not real legal text — SHENOVA hasn't
 * supplied an approved privacy policy yet. This page exists so the
 * footer link and the /start consent checkbox have somewhere real to
 * point, without silently publishing legally-binding language nobody
 * signed off on. Replace the body copy once real policy text is
 * approved.
 */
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
        <p className="mt-4 text-pretty leading-relaxed text-ink-muted">
          This page is a placeholder. SHENOVA&apos;s full privacy policy —
          covering what information we collect through this site (like
          project request forms and checkout), how it&apos;s used, and how
          it&apos;s protected — is being finalized and will replace this
          notice.
        </p>
        <p className="mt-4 text-pretty leading-relaxed text-ink-muted">
          In the meantime: information submitted through our project
          request or checkout forms is used only to respond to your
          request and deliver your project. Payment is processed
          securely by Stripe — SHENOVA never sees or stores your card
          details.
        </p>
        <p className="mt-8 text-sm text-ink-muted">
          Questions about your data? Contact us and we&apos;ll be glad to
          help.
        </p>
      </div>
    </main>
  );
}
