import type { RestaurantDemoContent } from "@/content/demos/restaurant-demo-types";
import { EditorialImage } from "@/components/demos/shared/editorial-image";

interface RestaurantGalleryProps {
  gallery: RestaurantDemoContent["gallery"];
}

/** Explicit per-tile spans on a 6-column grid, so the gallery reads as
 * one deliberately art-directed composition (a large feature, a dense
 * cluster, a wide closer) instead of a uniform wall of identical
 * squares. Cycles if a future demo supplies more or fewer images than
 * this pattern's length. */
const TILE_SPANS = [
  "col-span-6 row-span-2 sm:col-span-4",
  "col-span-3 sm:col-span-2",
  "col-span-3 sm:col-span-2",
  "col-span-3 sm:col-span-2",
  "col-span-3 sm:col-span-2",
  "col-span-3 sm:col-span-2",
  "col-span-6 sm:col-span-4",
];

export function RestaurantGallery({ gallery }: RestaurantGalleryProps) {
  return (
    <section className="bg-[#F7F1E6] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e3d5b8] bg-[#FBF6EC] px-4 py-1.5 text-xs font-medium uppercase tracking-wide text-[#8a6a52]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A23E32]" />
            {gallery.eyebrow}
          </div>
          <h2 className="mt-6 font-['Fraunces_Variable'] text-balance text-3xl italic leading-tight text-[#2c1d14] sm:text-4xl">
            {gallery.heading}
          </h2>
        </div>

        <div className="mt-14 grid auto-rows-[9rem] grid-cols-6 gap-3 sm:auto-rows-[10rem] sm:gap-4">
          {gallery.items.map((item, index) => (
            <figure
              key={item.image.alt}
              className={`group relative overflow-hidden rounded-2xl ${
                TILE_SPANS[index % TILE_SPANS.length]
              }`}
            >
              <EditorialImage
                image={item.image}
                className="h-full w-full"
                sizes="(min-width: 1024px) 33vw, 50vw"
              />
              {item.caption && (
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-4 py-3 text-xs font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  {item.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
