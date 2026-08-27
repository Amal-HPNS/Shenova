import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { WhatWeBuild } from "@/components/what-we-build";
import { WhyShenova } from "@/components/why-shenova";
import { HowItWorks } from "@/components/how-it-works";
import { Portfolio } from "@/components/portfolio";
import { Pricing } from "@/components/pricing";
import { WebsiteCare } from "@/components/website-care";
import { Faq } from "@/components/faq";
import { FinalCta } from "@/components/final-cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <WhatWeBuild />
        <WhyShenova />
        <HowItWorks />
        <Portfolio />
        <Pricing />
        <WebsiteCare />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
