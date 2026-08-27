import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { ProjectRequestForm } from "@/components/start/project-request-form";

export const metadata: Metadata = {
  title: "Start Your Project — SHENOVA",
  description: "Tell us about your business and what you're looking for. SHENOVA will review your project and follow up with next steps.",
};

interface StartPageProps {
  // Read via the Server Component's searchParams prop rather than the
  // client-side useSearchParams() hook — Next.js requires a Suspense
  // boundary around the latter for static builds, and this avoids
  // that entirely while still letting a query param (from Pricing's
  // "Choose Starter" etc.) pre-select a package on the form below.
  searchParams: Promise<{ package?: string | string[]; care?: string | string[] }>;
}

export default async function StartPage({ searchParams }: StartPageProps) {
  const params = await searchParams;
  const initialPackage = Array.isArray(params.package) ? params.package[0] : params.package;
  const initialCare = Array.isArray(params.care) ? params.care[0] : params.care;

  return (
    <main className="min-h-screen">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-6 py-6 lg:px-8">
        <Logo />
        <Link href="/" className="text-sm font-medium text-ink-muted transition-colors hover:text-ink">
          <span className="sm:hidden">← Home</span>
          <span className="hidden sm:inline">← Back to homepage</span>
        </Link>
      </header>
      <div className="mx-auto max-w-3xl px-6 pb-24 pt-4 sm:pt-8 lg:px-8">
        <ProjectRequestForm initialPackage={initialPackage} initialCare={initialCare} />
      </div>
    </main>
  );
}
