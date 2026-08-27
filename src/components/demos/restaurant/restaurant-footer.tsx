import type { RestaurantDemoContent } from "@/content/demos/restaurant-demo-types";

interface RestaurantFooterProps {
  brand: RestaurantDemoContent["brand"];
  nav: RestaurantDemoContent["nav"];
  visit: RestaurantDemoContent["visit"];
  footer: RestaurantDemoContent["footer"];
}

export function RestaurantFooter({ brand, nav, visit, footer }: RestaurantFooterProps) {
  return (
    <footer className="border-t border-[#e3d5b8] bg-[#2c1d14] py-14">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <p className="font-['Fraunces_Variable'] text-xl italic text-[#F7F1E6]">
              {brand.wordmark}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#C9AE86]">
              {brand.tagline}
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-2">
            {nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[#EFE3CC] transition-colors hover:text-[#F7F1E6]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="text-sm text-[#EFE3CC]">
            <p>{visit.addressLines[0]}</p>
            <p>{visit.addressLines[1]}</p>
            <a
              href={visit.phoneHref}
              className="mt-1 block transition-colors hover:text-[#F7F1E6]"
            >
              {visit.phone}
            </a>
            <a
              href={nav.primaryCta.href}
              className="mt-4 inline-flex items-center justify-center rounded-full bg-[#A23E32] px-5 py-2.5 text-sm font-semibold text-[#F7F1E6] transition-colors hover:bg-[#8B3226]"
            >
              {nav.primaryCta.label}
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="text-xs leading-relaxed text-[#8a6a52]">{footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
