import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/contact-icons";
import { CONTACT_WHATSAPP_HREF } from "@/lib/contact";

/**
 * A trust signal, not a sales tactic: tells undecided visitors SHENOVA
 * will point them to the cheapest package that actually fits, rather
 * than steering everyone toward Max. Two contact options (Start
 * Project primary, WhatsApp secondary) mirror the final-cta.tsx
 * pattern for the same reason — one obvious primary action, one easy
 * direct-contact alternative, never three competing buttons.
 */
export function NotSureCta() {
  return (
    <div className="mx-auto mt-12 max-w-2xl rounded-2xl border border-border bg-surface/60 px-6 py-8 text-center sm:mt-14 sm:px-10 sm:py-10">
      <h3 className="text-balance text-lg font-bold leading-snug text-ink sm:text-xl">
        Not sure which package you need?
      </h3>
      <p className="mx-auto mt-2.5 max-w-md text-pretty text-sm leading-relaxed text-ink-muted">
        Tell us about your business and what you want your website to do.
        We&apos;ll recommend the lowest-priced package that fits your needs.
      </p>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button href="/start" variant="primary" className="w-full sm:w-auto">
          Start Project
        </Button>
        <a
          href={CONTACT_WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 text-sm font-semibold text-ink transition-all duration-200 ease-out hover:border-border-strong hover:bg-surface-hover hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background active:translate-y-0 sm:w-auto"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Message on WhatsApp
        </a>
      </div>
      <p className="mt-4 text-xs text-ink-muted">
        No payment required to start an inquiry.
      </p>
    </div>
  );
}
