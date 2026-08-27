"use client";

import { useEffect, useState } from "react";
import type { CtaRef, NavLink } from "@/content/demos/contractor-demo-types";

interface ContractorNavProps {
  wordmark: string;
  links: NavLink[];
  primaryCta: CtaRef;
  phoneDisplay: string;
  phoneHref: string;
}

/** Like the restaurant nav, text color flips on scroll — the hero
 * behind this nav is a photo with a dark top scrim (see
 * ContractorHero) so white text reads fine pre-scroll, but the rest of
 * the page is bright, so the nav needs to flip to dark-on-light once
 * it leaves the hero and sits over page content. */
export function ContractorNav({
  wordmark,
  links,
  primaryCta,
  phoneDisplay,
  phoneHref,
}: ContractorNavProps) {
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
          ? "border-[#E4E0D3] bg-[#FAFAF9]/95 backdrop-blur-lg"
          : "border-transparent bg-gradient-to-b from-black/50 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
        <a
          href="/examples/contractors"
          className={`font-['Archivo_Variable'] text-xl font-bold tracking-tight transition-colors duration-300 ${
            scrolled ? "text-[#2B2B28]" : "text-white"
          }`}
        >
          {wordmark}
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors duration-300 ${
                scrolled
                  ? "text-[#6B6558] hover:text-[#2B2B28]"
                  : "text-white/85 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href={phoneHref}
            className={`text-sm font-semibold transition-colors duration-300 ${
              scrolled ? "text-[#6B6558] hover:text-[#2B2B28]" : "text-white/85 hover:text-white"
            }`}
          >
            {phoneDisplay}
          </a>
          <a
            href={primaryCta.href}
            className="inline-flex items-center justify-center rounded-md bg-[#7C6A4D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#675940]"
          >
            {primaryCta.label}
          </a>
        </div>

        <button
          type="button"
          className={`inline-flex items-center justify-center rounded-lg p-2 transition-colors duration-300 md:hidden ${
            scrolled ? "text-[#2B2B28]" : "text-white"
          }`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#E4E0D3] bg-[#FAFAF9]/98 backdrop-blur-lg md:hidden">
          <nav className="flex flex-col gap-1 px-6 py-4" aria-label="Mobile">
            <a
              href={primaryCta.href}
              onClick={() => setOpen(false)}
              className="mb-2 inline-flex w-full items-center justify-center rounded-md bg-[#7C6A4D] px-5 py-3 text-sm font-semibold text-white"
            >
              {primaryCta.label}
            </a>
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-[#6B6558] transition-colors hover:bg-[#F1ECDF] hover:text-[#2B2B28]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={phoneHref}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-sm font-medium text-[#6B6558] transition-colors hover:bg-[#F1ECDF] hover:text-[#2B2B28]"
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
