import type { DealershipDemoContent } from "@/content/demos/dealership-demo-types";

interface AutomotiveFooterProps {
  brand: DealershipDemoContent["brand"];
  nav: DealershipDemoContent["nav"];
  visit: DealershipDemoContent["visit"];
  footer: DealershipDemoContent["footer"];
}

export function AutomotiveFooter({ brand, nav, visit, footer }: AutomotiveFooterProps) {
  return (
    <footer className="border-t border-white/10 bg-black py-14">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div>
            <p className="font-['Oswald_Variable'] text-lg font-semibold uppercase tracking-wide text-white">
              {brand.wordmark}
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#9AA0A8]">{brand.tagline}</p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#6B7078]">Menu</p>
            <nav className="mt-3 flex flex-col gap-2">
              {nav.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[#9AA0A8] transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#6B7078]">Visit</p>
            <address className="mt-3 space-y-1 text-sm not-italic leading-relaxed text-[#9AA0A8]">
              {visit.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a
              href={visit.phoneHref}
              className="mt-2 block text-sm text-[#9AA0A8] transition-colors hover:text-white"
            >
              {visit.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="text-xs leading-relaxed text-[#6B7078]">{footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
