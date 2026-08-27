"use client";

import { useId, useState } from "react";
import type { RestaurantDemoContent } from "@/content/demos/restaurant-demo-types";

interface MenuPreviewProps {
  menu: RestaurantDemoContent["menu"];
}

/**
 * An accessible tabbed menu (proper tablist/tab/tabpanel roles, arrow-key
 * navigation) rather than a PDF link — this section exists specifically
 * to demonstrate that SHENOVA can build the menu directly into the
 * site. Categories and items come entirely from content config, so a
 * future demo (or a real client rebuild of this one) only needs new
 * data here, not a new component.
 */
export function MenuPreview({ menu }: MenuPreviewProps) {
  const [activeId, setActiveId] = useState(menu.categories[0]?.id);
  const baseId = useId();

  function onTabKeyDown(e: React.KeyboardEvent, index: number) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const dir = e.key === "ArrowRight" ? 1 : -1;
    const next =
      (index + dir + menu.categories.length) % menu.categories.length;
    setActiveId(menu.categories[next].id);
    document.getElementById(`${baseId}-tab-${menu.categories[next].id}`)?.focus();
  }

  return (
    <section id="menu" className="bg-[#F7F1E6] py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e3d5b8] bg-[#FBF6EC] px-4 py-1.5 text-xs font-medium uppercase tracking-wide text-[#8a6a52]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A23E32]" />
            {menu.eyebrow}
          </div>
          <h2 className="mt-6 font-['Fraunces_Variable'] text-balance text-3xl italic leading-tight text-[#2c1d14] sm:text-4xl">
            {menu.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-md text-pretty leading-relaxed text-[#5c4636]">
            {menu.body}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Menu categories"
          className="mt-10 flex flex-wrap justify-center gap-2 border-b border-[#e3d5b8] pb-4"
        >
          {menu.categories.map((category, index) => {
            const selected = category.id === activeId;
            return (
              <button
                key={category.id}
                id={`${baseId}-tab-${category.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`${baseId}-panel-${category.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(category.id)}
                onKeyDown={(e) => onTabKeyDown(e, index)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  selected
                    ? "bg-[#A23E32] text-[#F7F1E6]"
                    : "text-[#5c4636] hover:bg-[#EFE3CC]"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {menu.categories.map((category) => (
          <div
            key={category.id}
            id={`${baseId}-panel-${category.id}`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${category.id}`}
            hidden={category.id !== activeId}
            className="mt-8"
          >
            <ul className="divide-y divide-[#e3d5b8]">
              {category.items.map((item) => (
                <li
                  key={item.name}
                  className="flex items-baseline justify-between gap-4 py-4"
                >
                  <div>
                    <p className="font-['Fraunces_Variable'] text-base text-[#2c1d14]">
                      {item.name}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#5c4636]">
                      {item.description}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm font-semibold text-[#8a6a52]">
                    {item.price}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
