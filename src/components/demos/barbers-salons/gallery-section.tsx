import type { BarbersSalonsDemoContent, GalleryImage } from "@/content/demos/barbers-salons-demo-types";
import { EditorialImage } from "@/components/demos/shared/editorial-image";

interface GallerySectionProps {
  galleryHeading: BarbersSalonsDemoContent["galleryHeading"];
  gallery: GalleryImage[];
}

/** A repeating span pattern (not a uniform card grid) so the gallery
 * reads as an intentionally composed editorial layout — a mix of tall,
 * wide, and standard cells — rather than a row of identical rectangles.
 * `grid-flow-dense` lets later, smaller cells backfill any gaps the
 * pattern leaves. Purely visual variety; `category` on each image isn't
 * used here (see rowan-studio-gallery.ts for what it's for). */
const SPAN_PATTERN = [
  "row-span-2",
  "",
  "",
  "col-span-2",
  "",
  "row-span-2",
  "",
  "col-span-2",
  "",
  "row-span-2",
  "",
  "",
];

export function GallerySection({ galleryHeading, gallery }: GallerySectionProps) {
  return (
    <section id="gallery" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E4D9C8] bg-[#FAF7F1] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#6B2737]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6B2737]" />
            {galleryHeading.eyebrow}
          </div>
          <h2 className="mt-6 text-balance font-['Newsreader_Variable'] text-3xl font-semibold tracking-tight text-[#241B16] sm:text-4xl">
            {galleryHeading.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-[#6B5D4F]">{galleryHeading.body}</p>
        </div>

        <div className="mt-12 grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[170px] sm:grid-cols-3 sm:gap-4 [grid-auto-flow:dense]">
          {gallery.map((item, i) => (
            <div key={i} className={SPAN_PATTERN[i % SPAN_PATTERN.length]}>
              <EditorialImage
                image={item.image}
                framed={false}
                className="h-full w-full"
                sizes="(min-width: 1024px) 33vw, 50vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
