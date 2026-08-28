import Link from "next/link";
import { Logo } from "./logo";
import { Button } from "./ui/button";

const exploreLinks = [
  { label: "What We Build", href: "#what-we-build" },
  { label: "Why SHENOVA", href: "#why-shenova" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Examples", href: "#examples" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

/**
 * Privacy/Terms now link to real (placeholder-content) pages at
 * /privacy and /terms — see those pages' own comments for why the
 * content itself is still a placeholder pending real legal review.
 * Contact is omitted entirely for now rather than shipping an
 * unconfirmed email address, and there are no social links since no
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

        <div className="mt-14 border-t border-border pt-8 sm:mt-16">
          <p className="text-sm text-ink-muted">
            © {year} SHENOVA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
