import Link from "next/link";
import type { RealEstateDemoContent } from "@/content/demos/real-estate-demo-types";
import { EditorialImage } from "@/components/demos/shared/editorial-image";

interface NeighborhoodsSectionProps {
  neighborhoods: RealEstateDemoContent["neighborhoods"];
}

/** No fabricated stats (school ratings, walk scores, median prices) —
 * qualitative, factual-reading-but-clearly-fictional descriptions only,
 * per the project's honesty requirements. Each card links into the
 * properties page pre-filtered to that neighborhood, so this doubles as
 * a second, geography-first way into the listings search. */
export function NeighborhoodsSection({ neighborhoods }: NeighborhoodsSectionProps) {
  return (
    <section id="neighborhoods" className="scroll-mt-20 bg-[#F6F5F2] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E0D8] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#1F5A4E]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1F5A4E]" />
            {neighborhoods.eyebrow}
          </div>
          <h2 className="mt-6 text-balance text-3xl font-bold tracking-tight text-[#1E2321] sm:text-4xl">
            {neighborhoods.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-[#5C655F]">{neighborhoods.body}</p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {neighborhoods.items.map((n) => (
            <Link
              key={n.name}
              href={`/examples/real-estate/properties?location=${encodeURIComponent(n.name)}`}
              className="group block overflow-hidden rounded-xl border border-[#E2E0D8] bg-white outline-none transition-colors hover:border-[#c7c2ab] focus-visible:ring-2 focus-visible:ring-[#1F5A4E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F5F2]"
            >
              <EditorialImage image={n.image} aspect="4/3" framed={false} sizes="(min-width: 1024px) 33vw, 90vw" />
              <div className="p-5">
                <h3 className="text-base font-bold text-[#1E2321] transition-colors group-hover:text-[#1F5A4E]">
                  {n.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C655F]">{n.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
