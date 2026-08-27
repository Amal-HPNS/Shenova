import type { AutomotiveServiceDemoContent } from "@/content/demos/automotive-service-demo-types";
import { ServiceCard } from "./service-card";

interface ServicesSectionProps {
  services: AutomotiveServiceDemoContent["services"];
  /** Homepage shows a curated subset so the page doesn't try to cram
   * every service above the fold — see the brief's "doesn't need every
   * service crammed onto the homepage." The full list always lives on
   * the dedicated Services page. */
  limit?: number;
}

export function ServicesSection({ services, limit }: ServicesSectionProps) {
  const items = limit ? services.items.slice(0, limit) : services.items;

  return (
    <section id="services" className="bg-[#F4F6F7] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE3E8] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#1F3A5C]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1F3A5C]" />
              {services.eyebrow}
            </div>
            <h2 className="mt-6 font-['Space_Grotesk_Variable'] text-balance text-3xl font-bold tracking-tight text-[#16293F] sm:text-4xl">
              {services.heading}
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-[#55697A]">{services.body}</p>
          </div>

          <a
            href={services.viewAllCta.href}
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border border-[#C7D1D8] px-5 py-2.5 text-sm font-semibold text-[#16293F] transition-colors hover:bg-white sm:self-auto"
          >
            {services.viewAllCta.label}
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
