import type { Metadata } from "next";
import { harlowRealty } from "@/content/demos/harlow-realty";
import { harlowRealtyProperties } from "@/content/demos/harlow-realty-properties";
import { HarlowHero } from "@/components/demos/real-estate/harlow-hero";
import { FeaturedListings } from "@/components/demos/real-estate/featured-listings";
import { BuySellSection } from "@/components/demos/real-estate/buy-sell-section";
import { NeighborhoodsSection } from "@/components/demos/real-estate/neighborhoods-section";
import { TeamSection } from "@/components/demos/real-estate/team-section";
import { WhyUsSection } from "@/components/demos/real-estate/why-us-section";
import { ContactCtaSection } from "@/components/demos/real-estate/contact-cta-section";

export const metadata: Metadata = {
  title: "Harlow Realty Group — Homes in Fairhaven (SHENOVA Demo)",
  description:
    "A SHENOVA demo real-estate website concept — property search, featured listings, neighborhoods, and an honest buyer/seller experience, built to show what SHENOVA can build for an agent or small brokerage.",
  robots: { index: false, follow: false },
};

export default function RealEstateDemoPage() {
  const featuredProperties = harlowRealtyProperties.filter((p) => p.featured);

  return (
    <>
      <HarlowHero hero={harlowRealty.hero} />
      <FeaturedListings heading={harlowRealty.featuredListingsHeading} properties={featuredProperties} />
      <BuySellSection buySell={harlowRealty.buySell} />
      <NeighborhoodsSection neighborhoods={harlowRealty.neighborhoods} />
      <TeamSection team={harlowRealty.team} />
      <WhyUsSection whyUs={harlowRealty.whyUs} />
      <ContactCtaSection contactCta={harlowRealty.contactCta} />
    </>
  );
}
