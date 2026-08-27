"use client";

import { useState } from "react";
import type { ImageRef } from "@/content/demos/shared-demo-types";
import { EditorialImage } from "@/components/demos/shared/editorial-image";

interface BeforeAfterSliderProps {
  before: ImageRef;
  after: ImageRef;
  workLabel: string;
}

/** A draggable before/after comparison for flagship case-study jobs
 * (a brake job's worn-vs-new rotor, a corroded-vs-clean battery
 * terminal). Fully controlled by a single 0–100 "reveal" percentage —
 * no gesture library, just pointer events on a range input layered
 * over the images, which also makes it keyboard-accessible for free (a
 * native <input type="range"> gets arrow-key support automatically).
 * The "before" layer is full-size and clipped with `clip-path` (not
 * resized/re-cropped by shrinking its own width), so it never distorts
 * as the slider moves — only how much of it is visible changes. Same
 * pattern as the contractors demo's slider, restyled to Summit's navy/
 * amber palette. */
export function BeforeAfterSlider({ before, after, workLabel }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);

  return (
    <div>
      <div className="relative select-none overflow-hidden rounded-xl border border-[#DCE3E8] bg-white" style={{ aspectRatio: "4/3" }}>
        <div className="absolute inset-0">
          <EditorialImage image={after} aspect="4/3" framed={false} className="h-full w-full" />
        </div>

        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <EditorialImage image={before} aspect="4/3" framed={false} className="h-full w-full" />
        </div>

        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.15)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.25)]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M8 7 3 12l5 5M16 7l5 5-5 5" stroke="#16293F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        <span className="pointer-events-none absolute left-3 top-3 rounded-md bg-[#0F1D2A]/70 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-white">
          Before
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-md bg-[#0F1D2A]/70 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-white">
          After
        </span>

        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Before/after comparison slider for ${workLabel}`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <p className="mt-3 text-center text-xs text-[#8493A1]">Drag the slider to compare before and after.</p>
    </div>
  );
}
