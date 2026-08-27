import type { RealEstateDemoContent } from "@/content/demos/real-estate-demo-types";

interface HarlowFooterProps {
  brand: RealEstateDemoContent["brand"];
  nav: RealEstateDemoContent["nav"];
  visit: RealEstateDemoContent["visit"];
  footer: RealEstateDemoContent["footer"];
  neighborhoods: string[];
}

export function HarlowFooter({ brand, nav, visit, footer, neighborhoods }: HarlowFooterProps) {
  return (
    <footer className="border-t border-[#E2E0D8] bg-white py-14">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-lg font-bold tracking-tight text-[#1E2321]">{brand.wordmark}</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#5C655F]">{brand.tagline}</p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#8f9188]">Menu</p>
            <nav className="mt-3 flex flex-col gap-2">
              {nav.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[#5C655F] transition-colors hover:text-[#1E2321]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#8f9188]">Service Areas</p>
            <ul className="mt-3 flex flex-col gap-2">
              {neighborhoods.map((name) => (
                <li key={name} className="text-sm text-[#5C655F]">
                  {name}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#8f9188]">Contact</p>
            <address className="mt-3 space-y-1 text-sm not-italic leading-relaxed text-[#5C655F]">
              {visit.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a href={visit.phoneHref} className="mt-2 block text-sm text-[#5C655F] transition-colors hover:text-[#1E2321]">
              {visit.phoneDisplay}
            </a>
            <a href={`mailto:${visit.email}`} className="block text-sm text-[#5C655F] transition-colors hover:text-[#1E2321]">
              {visit.email}
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-[#E2E0D8] pt-6">
          <p className="text-xs leading-relaxed text-[#8f9188]">{footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
