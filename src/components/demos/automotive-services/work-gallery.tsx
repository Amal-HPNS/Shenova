"use client";

import { useState } from "react";
import type { ImageRef } from "@/content/demos/shared-demo-types";
import { EditorialImage } from "@/components/demos/shared/editorial-image";

interface WorkGalleryProps {
  images: ImageRef[];
  workLabel: string;
}

/** Same fully-controlled gallery pattern as the contractors demo's
 * ProjectGallery — one large main image, a horizontally-scrollable
 * thumbnail strip, and prev/next arrows — restyled to Summit's navy/
 * amber palette. */
export function WorkGallery({ images, workLabel }: WorkGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = images[activeIndex] ?? images[0];
  const hasMultiple = images.length > 1;

  function goTo(index: number) {
    setActiveIndex((index + images.length) % images.length);
  }

  return (
    <div>
      <div className="relative overflow-hidden rounded-xl border border-[#DCE3E8] bg-white">
        <EditorialImage image={active} aspect="4/3" framed={false} priority sizes="(min-width: 1024px) 60vw, 100vw" />

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label={`Previous photo of ${workLabel}`}
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#0F1D2A]/70 text-white outline-none transition-colors hover:bg-[#0F1D2A]/90 focus-visible:ring-2 focus-visible:ring-[#D9822B]"
            >
              <span aria-hidden="true">‹</span>
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label={`Next photo of ${workLabel}`}
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#0F1D2A]/70 text-white outline-none transition-colors hover:bg-[#0F1D2A]/90 focus-visible:ring-2 focus-visible:ring-[#D9822B]"
            >
              <span aria-hidden="true">›</span>
            </button>
            <span className="absolute bottom-3 right-3 rounded-md bg-[#0F1D2A]/70 px-2.5 py-1 text-xs font-semibold text-white">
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
              aria-label={`Show photo ${index + 1} of ${images.length} of ${workLabel}`}
              aria-current={index === activeIndex}
              className={`relative h-16 w-20 shrink-0 overflow-hidden rounded-md border outline-none transition-colors ${
                index === activeIndex ? "border-[#1F3A5C]" : "border-[#DCE3E8] hover:border-[#B7C4CC]"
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
