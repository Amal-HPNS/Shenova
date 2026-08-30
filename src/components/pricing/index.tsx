import { PricingCards } from "./pricing-cards";
import { NotSureCta } from "./not-sure-cta";
import { PaymentModel } from "./payment-model";
import { WebsiteCareCallout } from "./website-care";
import { TrustSection } from "./trust-section";
import { ComparisonTable } from "./comparison-table";

/**
 * SHENOVA pricing, redesigned around one goal: make it obvious what a
 * customer gets for the price, so the pitch is never "we're cheap" —
 * it's "you can see exactly what you're getting." See the
 * pricing-redesign report for the full reasoning behind each
 * subsection and why it's ordered the way it is:
 *
 *   1. PricingCards      — the fast scan: 3 cards, ~7 lines each,
 *                          one CTA, page-count and free-logo
 *                          visually emphasized.
 *   2. NotSureCta         — the most likely next question for anyone
 *                          who didn't immediately pick a card.
 *   3. PaymentModel       — fills in the "one-time vs monthly" detail
 *                          the cards only summarize as "$X or $Y/mo".
 *   4. WebsiteCareCallout — small, optional, secondary by design.
 *   5. TrustSection       — the "no surprises" reassurance points.
 *   6. ComparisonTable    — full detail for anyone who wants it, kept
 *                          below everything else so it never has to
 *                          be scanned by someone who already decided.
 *
 * Prices/features never change here — dollar amounts still come only
 * from src/lib/pricing.ts, and every feature claim was checked against
 * the finalized /terms and /privacy content (see data.ts's header
 * comment).
 */
export function Pricing() {
  return (
    <section id="pricing" className="relative border-t border-border py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Launch pricing
          </div>

          <h2 className="mt-6 text-balance text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl">
            Know exactly what you get.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-ink-muted">
            One-time or monthly — you choose. No payment required to submit
            your project.
          </p>
        </div>

        <PricingCards />
        <NotSureCta />
        <PaymentModel />
        <WebsiteCareCallout />
        <TrustSection />
        <ComparisonTable />

        <p className="mx-auto mt-10 max-w-2xl text-pretty text-center text-xs leading-relaxed text-ink-muted sm:mt-12">
          Some features rely on outside services — payment processors,
          booking platforms, or other software — which may have their own
          fees. If your project needs a paid third-party service, we&apos;ll
          tell you before adding it.
        </p>
      </div>
    </section>
  );
}
