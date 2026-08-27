import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Checkout Canceled — SHENOVA",
  robots: { index: false, follow: false },
};

export default function StartCanceledPage() {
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
        <div className="text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Checkout canceled
          </div>

          <h1 className="mt-6 text-balance text-2xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-3xl">
            No charge was made.
          </h1>

          <p className="mx-auto mt-4 max-w-md text-pretty leading-relaxed text-ink-muted">
            You canceled checkout before completing payment — nothing was
            charged. Your project details weren&apos;t lost; you can pick up
            right where you left off.
          </p>

          <Button href="/start" variant="primary" className="mt-8">
            Return to Start a Project
          </Button>
        </div>
      </div>
    </main>
  );
}
