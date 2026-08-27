"use client";

import { useEffect, useState } from "react";
import type { CtaRef, NavLink } from "@/content/demos/dealership-demo-types";

interface AutomotiveNavProps {
  wordmark: string;
  links: NavLink[];
  primaryCta: CtaRef;
  phoneDisplay: string;
  phoneHref: string;
}

/** Unlike the restaurant nav, text color never has to flip — the hero
 * behind this nav is already near-black, so white text stays legible
 * whether scrolled or not. `scrolled` only toggles a solid background
 * + hairline border, for a clean sticky-nav feel once you're off the
 * hero. */
export function AutomotiveNav({
  wordmark,
  links,
  primaryCta,
  phoneDisplay,
  phoneHref,
}: AutomotiveNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        scrolled
          ? "border-white/10 bg-[#0A0A0A]/95 backdrop-blur-lg"
          : "border-transparent bg-gradient-to-b from-black/60 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
        <a
          href="/examples/automotive/dealership"
          className="font-['Oswald_Variable'] text-xl font-semibold uppercase tracking-wide text-white"
        >
          {wordmark}
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#C6CAD0] transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href={phoneHref}
            className="text-sm font-semibold text-[#C6CAD0] transition-colors hover:text-white"
          >
            {phoneDisplay}
          </a>
          <a
            href={primaryCta.href}
            className="inline-flex items-center justify-center rounded-md bg-[#E11D2E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C81826]"
          >
            {primaryCta.label}
          </a>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-white md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0A0A0A] md:hidden">
          <nav className="flex flex-col gap-1 px-6 py-4" aria-label="Mobile">
            <a
              href={primaryCta.href}
              onClick={() => setOpen(false)}
              className="mb-2 inline-flex w-full items-center justify-center rounded-md bg-[#E11D2E] px-5 py-3 text-sm font-semibold text-white"
            >
              {primaryCta.label}
            </a>
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-[#C6CAD0] transition-colors hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href={phoneHref}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-sm font-medium text-[#C6CAD0] transition-colors hover:bg-white/5 hover:text-white"
            >
              {phoneDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

function MenuIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="6" y1="18" x2="18" y2="6" />
    </svg>
  );
}
