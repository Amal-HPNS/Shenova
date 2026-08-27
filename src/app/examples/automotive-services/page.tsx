import type { Metadata } from "next";
import { summitAutoCare } from "@/content/demos/summit-auto-care";
import { summitAutoCareWork } from "@/content/demos/summit-auto-care-work";
import { SummitHero } from "@/components/demos/automotive-services/summit-hero";
import { ServicesSection } from "@/components/demos/automotive-services/services-section";
import { CommonProblemsSection } from "@/components/demos/automotive-services/common-problems-section";
import { WhyUsSection } from "@/components/demos/automotive-services/why-us-section";
import { FeaturedWork } from "@/components/demos/automotive-services/featured-work";
import { ProcessSection } from "@/components/demos/automotive-services/process-section";
import { AboutSection } from "@/components/demos/automotive-services/about-section";
import { TrustSection } from "@/components/demos/automotive-services/trust-section";
import { VisitSection } from "@/components/demos/automotive-services/visit-section";
import { FaqSection } from "@/components/demos/automotive-services/faq-section";
import { RequestServiceSection } from "@/components/demos/automotive-services/request-service-section";
import { FinalCtaSection } from "@/components/demos/automotive-services/final-cta-section";

export const metadata: Metadata = {
  title: "Summit Auto Care — General Auto Repair & Maintenance (SHENOVA Demo)",
  description:
    "A SHENOVA demo automotive service website concept — diagnostics, brakes, and general repair, a real completed-work gallery, and an honest request-service experience, built to show what SHENOVA can build for an automotive shop.",
  robots: { index: false, follow: false },
};

const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  summitAutoCare.visit.addressLines.slice(0, 2).join(", "),
)}`;

export default function AutomotiveServicesDemoPage() {
  const featuredWork = summitAutoCareWork.filter((w) => w.featured);

  return (
    <>
      <SummitHero hero={summitAutoCare.hero} />
      <ServicesSection services={summitAutoCare.services} limit={6} />
      <CommonProblemsSection commonProblems={summitAutoCare.commonProblems} />
      <WhyUsSection whyUs={summitAutoCare.whyUs} />
      <FeaturedWork heading={summitAutoCare.workHeading} work={featuredWork} />
      <ProcessSection process={summitAutoCare.process} />
      <AboutSection about={summitAutoCare.about} />
      <TrustSection trust={summitAutoCare.trust} />
      <VisitSection visit={summitAutoCare.visit} directionsHref={directionsHref} />
      <FaqSection faq={summitAutoCare.faq} />
      <RequestServiceSection
        requestService={summitAutoCare.requestService}
        phoneDisplay={summitAutoCare.visit.phoneDisplay}
        phoneHref={summitAutoCare.visit.phoneHref}
      />
      <FinalCtaSection finalCta={summitAutoCare.finalCta} />
    </>
  );
}
