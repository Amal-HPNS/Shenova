import type { BarbersSalonsDemoContent } from "@/content/demos/barbers-salons-demo-types";

interface RowanFooterProps {
  brand: BarbersSalonsDemoContent["brand"];
  nav: BarbersSalonsDemoContent["nav"];
  visit: BarbersSalonsDemoContent["visit"];
  footer: BarbersSalonsDemoContent["footer"];
  serviceCategories: string[];
}

export function RowanFooter({ brand, nav, visit, footer, serviceCategories }: RowanFooterProps) {
  return (
    <footer className="border-t border-[#E4D9C8] bg-white py-14">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-['Newsreader_Variable'] text-lg font-semibold tracking-tight text-[#241B16]">{brand.wordmark}</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#6B5D4F]">{brand.tagline}</p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#8f8171]">Menu</p>
            <nav className="mt-3 flex flex-col gap-2">
              {nav.links.map((link) => (
                <a key={link.href} href={link.href} className="text-sm text-[#6B5D4F] transition-colors hover:text-[#241B16]">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#8f8171]">Services</p>
            <ul className="mt-3 flex flex-col gap-2">
              {serviceCategories.map((name) => (
                <li key={name} className="text-sm text-[#6B5D4F]">
                  {name}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#8f8171]">Contact</p>
            <address className="mt-3 space-y-1 text-sm not-italic leading-relaxed text-[#6B5D4F]">
              {visit.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a href={visit.phoneHref} className="mt-2 block text-sm text-[#6B5D4F] transition-colors hover:text-[#241B16]">
              {visit.phoneDisplay}
            </a>
            <a href={`mailto:${visit.email}`} className="block text-sm text-[#6B5D4F] transition-colors hover:text-[#241B16]">
              {visit.email}
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-[#E4D9C8] pt-6">
          <p className="text-xs leading-relaxed text-[#8f8171]">{footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
