import type { BarbersSalonsDemoContent, Service } from "@/content/demos/barbers-salons-demo-types";
import { ServiceRow } from "./service-row";

interface ServicesSectionProps {
  heading: BarbersSalonsDemoContent["servicesHeading"];
  services: Service[];
  /** Max services shown per category before the rest live only on the
   * full menu page — keeps the homepage section from running long while
   * still proving every category and its pricing at a glance. */
  previewPerCategory?: number;
}

function groupByCategory(services: Service[]) {
  const order: string[] = [];
  const groups = new Map<string, Service[]>();
  for (const service of services) {
    if (!groups.has(service.category)) {
      order.push(service.category);
      groups.set(service.category, []);
    }
    groups.get(service.category)!.push(service);
  }
  return order.map((category) => ({ category, services: groups.get(category)! }));
}

/** Configurable name/category/description/price/duration, grouped by
 * category, rendered as a scannable list rather than a card grid — see
 * ServiceRow. A short preview here on the homepage; the full menu
 * (every service, each row linking into booking) lives at
 * /examples/barbers-salons/services. */
export function ServicesSection({ heading, services, previewPerCategory = 2 }: ServicesSectionProps) {
  const grouped = groupByCategory(services).map((group) => ({
    ...group,
    preview: group.services.slice(0, previewPerCategory),
    remaining: Math.max(0, group.services.length - previewPerCategory),
  }));

  return (
    <section id="services" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E4D9C8] bg-[#FAF7F1] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#6B2737]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6B2737]" />
              {heading.eyebrow}
            </div>
            <h2 className="mt-6 text-balance font-['Newsreader_Variable'] text-3xl font-semibold tracking-tight text-[#241B16] sm:text-4xl">
              {heading.heading}
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-[#6B5D4F]">{heading.body}</p>
          </div>

          <a
            href={heading.viewAllCta.href}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#E4D9C8] bg-[#FAF7F1] px-5 py-2.5 text-sm font-semibold text-[#241B16] transition-colors hover:border-[#8B6F47]"
          >
            {heading.viewAllCta.label} <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-2">
          {grouped.map((group) => (
            <div key={group.category}>
              <h3 className="border-b border-[#E4D9C8] pb-3 font-['Newsreader_Variable'] text-lg font-semibold text-[#241B16]">
                {group.category}
              </h3>
              <div className="mt-1 divide-y divide-[#F0E8DA]">
                {group.preview.map((service) => (
                  <ServiceRow key={service.slug} service={service} />
                ))}
              </div>
              {group.remaining > 0 && (
                <a
                  href={heading.viewAllCta.href}
                  className="mt-1 inline-block px-3 text-sm font-semibold text-[#6B2737] transition-colors hover:text-[#551E2B]"
                >
                  +{group.remaining} more {group.category.toLowerCase()} service{group.remaining === 1 ? "" : "s"} →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
