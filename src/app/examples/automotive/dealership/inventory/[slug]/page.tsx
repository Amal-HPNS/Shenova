import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { apexAuto } from "@/content/demos/apex-auto";
import { apexAutoInventory } from "@/content/demos/apex-auto-inventory";
import { VehicleGallery } from "@/components/demos/automotive/vehicle-gallery";
import { VehicleInquiryCard } from "@/components/demos/automotive/vehicle-inquiry-card";

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const mileageFormatter = new Intl.NumberFormat("en-US");

// Typed manually rather than via the generated PageProps<'/examples/automotive/dealership/inventory/[slug]'>
// helper — same reasoning as the inventory page: this is a brand-new
// route and the generated route-literal union isn't refreshed until the
// next build/dev pass picks it up.
interface VehicleDetailPageProps {
  params: Promise<{ slug: string }>;
}

/** One route architecture shared by all 12 (and any future) inventory
 * vehicles — nothing here is hardcoded per-vehicle, so adding a 13th
 * vehicle to apex-auto-inventory.ts is enough to get it a working
 * detail page with zero new code. */
export function generateStaticParams() {
  return apexAutoInventory.map((vehicle) => ({ slug: vehicle.slug }));
}

function findVehicle(slug: string) {
  return apexAutoInventory.find((v) => v.slug === slug);
}

export async function generateMetadata({ params }: VehicleDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = findVehicle(slug);
  if (!vehicle) return { title: "Vehicle Not Found — Apex Auto" };

  const label = `${vehicle.year} ${vehicle.make} ${vehicle.model}${vehicle.trim ? ` ${vehicle.trim}` : ""}`;
  return {
    title: `${label} — Apex Auto (SHENOVA Demo)`,
    description: vehicle.description,
    robots: { index: false, follow: false },
  };
}

export default async function VehicleDetailPage({ params }: VehicleDetailPageProps) {
  const { slug } = await params;
  const vehicle = findVehicle(slug);
  if (!vehicle) notFound();

  const label = `${vehicle.year} ${vehicle.make} ${vehicle.model}${vehicle.trim ? ` ${vehicle.trim}` : ""}`;

  const specs: { label: string; value: string }[] = [
    { label: "Mileage", value: `${mileageFormatter.format(vehicle.mileage)} mi` },
    { label: "Body Style", value: vehicle.bodyStyle },
    { label: "Drivetrain", value: vehicle.drivetrain },
    { label: "Transmission", value: vehicle.transmission },
    { label: "Fuel Type", value: vehicle.fuelType },
    { label: "Exterior Color", value: vehicle.exteriorColor },
  ];

  return (
    <div className="mx-auto max-w-6xl px-6 pb-12 pt-28 sm:px-8 sm:pt-32 lg:px-10">
      <Link
        href="/examples/automotive/dealership/inventory"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9AA0A8] outline-none transition-colors hover:text-white focus-visible:text-white"
      >
        <span aria-hidden="true">←</span> Back to Inventory
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <VehicleGallery images={vehicle.images} vehicleLabel={label} />

          <div className="mt-10">
            <h2 className="font-['Oswald_Variable'] text-xl font-medium text-white">Description</h2>
            <p className="mt-3 leading-relaxed text-[#9AA0A8]">{vehicle.description}</p>
          </div>

          <div className="mt-10">
            <h2 className="font-['Oswald_Variable'] text-xl font-medium text-white">Features</h2>
            <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
              {vehicle.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm text-[#9AA0A8]">
                  <span className="h-1 w-1 shrink-0 rounded-full bg-[#E11D2E]" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#9AA0A8]">
            {vehicle.year} {vehicle.make}
          </p>
          <h1 className="mt-1 font-['Oswald_Variable'] text-3xl font-medium text-white sm:text-4xl">
            {vehicle.model}
            {vehicle.trim ? ` ${vehicle.trim}` : ""}
          </h1>
          <p className="mt-4 font-['Oswald_Variable'] text-3xl font-semibold text-[#E11D2E]">
            {priceFormatter.format(vehicle.price)}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 rounded-xl border border-white/10 bg-[#141414] p-5">
            {specs.map((spec) => (
              <div key={spec.label}>
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#6B7078]">{spec.label}</dt>
                <dd className="mt-1 text-sm font-medium text-white">{spec.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a
              href="/examples/automotive/dealership#financing"
              className="flex-1 rounded-md bg-[#E11D2E] px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#C81826]"
            >
              Get Pre-Approved
            </a>
            <a
              href={apexAuto.visit.phoneHref}
              className="flex-1 rounded-md border border-white/15 px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:border-white/30"
            >
              Call {apexAuto.visit.phoneDisplay}
            </a>
          </div>

          <div className="mt-6">
            <VehicleInquiryCard vehicleInquiry={apexAuto.vehicleInquiry} vehicleLabel={label} />
          </div>
        </div>
      </div>
    </div>
  );
}
