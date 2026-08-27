import Link from "next/link";
import type { Service } from "@/content/demos/barbers-salons-demo-types";

interface ServiceRowProps {
  service: Service;
  /** When set, the whole row becomes a link into the booking flow with
   * this service preselected — used on the dedicated services page.
   * Left plain (non-interactive) on the homepage's shorter preview list
   * so the section doesn't compete with the section's own CTA. */
  bookHref?: string;
}

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/** One row of the services menu — name + description on the left,
 * price + duration on the right, deliberately a scannable list rather
 * than a card grid so pricing reads at a glance on a narrow phone
 * screen (the project's "extremely easy to scan on mobile" requirement)
 * instead of requiring a two-column card layout to reflow. */
export function ServiceRow({ service, bookHref }: ServiceRowProps) {
  const price = `${service.startingAt ? "From " : ""}${priceFormatter.format(service.price)}`;

  const content = (
    <>
      <div className="min-w-0 flex-1 pr-4">
        <p className="text-base font-semibold text-[#241B16]">{service.name}</p>
        <p className="mt-1 text-sm leading-relaxed text-[#6B5D4F]">{service.description}</p>
      </div>
      <div className="shrink-0 text-right">
        <p className="text-base font-bold text-[#6B2737]">{price}</p>
        <p className="mt-1 text-xs text-[#8f8171]">{service.durationMinutes} min</p>
      </div>
    </>
  );

  if (bookHref) {
    return (
      <Link
        href={bookHref}
        className="group flex items-start justify-between gap-4 rounded-lg px-3 py-4 outline-none transition-colors hover:bg-[#F0E8DA] focus-visible:ring-2 focus-visible:ring-[#6B2737] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F1]"
      >
        {content}
      </Link>
    );
  }

  return <div className="flex items-start justify-between gap-4 px-3 py-4">{content}</div>;
}
