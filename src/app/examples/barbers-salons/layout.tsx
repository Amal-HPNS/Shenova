import "./rowan-fonts.css";
import { rowanStudio } from "@/content/demos/rowan-studio";
import { rowanStudioServices } from "@/content/demos/rowan-studio-services";
import { RowanNav } from "@/components/demos/barbers-salons/rowan-nav";
import { RowanFooter } from "@/components/demos/barbers-salons/rowan-footer";
import { MobileActionBar } from "@/components/demos/barbers-salons/mobile-action-bar";
import { ShenovaDemoBadge } from "@/components/demos/shared/shenova-demo-badge";

/** Wraps every page under /examples/barbers-salons (homepage, services,
 * booking) with the shared nav, footer, mobile call/book bar, and
 * SHENOVA demo badge — same chrome-once-not-per-page pattern as every
 * other demo layout. Unlike Harlow Realty's single-family exception,
 * this route keeps SHENOVA's own `font-sans` (Plus Jakarta Sans) on the
 * body and layers Newsreader on only where a component explicitly asks
 * for it — the majority pattern among these demos. */
export default function BarbersSalonsDemoLayout({ children }: { children: React.ReactNode }) {
  const serviceCategories = Array.from(new Set(rowanStudioServices.map((s) => s.category)));

  return (
    <div className="bg-[#FAF7F1] font-sans">
      <RowanNav
        wordmark={rowanStudio.brand.wordmark}
        links={rowanStudio.nav.links}
        primaryCta={rowanStudio.nav.primaryCta}
        phoneDisplay={rowanStudio.brand.phoneDisplay}
        phoneHref={rowanStudio.visit.phoneHref}
      />

      <main className="pb-16 md:pb-0">{children}</main>

      <RowanFooter
        brand={rowanStudio.brand}
        nav={rowanStudio.nav}
        visit={rowanStudio.visit}
        footer={rowanStudio.footer}
        serviceCategories={serviceCategories}
      />

      <MobileActionBar
        phoneDisplay={rowanStudio.brand.phoneDisplay}
        phoneHref={rowanStudio.visit.phoneHref}
        bookHref={rowanStudio.nav.primaryCta.href}
        bookLabel={rowanStudio.nav.primaryCta.label}
      />

      <ShenovaDemoBadge
        label={rowanStudio.demoBadge.label}
        ctaLabel={rowanStudio.demoBadge.ctaLabel}
        ctaHref={rowanStudio.demoBadge.ctaHref}
        homeHref={rowanStudio.demoBadge.homeHref}
        mobileBottomClassName="bottom-20"
      />
    </div>
  );
}
