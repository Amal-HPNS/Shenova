import { Button } from "./ui/button";
import { WhatsAppIcon } from "./contact-icons";
import { CONTACT_WHATSAPP_HREF } from "@/lib/contact";

/**
 * Closing moment for the homepage. Reuses the same panel grammar as
 * Website Care (rounded surface card, top hairline, one restrained blue
 * glow) rather than inventing a new visual language — this section's job
 * is to feel like the most confident version of what's already on the
 * page, not a different page.
 *
 * Secondary button is a direct-contact option (WhatsApp) rather than
 * "See Pricing" — pricing is already one section up, and the more
 * useful secondary action this low on a short page is an easy way to
 * reach a real person instead of another anchor jump. Deliberately
 * still just two buttons, not three, to keep one obvious hierarchy.
 */
export function FinalCta() {
  return (
    <section
      id="cta"
      className="relative border-t border-border py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-surface px-6 py-16 text-center sm:px-12 sm:py-20 lg:py-24">
          <div
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary/10 blur-[120px]"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 text-xs font-medium text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Get started
            </div>

            <h2 className="mt-6 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl">
              Ready to get your website going?
            </h2>

            <p className="mx-auto mt-5 max-w-lg text-pretty leading-relaxed text-ink-muted">
              Tell us about your project — we&apos;ll take it from there.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                href="/start"
                variant="primary"
                className="w-full sm:w-auto"
              >
                Start Your Project
                <span aria-hidden="true">→</span>
              </Button>
              <a
                href={CONTACT_WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-surface px-6 py-3.5 text-sm font-semibold text-ink transition-all duration-200 ease-out hover:border-border-strong hover:bg-surface-hover hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background active:translate-y-0 sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
