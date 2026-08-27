import "./stone-ridge-fonts.css";
import { stoneRidge } from "@/content/demos/stone-ridge";
import { ContractorNav } from "@/components/demos/contractors/contractor-nav";
import { ContractorFooter } from "@/components/demos/contractors/contractor-footer";
import { MobileActionBar } from "@/components/demos/contractors/mobile-action-bar";
import { ShenovaDemoBadge } from "@/components/demos/shared/shenova-demo-badge";

/** Wraps every page under /examples/contractors (homepage, services,
 * projects, project detail) with the shared nav, footer, mobile call/
 * quote bar, and SHENOVA demo badge — same chrome-once-not-per-page
 * pattern as the restaurant and automotive layouts. */
export default function ContractorsDemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#FAFAF9] font-sans">
      <ContractorNav
        wordmark={stoneRidge.brand.wordmark}
        links={stoneRidge.nav.links}
        primaryCta={stoneRidge.nav.primaryCta}
        phoneDisplay={stoneRidge.brand.phoneDisplay}
        phoneHref={stoneRidge.visit.phoneHref}
      />

      <main className="pb-16 md:pb-0">{children}</main>

      <ContractorFooter
        brand={stoneRidge.brand}
        nav={stoneRidge.nav}
        visit={stoneRidge.visit}
        footer={stoneRidge.footer}
      />

      <MobileActionBar
        phoneDisplay={stoneRidge.brand.phoneDisplay}
        phoneHref={stoneRidge.visit.phoneHref}
        quoteHref={stoneRidge.nav.primaryCta.href}
        quoteLabel={stoneRidge.nav.primaryCta.label}
      />

      <ShenovaDemoBadge
        label={stoneRidge.demoBadge.label}
        ctaLabel={stoneRidge.demoBadge.ctaLabel}
        ctaHref={stoneRidge.demoBadge.ctaHref}
        homeHref={stoneRidge.demoBadge.homeHref}
        mobileBottomClassName="bottom-20"
      />
    </div>
  );
}
