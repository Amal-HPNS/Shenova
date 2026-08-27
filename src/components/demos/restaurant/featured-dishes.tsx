import type { RestaurantDemoContent } from "@/content/demos/restaurant-demo-types";
import { EditorialImage } from "@/components/demos/shared/editorial-image";

interface FeaturedDishesProps {
  featuredDishes: RestaurantDemoContent["featuredDishes"];
}

export function FeaturedDishes({ featuredDishes }: FeaturedDishesProps) {
  return (
    <section className="bg-[#FBF6EC] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e3d5b8] bg-[#F7F1E6] px-4 py-1.5 text-xs font-medium uppercase tracking-wide text-[#8a6a52]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A23E32]" />
            {featuredDishes.eyebrow}
          </div>
          <h2 className="mt-6 font-['Fraunces_Variable'] text-balance text-3xl italic leading-tight text-[#2c1d14] sm:text-4xl">
            {featuredDishes.heading}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {featuredDishes.dishes.map((dish) => (
            <div key={dish.name}>
              <EditorialImage
                image={dish.image}
                aspect="4/5"
                className="rounded-2xl"
                sizes="(min-width: 1024px) 25vw, 45vw"
              />
              <h3 className="mt-4 font-['Fraunces_Variable'] text-lg italic text-[#2c1d14]">
                {dish.name}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#5c4636]">
                {dish.description}
              </p>
              <p className="mt-2 text-sm font-semibold text-[#A23E32]">
                {dish.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
