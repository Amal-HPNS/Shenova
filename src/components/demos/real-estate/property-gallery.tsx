"use client";

import { useState } from "react";
import type { ImageRef } from "@/content/demos/shared-demo-types";
import { EditorialImage } from "@/components/demos/shared/editorial-image";

interface PropertyGalleryProps {
  images: ImageRef[];
  propertyLabel: string;
}

/** Same fully-controlled gallery pattern as the contractor and
 * automotive demos — one large main image, a horizontally-scrollable
 * thumbnail strip, and prev/next arrows — restyled to Harlow's bright
 * teal/gold palette. */
export function PropertyGallery({ images, propertyLabel }: PropertyGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = images[activeIndex] ?? images[0];
  const hasMultiple = images.length > 1;

  function goTo(index: number) {
    setActiveIndex((index + images.length) % images.length);
  }

  return (
    <div>
      <div className="relative overflow-hidden rounded-xl border border-[#E2E0D8] bg-white">
        <EditorialImage image={active} aspect="4/3" framed={false} priority sizes="(min-width: 1024px) 60vw, 100vw" />

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label={`Previous photo of ${propertyLabel}`}
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white outline-none transition-colors hover:bg-black/75 focus-visible:ring-2 focus-visible:ring-[#C99A44]"
            >
              <span aria-hidden="true">‹</span>
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label={`Next photo of ${propertyLabel}`}
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white outline-none transition-colors hover:bg-black/75 focus-visible:ring-2 focus-visible:ring-[#C99A44]"
            >
              <span aria-hidden="true">›</span>
            </button>
            <span className="absolute bottom-3 right-3 rounded-md bg-black/55 px-2.5 py-1 text-xs font-semibold text-white">
              {activeIndex + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {hasMultiple && (
        <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
          {images.map((image, index) => (
            <button
              key={`${image.alt}-${index}`}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Show photo ${index + 1} of ${images.length} of ${propertyLabel}`}
              aria-current={index === activeIndex}
              className={`relative h-16 w-20 shrink-0 overflow-hidden rounded-md border outline-none transition-colors ${
                index === activeIndex ? "border-[#1F5A4E]" : "border-[#E2E0D8] hover:border-[#c7c2ab]"
              }`}
            >
              <EditorialImage image={image} aspect="4/3" framed={false} sizes="80px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
