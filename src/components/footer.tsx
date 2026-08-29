import Link from "next/link";
import { Logo } from "./logo";
import { Button } from "./ui/button";
import { PhoneIcon, WhatsAppIcon } from "./contact-icons";
import {
  CONTACT_EMAIL,
  CONTACT_EMAIL_HREF,
  CONTACT_PHONE_DISPLAY,
  CONTACT_TEL_HREF,
  CONTACT_WHATSAPP_HREF,
} from "@/lib/contact";

const exploreLinks = [
  { label: "Our Work", href: "#demos" },
  { label: "Pricing", href: "#pricing" },
  { label: "Website Care", href: "#care" },
  { label: "FAQ", href: "#faq" },
];

/**
 * Privacy/Terms link to the finalized policy pages at /privacy and
 * /terms (see those pages for the approved content and last-updated
 * date). Direct-contact info (phone, WhatsApp, email) lives in its own
 * compact row below the main grid rather than as a fourth column —
 * three short links read as one tidy line instead of crowding the
 * footer with another block. There are no social links since no
 * accounts are actually configured.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-8">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-pretty text-sm leading-relaxed text-ink-muted">
              Professional websites built fast, designed around your
              business, and ready to grow with you.
            </p>
            <Button href="/start" variant="primary" className="mt-6">
              Start Your Project
            </Button>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Explore
            </p>
            <ul className="mt-4 space-y-1">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-block py-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Legal
            </p>
            <ul className="mt-4 space-y-1">
              <li>
                <Link
                  href="/privacy"
                  className="inline-block py-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
                >
                  Privacy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="inline-block py-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
                >
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-border pt-8 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-muted">
            © {year} SHENOVA. All rights reserved.
          </p>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <li>
              <a
                href={CONTACT_TEL_HREF}
                className="inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
                aria-label={`Call SHENOVA at ${CONTACT_PHONE_DISPLAY}`}
              >
                <PhoneIcon className="h-4 w-4 text-primary" />
                {CONTACT_PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a
                href={CONTACT_WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
                aria-label="Message SHENOVA on WhatsApp"
              >
                <WhatsAppIcon className="h-4 w-4 text-primary" />
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={CONTACT_EMAIL_HREF}
                className="text-sm text-ink-muted transition-colors hover:text-ink"
              >
                {CONTACT_EMAIL}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
