import type { Metadata } from "next";
import { rowanStudio } from "@/content/demos/rowan-studio";
import { rowanStudioServices } from "@/content/demos/rowan-studio-services";
import { ServiceRow } from "@/components/demos/barbers-salons/service-row";
import type { Service } from "@/content/demos/barbers-salons-demo-types";

export const metadata: Metadata = {
  title: "Services & Pricing — Rowan Studio (SHENOVA Demo)",
  description: "The full Rowan Studio service menu — every service, price, and duration, grouped by category.",
  robots: { index: false, follow: false },
};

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

/** The full menu, one step deeper than the homepage's shorter preview
 * (see ServicesSection) — every service, grouped by category, each row
 * linking straight into booking with that service preselected. Built
 * because it genuinely improves the demo (a dedicated, bookable menu
 * page is exactly what a real client's visitors would expect to find),
 * not to pad out the page count. */
export default function ServicesPage() {
  const grouped = groupByCategory(rowanStudioServices);

  return (
    <section className="px-6 pb-20 pt-32 sm:pb-28 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E4D9C8] bg-[#FAF7F1] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#6B2737]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#6B2737]" />
          {rowanStudio.servicesHeading.eyebrow}
        </div>
        <h1 className="mt-6 text-balance font-['Newsreader_Variable'] text-3xl font-semibold tracking-tight text-[#241B16] sm:text-4xl">
          Full Service Menu
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-[#6B5D4F]">
          Every price and duration up front. Tap a service to start booking.
        </p>
      </div>

      <div className="mx-auto mt-14 max-w-3xl space-y-12">
        {grouped.map((group) => (
          <div key={group.category}>
            <h2 className="border-b border-[#E4D9C8] pb-3 font-['Newsreader_Variable'] text-xl font-semibold text-[#241B16]">
              {group.category}
            </h2>
            <div className="mt-1 divide-y divide-[#F0E8DA]">
              {group.services.map((service) => (
                <ServiceRow key={service.slug} service={service} bookHref={`/examples/barbers-salons/book?service=${service.slug}`} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-16 max-w-3xl text-center">
        <a
          href={rowanStudio.nav.primaryCta.href}
          className="inline-flex items-center justify-center rounded-md bg-[#6B2737] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#551E2B]"
        >
          {rowanStudio.nav.primaryCta.label}
        </a>
      </div>
    </section>
  );
}
