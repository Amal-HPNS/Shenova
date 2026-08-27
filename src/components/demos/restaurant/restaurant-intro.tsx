import type { RestaurantDemoContent } from "@/content/demos/restaurant-demo-types";

interface RestaurantIntroProps {
  intro: RestaurantDemoContent["intro"];
}

export function RestaurantIntro({ intro }: RestaurantIntroProps) {
  return (
    <section className="border-b border-[#e3d5b8] bg-[#F7F1E6] py-16 sm:py-20">
      <div className="mx-auto max-w-2xl px-6 text-center lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#e3d5b8] bg-[#FBF6EC] px-4 py-1.5 text-xs font-medium uppercase tracking-wide text-[#8a6a52]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#A23E32]" />
          {intro.eyebrow}
        </div>

        <p className="mt-6 font-['Fraunces_Variable'] text-balance text-2xl italic leading-snug text-[#2c1d14] sm:text-3xl">
          {intro.heading}
        </p>

        <p className="mx-auto mt-4 max-w-lg text-pretty leading-relaxed text-[#5c4636]">
          {intro.body}
        </p>
      </div>
    </section>
  );
}
