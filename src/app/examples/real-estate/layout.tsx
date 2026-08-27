import "./harlow-fonts.css";
import { harlowRealty } from "@/content/demos/harlow-realty";
import { HarlowNav } from "@/components/demos/real-estate/harlow-nav";
import { HarlowFooter } from "@/components/demos/real-estate/harlow-footer";
import { MobileActionBar } from "@/components/demos/real-estate/mobile-action-bar";
import { ShenovaDemoBadge } from "@/components/demos/shared/shenova-demo-badge";

/** Wraps every page under /examples/real-estate (homepage, properties,
 * property detail) with the shared nav, footer, mobile call/view-
 * properties bar, and SHENOVA demo badge — same chrome-once-not-per-page
 * pattern as the restaurant, automotive, and contractor layouts. Unlike
 * those three demos, the outer wrapper sets `font-['Inter_Variable']`
 * directly instead of `font-sans` — Harlow's brief calls for a single
 * clean sans-serif system carrying both headings and body copy, not a
 * display-face-on-headings/body-stays-SHENOVA's-Jakarta-Sans split like
 * the other demos use, so nothing on this route falls back to
 * SHENOVA's own brand font. */
export default function RealEstateDemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-white font-['Inter_Variable']">
      <HarlowNav
        wordmark={harlowRealty.brand.wordmark}
        links={harlowRealty.nav.links}
        primaryCta={harlowRealty.nav.primaryCta}
        phoneDisplay={harlowRealty.brand.phoneDisplay}
        phoneHref={harlowRealty.visit.phoneHref}
      />

      <main className="pb-16 md:pb-0">{children}</main>

      <HarlowFooter
        brand={harlowRealty.brand}
        nav={harlowRealty.nav}
        visit={harlowRealty.visit}
        footer={harlowRealty.footer}
        neighborhoods={harlowRealty.neighborhoods.items.map((n) => n.name)}
      />

      <MobileActionBar
        phoneDisplay={harlowRealty.brand.phoneDisplay}
        phoneHref={harlowRealty.visit.phoneHref}
        propertiesHref={harlowRealty.nav.primaryCta.href}
        propertiesLabel={harlowRealty.nav.primaryCta.label}
      />

      <ShenovaDemoBadge
        label={harlowRealty.demoBadge.label}
        ctaLabel={harlowRealty.demoBadge.ctaLabel}
        ctaHref={harlowRealty.demoBadge.ctaHref}
        homeHref={harlowRealty.demoBadge.homeHref}
        mobileBottomClassName="bottom-20"
      />
    </div>
  );
}
