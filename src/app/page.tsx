import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { DemoShowcase } from "@/components/demo-showcase";
import { Pricing } from "@/components/pricing";
import { Faq } from "@/components/faq";
import { FinalCta } from "@/components/final-cta";
import { Footer } from "@/components/footer";

// Deliberately short: every section here earns its place against one
// question — does a first-time visitor need this to decide whether to
// send an inquiry? What SHENOVA does (Hero) -> proof it can build
// something good (DemoShowcase) -> how much and how you pay (Pricing,
// which now also carries the one-line monthly explainer and the small
// Website Care callout inline, rather than as their own sections) ->
// the handful of doubts most likely to still be open (Faq) -> one
// final push (FinalCta) -> footer. "Why SHENOVA", "How It Works", and
// a full-size "Website Care" section previously lived here too, each
// re-explaining something already covered elsewhere on the page
// (personal follow-up, the 3-step process, no-payment-required, the
// one-time-vs-monthly distinction) — removed rather than trimmed, per
// the homepage-simplification report, since the goal was fewer
// sections the visitor has to scroll past, not shorter versions of
// the same sections.
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <DemoShowcase />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
