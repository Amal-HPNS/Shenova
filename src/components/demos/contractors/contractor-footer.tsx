import type { ContractorDemoContent } from "@/content/demos/contractor-demo-types";

interface ContractorFooterProps {
  brand: ContractorDemoContent["brand"];
  nav: ContractorDemoContent["nav"];
  visit: ContractorDemoContent["visit"];
  footer: ContractorDemoContent["footer"];
}

export function ContractorFooter({ brand, nav, visit, footer }: ContractorFooterProps) {
  return (
    <footer className="border-t border-[#E4E0D3] bg-white py-14">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div>
            <p className="font-['Archivo_Variable'] text-lg font-bold tracking-tight text-[#2B2B28]">
              {brand.wordmark}
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#6B6558]">{brand.tagline}</p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#8a8272]">Menu</p>
            <nav className="mt-3 flex flex-col gap-2">
              {nav.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[#6B6558] transition-colors hover:text-[#2B2B28]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#8a8272]">Visit</p>
            <address className="mt-3 space-y-1 text-sm not-italic leading-relaxed text-[#6B6558]">
              {visit.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a
              href={visit.phoneHref}
              className="mt-2 block text-sm text-[#6B6558] transition-colors hover:text-[#2B2B28]"
            >
              {visit.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-[#E4E0D3] pt-6">
          <p className="text-xs leading-relaxed text-[#8a8272]">{footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
