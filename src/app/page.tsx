import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { DemoShowcase } from "@/components/demo-showcase";
import { WhyShenova } from "@/components/why-shenova";
import { HowItWorks } from "@/components/how-it-works";
import { Pricing } from "@/components/pricing";
import { WebsiteCare } from "@/components/website-care";
import { Faq } from "@/components/faq";
import { FinalCta } from "@/components/final-cta";
import { Footer } from "@/components/footer";

// Order follows the homepage priorities in the conversion brief: what
// do you do (Hero) -> can you actually build something good (the demo
// showcase, right after Hero rather than buried lower) -> why trust us
// (WhyShenova) -> how it works -> how much (Pricing) -> Website Care
// as a secondary add-on -> FAQ -> final push -> footer.
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <DemoShowcase />
        <WhyShenova />
        <HowItWorks />
        <Pricing />
        <WebsiteCare />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
