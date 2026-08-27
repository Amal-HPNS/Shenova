import type { Metadata } from "next";
import { stoneRidge } from "@/content/demos/stone-ridge";
import { stoneRidgeProjects } from "@/content/demos/stone-ridge-projects";
import { ContractorHero } from "@/components/demos/contractors/contractor-hero";
import { ServicesSection } from "@/components/demos/contractors/services-section";
import { WhyUsSection } from "@/components/demos/contractors/why-us-section";
import { FeaturedProjects } from "@/components/demos/contractors/featured-projects";
import { ProcessSection } from "@/components/demos/contractors/process-section";
import { ServiceAreaSection } from "@/components/demos/contractors/service-area-section";
import { AboutSection } from "@/components/demos/contractors/about-section";
import { TrustSection } from "@/components/demos/contractors/trust-section";
import { FaqSection } from "@/components/demos/contractors/faq-section";
import { QuoteSection } from "@/components/demos/contractors/quote-section";

export const metadata: Metadata = {
  title: "Stone Ridge Construction — General Contractor & Home Services (SHENOVA Demo)",
  description:
    "A SHENOVA demo contractor website concept — roofing, remodeling, and concrete work, a real project gallery, and an honest quote-request experience, built to show what SHENOVA can build for a home-service business.",
  robots: { index: false, follow: false },
};

export default function ContractorsDemoPage() {
  const featuredProjects = stoneRidgeProjects.filter((p) => p.featured);

  return (
    <>
      <ContractorHero hero={stoneRidge.hero} />
      <ServicesSection services={stoneRidge.services} />
      <WhyUsSection whyUs={stoneRidge.whyUs} />
      <FeaturedProjects heading={stoneRidge.projectsHeading} projects={featuredProjects} />
      <ProcessSection process={stoneRidge.process} />
      <ServiceAreaSection serviceArea={stoneRidge.serviceArea} />
      <AboutSection about={stoneRidge.about} />
      <TrustSection trust={stoneRidge.trust} />
      <FaqSection faq={stoneRidge.faq} />
      <QuoteSection
        quote={stoneRidge.quote}
        phoneDisplay={stoneRidge.visit.phoneDisplay}
        phoneHref={stoneRidge.visit.phoneHref}
      />
    </>
  );
}
