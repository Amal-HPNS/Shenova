import type { RestaurantDemoContent } from "@/content/demos/restaurant-demo-types";
import { EditorialImage } from "@/components/demos/shared/editorial-image";

interface RestaurantStoryProps {
  story: RestaurantDemoContent["story"];
}

export function RestaurantStory({ story }: RestaurantStoryProps) {
  const [imageA, imageB] = story.images;

  return (
    <section id="story" className="bg-[#FBF6EC] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="grid grid-cols-5 gap-4">
            {imageA && (
              <EditorialImage
                image={imageA}
                aspect="3/4"
                className="col-span-3 rounded-2xl"
                sizes="(min-width: 1024px) 30vw, 55vw"
              />
            )}
            {imageB && (
              <EditorialImage
                image={imageB}
                aspect="3/4"
                className="col-span-2 mt-10 rounded-2xl"
                sizes="(min-width: 1024px) 20vw, 35vw"
              />
            )}
          </div>

          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e3d5b8] bg-[#F7F1E6] px-4 py-1.5 text-xs font-medium uppercase tracking-wide text-[#8a6a52]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A23E32]" />
              {story.eyebrow}
            </div>
            <h2 className="mt-6 font-['Fraunces_Variable'] text-balance text-3xl italic leading-tight text-[#2c1d14] sm:text-4xl">
              {story.heading}
            </h2>
            <div className="mt-5 space-y-4">
              {story.paragraphs.map((p, i) => (
                <p key={i} className="text-pretty leading-relaxed text-[#5c4636]">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
