import Link from "next/link";
import type { Vehicle } from "@/content/demos/dealership-demo-types";
import { EditorialImage } from "@/components/demos/shared/editorial-image";

interface VehicleCardProps {
  vehicle: Vehicle;
}

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const mileageFormatter = new Intl.NumberFormat("en-US");

/** Shared between the homepage Featured Vehicles grid and the full
 * Inventory grid — one card design, driven entirely by a Vehicle
 * record, so a future dealership's inventory renders through this same
 * component with zero changes. */
export function VehicleCard({ vehicle }: VehicleCardProps) {
  return (
    <Link
      href={`/examples/automotive/dealership/inventory/${vehicle.slug}`}
      className="group block overflow-hidden rounded-xl border border-white/10 bg-[#141414] outline-none transition-colors hover:border-white/20 focus-visible:ring-2 focus-visible:ring-[#E11D2E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
    >
      <div className="relative">
        <EditorialImage
          image={vehicle.images[0]}
          aspect="4/3"
          framed={false}
          sizes="(min-width: 1024px) 25vw, 50vw"
        />
        <span className="absolute right-3 top-3 rounded-md bg-[#E11D2E] px-2.5 py-1 text-sm font-bold text-white">
          {priceFormatter.format(vehicle.price)}
        </span>
      </div>

      <div className="p-4">
        <h3 className="font-['Oswald_Variable'] text-lg font-medium text-white transition-colors group-hover:text-[#E11D2E]">
          {vehicle.year} {vehicle.make} {vehicle.model}
          {vehicle.trim ? ` ${vehicle.trim}` : ""}
        </h3>
        <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium uppercase tracking-wide text-[#9AA0A8]">
          <span>{mileageFormatter.format(vehicle.mileage)} mi</span>
          <span aria-hidden="true">·</span>
          <span>{vehicle.bodyStyle}</span>
          <span aria-hidden="true">·</span>
          <span>{vehicle.transmission}</span>
        </p>
      </div>
    </Link>
  );
}
