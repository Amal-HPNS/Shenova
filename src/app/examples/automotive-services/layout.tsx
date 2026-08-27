import "./summit-auto-care-fonts.css";
import { summitAutoCare } from "@/content/demos/summit-auto-care";
import { SummitNav } from "@/components/demos/automotive-services/summit-nav";
import { SummitFooter } from "@/components/demos/automotive-services/summit-footer";
import { SummitMobileActionBar } from "@/components/demos/automotive-services/summit-mobile-action-bar";
import { ShenovaDemoBadge } from "@/components/demos/shared/shenova-demo-badge";

const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  summitAutoCare.visit.addressLines.slice(0, 2).join(", "),
)}`;

/** Wraps every page under /examples/automotive-services (homepage,
 * services, work, work detail) with the shared nav, footer, mobile
 * Call/Directions/Request-Service bar, and SHENOVA demo badge — same
 * chrome-once-not-per-page pattern as every other SHENOVA demo layout. */
export default function AutomotiveServicesDemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#F4F6F7] font-sans">
      <SummitNav
        wordmark={summitAutoCare.brand.wordmark}
        links={summitAutoCare.nav.links}
        primaryCta={summitAutoCare.nav.primaryCta}
        phoneDisplay={summitAutoCare.brand.phoneDisplay}
        phoneHref={summitAutoCare.visit.phoneHref}
      />

      <main className="pb-16 md:pb-0">{children}</main>

      <SummitFooter
        brand={summitAutoCare.brand}
        nav={summitAutoCare.nav}
        visit={summitAutoCare.visit}
        footer={summitAutoCare.footer}
      />

      <SummitMobileActionBar
        phoneDisplay={summitAutoCare.brand.phoneDisplay}
        phoneHref={summitAutoCare.visit.phoneHref}
        directionsHref={directionsHref}
        requestServiceHref={summitAutoCare.nav.primaryCta.href}
      />

      <ShenovaDemoBadge
        label={summitAutoCare.demoBadge.label}
        ctaLabel={summitAutoCare.demoBadge.ctaLabel}
        ctaHref={summitAutoCare.demoBadge.ctaHref}
        homeHref={summitAutoCare.demoBadge.homeHref}
        mobileBottomClassName="bottom-20"
      />
    </div>
  );
}
