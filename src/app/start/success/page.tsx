import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { getStripeClient } from "@/lib/stripe";

export const metadata: Metadata = {
  title: "Payment Confirmation — SHENOVA",
  robots: { index: false, follow: false },
};

/**
 * The one rule this whole page exists to enforce: a customer landing
 * on this URL is NOT proof of payment. Stripe substitutes
 * {CHECKOUT_SESSION_ID} into the redirect regardless of outcome, and
 * a session_id in the URL is trivially guessable/replayable by
 * anyone. This is a Server Component specifically so it can call
 * Stripe's API itself, server-side, and render based on what Stripe
 * actually reports for that session — never based on the URL alone.
 * The real source of truth for "did this get charged" is the
 * /api/stripe/webhook handler, which is what actually sends the
 * customer's paid receipt email; this page is a status display, not
 * a confirmation trigger.
 */

function Shell({ children }: { children: React.ReactNode }) {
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
      <div className="mx-auto max-w-2xl px-6 pb-24 pt-4 sm:pt-8 lg:px-8">{children}</div>
    </main>
  );
}

function CheckIcon() {
  return (
    <div
      className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-primary bg-primary/10"
      aria-hidden="true"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </div>
  );
}

function ClockIcon() {
  return (
    <div
      className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-accent bg-accent/10"
      aria-hidden="true"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 15 14" />
      </svg>
    </div>
  );
}

function WarnIcon() {
  return (
    <div
      className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink-muted bg-surface"
      aria-hidden="true"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--ink-muted)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="8" x2="12" y2="13" />
        <line x1="12" y1="16.5" x2="12" y2="16.5" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    </div>
  );
}

interface Props {
  searchParams: Promise<{ session_id?: string | string[] }>;
}

export default async function StartSuccessPage({ searchParams }: Props) {
  const params = await searchParams;
  const sessionIdRaw = params.session_id;
  const sessionId = Array.isArray(sessionIdRaw) ? sessionIdRaw[0] : sessionIdRaw;

  if (!sessionId) {
    return (
      <Shell>
        <div className="text-center">
          <WarnIcon />
          <h1 className="mt-6 text-balance text-2xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-3xl">
            No checkout session found.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-pretty leading-relaxed text-ink-muted">
            This page is shown after completing checkout. If you were
            trying to start a project, head back to the start page.
          </p>
          <Button href="/start" variant="primary" className="mt-8">
            Go to Start a Project
          </Button>
        </div>
      </Shell>
    );
  }

  let paid = false;
  let pending = false;
  let packageLabel = "";
  let amountFormatted = "";
  let referenceId = "";
  let retrievalFailed = false;

  try {
    const stripe = getStripeClient();
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    referenceId =
      (session.metadata?.reference_id as string | undefined) ||
      session.client_reference_id ||
      "";
    packageLabel = (session.metadata?.package_label as string | undefined) || "SHENOVA Website";
    if (typeof session.amount_total === "number") {
      try {
        amountFormatted = new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: (session.currency ?? "usd").toUpperCase(),
        }).format(session.amount_total / 100);
      } catch {
        amountFormatted = `$${(session.amount_total / 100).toFixed(2)}`;
      }
    }

    if (session.payment_status === "paid") {
      paid = true;
    } else if (session.payment_status === "unpaid" && session.status === "open") {
      // Checkout session still open — customer likely navigated back
      // here manually before finishing. Not an error, just not done.
      pending = true;
    } else if (session.status === "expired") {
      pending = false;
    } else {
      // e.g. "no_payment_required" would only happen for a $0 line
      // item, which this site never creates — treat anything else
      // unrecognized the same conservative way as "not yet confirmed".
      pending = true;
    }
  } catch (err) {
    console.error("[start/success] Failed to retrieve Stripe session:", err);
    retrievalFailed = true;
  }

  if (paid) {
    return (
      <Shell>
        <div className="text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Payment confirmed
          </div>
          <CheckIcon />
          <h1 className="mt-6 text-balance text-2xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-3xl">
            Payment confirmed — your project is underway.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-pretty leading-relaxed text-ink-muted">
            We&apos;ve sent a receipt to your email with the full details. We&apos;ll
            reach out using your preferred contact method within 1–2
            business days to confirm scope and get started.
          </p>
          <dl className="mx-auto mt-6 inline-flex flex-col gap-1 rounded-xl border border-border bg-surface px-5 py-3 text-left text-sm">
            <div className="flex items-center justify-between gap-6">
              <dt className="text-ink-muted">Package</dt>
              <dd className="font-semibold text-ink">{packageLabel}</dd>
            </div>
            {amountFormatted && (
              <div className="flex items-center justify-between gap-6">
                <dt className="text-ink-muted">Amount paid</dt>
                <dd className="font-semibold text-ink">{amountFormatted}</dd>
              </div>
            )}
            {referenceId && (
              <div className="flex items-center justify-between gap-6">
                <dt className="text-ink-muted">Reference</dt>
                <dd className="font-mono text-ink">{referenceId}</dd>
              </div>
            )}
          </dl>
          <Button href="/" variant="primary" className="mt-8">
            Back to SHENOVA
          </Button>
        </div>
      </Shell>
    );
  }

  if (retrievalFailed) {
    return (
      <Shell>
        <div className="text-center">
          <ClockIcon />
          <h1 className="mt-6 text-balance text-2xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-3xl">
            Confirming your payment…
          </h1>
          <p className="mx-auto mt-4 max-w-md text-pretty leading-relaxed text-ink-muted">
            We couldn&apos;t confirm your payment status just now. If you
            completed checkout, your payment is very likely fine —
            we&apos;ll email your receipt as soon as it&apos;s confirmed. If you&apos;re
            not sure, contact us and reference your checkout session.
          </p>
          <Button href="/" variant="primary" className="mt-8">
            Back to SHENOVA
          </Button>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <div className="text-center">
        <ClockIcon />
        <h1 className="mt-6 text-balance text-2xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-3xl">
          {pending ? "Payment not yet completed." : "We couldn't confirm this payment."}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-pretty leading-relaxed text-ink-muted">
          {pending
            ? "It looks like checkout wasn't finished. No charge has been made. You can pick up right where you left off."
            : "This checkout session doesn't show a completed payment. No charge has been made. If you think this is a mistake, please contact us."}
        </p>
        <Button href="/start" variant="primary" className="mt-8">
          Return to Start a Project
        </Button>
      </div>
    </Shell>
  );
}
