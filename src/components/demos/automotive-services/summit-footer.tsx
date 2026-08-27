import type { AutomotiveServiceDemoContent } from "@/content/demos/automotive-service-demo-types";

interface SummitFooterProps {
  brand: AutomotiveServiceDemoContent["brand"];
  nav: AutomotiveServiceDemoContent["nav"];
  visit: AutomotiveServiceDemoContent["visit"];
  footer: AutomotiveServiceDemoContent["footer"];
}

export function SummitFooter({ brand, nav, visit, footer }: SummitFooterProps) {
  return (
    <footer className="border-t border-[#DCE3E8] bg-white py-14">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div>
            <p className="font-['Space_Grotesk_Variable'] text-lg font-bold tracking-tight text-[#16293F]">
              {brand.wordmark}
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#55697A]">{brand.tagline}</p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#8493A1]">Menu</p>
            <nav className="mt-3 flex flex-col gap-2">
              {nav.links.map((link) => (
                <a key={link.href} href={link.href} className="text-sm text-[#55697A] transition-colors hover:text-[#16293F]">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#8493A1]">Visit</p>
            <address className="mt-3 space-y-1 text-sm not-italic leading-relaxed text-[#55697A]">
              {visit.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a href={visit.phoneHref} className="mt-2 block text-sm text-[#55697A] transition-colors hover:text-[#16293F]">
              {visit.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-[#DCE3E8] pt-6">
          <p className="text-xs leading-relaxed text-[#8493A1]">{footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
