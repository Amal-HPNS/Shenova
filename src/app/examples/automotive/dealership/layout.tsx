import "./apex-auto-fonts.css";
import { apexAuto } from "@/content/demos/apex-auto";
import { AutomotiveNav } from "@/components/demos/automotive/automotive-nav";
import { AutomotiveFooter } from "@/components/demos/automotive/automotive-footer";
import { MobileActionBar } from "@/components/demos/automotive/mobile-action-bar";
import { ShenovaDemoBadge } from "@/components/demos/shared/shenova-demo-badge";

/** Wraps every page under /examples/automotive (homepage, inventory,
 * vehicle detail) with the shared nav, footer, mobile call/shop bar,
 * and SHENOVA demo badge — so those four pieces of chrome are written
 * once and stay consistent across the whole demo instead of being
 * re-imported into every page.tsx. */
export default function AutomotiveDemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#0A0A0A] font-sans">
      <AutomotiveNav
        wordmark={apexAuto.brand.wordmark}
        links={apexAuto.nav.links}
        primaryCta={apexAuto.nav.primaryCta}
        phoneDisplay={apexAuto.brand.phoneDisplay}
        phoneHref={apexAuto.visit.phoneHref}
      />

      <main className="pb-16 md:pb-0">{children}</main>

      <AutomotiveFooter
        brand={apexAuto.brand}
        nav={apexAuto.nav}
        visit={apexAuto.visit}
        footer={apexAuto.footer}
      />

      <MobileActionBar
        phoneDisplay={apexAuto.brand.phoneDisplay}
        phoneHref={apexAuto.visit.phoneHref}
        shopHref={apexAuto.nav.primaryCta.href}
        shopLabel={apexAuto.nav.primaryCta.label}
      />

      <ShenovaDemoBadge
        label={apexAuto.demoBadge.label}
        ctaLabel={apexAuto.demoBadge.ctaLabel}
        ctaHref={apexAuto.demoBadge.ctaHref}
        homeHref={apexAuto.demoBadge.homeHref}
        mobileBottomClassName="bottom-20"
      />
    </div>
  );
}
