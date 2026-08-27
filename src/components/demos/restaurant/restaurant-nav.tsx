"use client";

import { useEffect, useState } from "react";
import type { CtaRef, NavLink } from "@/content/demos/restaurant-demo-types";

interface RestaurantNavProps {
  wordmark: string;
  links: NavLink[];
  primaryCta: CtaRef;
}

export function RestaurantNav({ wordmark, links, primaryCta }: RestaurantNavProps) {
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
          ? "border-[#e3d5b8] bg-[#F7F1E6]/90 backdrop-blur-lg"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
        <a
          href="#top"
          className={`font-['Fraunces_Variable'] text-xl italic transition-colors duration-300 ${
            scrolled ? "text-[#2c1d14]" : "text-[#FBF6EC]"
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
                  ? "text-[#5c4636] hover:text-[#2c1d14]"
                  : "text-[#F3E6D2] hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={primaryCta.href}
            className="inline-flex items-center justify-center rounded-full bg-[#A23E32] px-5 py-2.5 text-sm font-semibold text-[#F7F1E6] transition-colors hover:bg-[#8B3226]"
          >
            {primaryCta.label}
          </a>
        </div>

        <button
          type="button"
          className={`inline-flex items-center justify-center rounded-lg p-2 transition-colors duration-300 md:hidden ${
            scrolled ? "text-[#2c1d14]" : "text-[#FBF6EC]"
          }`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#e3d5b8] bg-[#F7F1E6]/98 backdrop-blur-lg md:hidden">
          <nav className="flex flex-col gap-1 px-6 py-4" aria-label="Mobile">
            <a
              href={primaryCta.href}
              onClick={() => setOpen(false)}
              className="mb-2 inline-flex w-full items-center justify-center rounded-full bg-[#A23E32] px-5 py-3 text-sm font-semibold text-[#F7F1E6]"
            >
              {primaryCta.label}
            </a>
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-[#5c4636] transition-colors hover:bg-[#EFE3CC] hover:text-[#2c1d14]"
              >
                {link.label}
              </a>
            ))}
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
