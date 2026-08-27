import type { Metadata } from "next";
import { summitAutoCare } from "@/content/demos/summit-auto-care";
import { EditorialImage } from "@/components/demos/shared/editorial-image";

export const metadata: Metadata = {
  title: "Services — Summit Auto Care (SHENOVA Demo)",
  description: "Diagnostics, brakes, engine repair, and general maintenance services from Summit Auto Care.",
  robots: { index: false, follow: false },
};

export default function ServicesPage() {
  const { services } = summitAutoCare;

  return (
    <div className="pb-20 pt-28 sm:pt-32">
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE3E8] bg-[#F4F6F7] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#1F3A5C]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#1F3A5C]" />
          {services.eyebrow}
        </div>
        <h1 className="mt-6 font-['Space_Grotesk_Variable'] text-balance text-4xl font-bold tracking-tight text-[#16293F] sm:text-5xl">
          {services.heading}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-[#55697A]">{services.body}</p>
      </div>

      <div className="mx-auto mt-16 max-w-6xl space-y-16 px-6 lg:px-8">
        {services.items.map((service, index) => (
          <section id={service.slug} key={service.slug} className="scroll-mt-24 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className={index % 2 === 1 ? "lg:order-2" : ""}>
              <EditorialImage image={service.image} aspect="4/3" className="rounded-2xl" sizes="(min-width: 1024px) 45vw, 90vw" />
            </div>

            <div className={index % 2 === 1 ? "lg:order-1" : ""}>
              <h2 className="font-['Space_Grotesk_Variable'] text-3xl font-bold tracking-tight text-[#16293F] sm:text-4xl">
                {service.name}
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-[#55697A]">{service.shortDescription}</p>
              <ul className="mt-6 space-y-3">
                {service.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-3 text-sm font-medium text-[#16293F]">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F4F6F7]">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" stroke="#1F3A5C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>
              <a
                href={`/examples/automotive-services#request-service`}
                className="mt-8 inline-flex items-center justify-center rounded-md bg-[#D9822B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#BF701E]"
              >
                Request {service.name}
              </a>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
