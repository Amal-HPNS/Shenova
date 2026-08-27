import type { Metadata } from "next";
import { emberKitchen } from "@/content/demos/ember-kitchen";
import { ShenovaDemoBadge } from "@/components/demos/shared/shenova-demo-badge";
import { RestaurantNav } from "@/components/demos/restaurant/restaurant-nav";
import { RestaurantHero } from "@/components/demos/restaurant/restaurant-hero";
import { RestaurantIntro } from "@/components/demos/restaurant/restaurant-intro";
import { FeaturedDishes } from "@/components/demos/restaurant/featured-dishes";
import { MenuPreview } from "@/components/demos/restaurant/menu-preview";
import { RestaurantStory } from "@/components/demos/restaurant/restaurant-story";
import { RestaurantGallery } from "@/components/demos/restaurant/restaurant-gallery";
import { RestaurantVisit } from "@/components/demos/restaurant/restaurant-visit";
import { ReservationDemo } from "@/components/demos/restaurant/reservation-demo";
import { RestaurantFooter } from "@/components/demos/restaurant/restaurant-footer";

export const metadata: Metadata = {
  title: `${emberKitchen.brand.name} — A SHENOVA Restaurant Demo`,
  description:
    "A fictional restaurant concept built by SHENOVA to demonstrate what a real restaurant website could look like.",
  // Ember Kitchen isn't a real business — keep it out of search results
  // rather than let it get indexed as if it were one.
  robots: { index: false, follow: false },
};

/**
 * The first entry in the SHENOVA industry demo library. Every piece of
 * Ember Kitchen–specific copy lives in src/content/demos/ember-kitchen.ts;
 * this file only composes components and passes that content through —
 * see that file's header comment for the reuse story.
 */
export default function RestaurantDemoPage() {
  const c = emberKitchen;

  return (
    <div className="bg-[#F7F1E6]">
      <RestaurantNav wordmark={c.brand.wordmark} links={c.nav.links} primaryCta={c.nav.primaryCta} />
      <main>
        <RestaurantHero hero={c.hero} />
        <RestaurantIntro intro={c.intro} />
        <FeaturedDishes featuredDishes={c.featuredDishes} />
        <MenuPreview menu={c.menu} />
        <RestaurantStory story={c.story} />
        <RestaurantGallery gallery={c.gallery} />
        <RestaurantVisit visit={c.visit} />
        <ReservationDemo
          reservations={c.reservations}
          phone={c.visit.phone}
          phoneHref={c.visit.phoneHref}
        />
      </main>
      <RestaurantFooter brand={c.brand} nav={c.nav} visit={c.visit} footer={c.footer} />

      <ShenovaDemoBadge
        label={c.demoBadge.label}
        ctaLabel={c.demoBadge.ctaLabel}
        ctaHref={c.demoBadge.ctaHref}
        homeHref={c.demoBadge.homeHref}
      />
    </div>
  );
}
