import type { Metadata } from "next";
import { apexAuto } from "@/content/demos/apex-auto";
import { apexAutoInventory } from "@/content/demos/apex-auto-inventory";
import { AutomotiveHero } from "@/components/demos/automotive/automotive-hero";
import { FeaturedVehicles } from "@/components/demos/automotive/featured-vehicles";
import { WhyApex } from "@/components/demos/automotive/why-apex";
import { FinancingSection } from "@/components/demos/automotive/financing-section";
import { TradeInSection } from "@/components/demos/automotive/trade-in-section";
import { AboutSection } from "@/components/demos/automotive/about-section";
import { VisitSection } from "@/components/demos/automotive/visit-section";

export const metadata: Metadata = {
  title: "Apex Auto — Premium Independent Dealership (SHENOVA Demo)",
  description:
    "A SHENOVA demo dealership website concept — inventory search, featured vehicles, financing, and trade-in, all built to show what SHENOVA can build for an auto dealer.",
  robots: { index: false, follow: false },
};

export default function AutomotiveDemoPage() {
  const featuredVehicles = apexAutoInventory.filter((v) => v.featured);

  return (
    <>
      <AutomotiveHero hero={apexAuto.hero} quickSearch={apexAuto.quickSearch} />
      <FeaturedVehicles heading={apexAuto.featuredVehiclesHeading} vehicles={featuredVehicles} />
      <WhyApex whyUs={apexAuto.whyUs} />
      <FinancingSection financing={apexAuto.financing} />
      <TradeInSection tradeIn={apexAuto.tradeIn} />
      <AboutSection about={apexAuto.about} />
      <VisitSection visit={apexAuto.visit} />
    </>
  );
}
