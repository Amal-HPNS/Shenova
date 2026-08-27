import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { harlowRealty } from "@/content/demos/harlow-realty";
import { harlowRealtyProperties } from "@/content/demos/harlow-realty-properties";
import { PropertyGallery } from "@/components/demos/real-estate/property-gallery";
import { RequestShowingForm } from "@/components/demos/real-estate/request-showing-form";
import { LocationMapBlock } from "@/components/demos/real-estate/location-map-block";
import { SimilarProperties } from "@/components/demos/real-estate/similar-properties";
import { EditorialImage } from "@/components/demos/shared/editorial-image";

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const numberFormatter = new Intl.NumberFormat("en-US");

// Typed manually rather than via the generated PageProps<'/examples/real-estate/properties/[slug]'>
// helper — same reasoning as the contractor and automotive detail
// routes: this is a brand-new route and the generated route-literal
// union isn't refreshed until the next build/dev pass picks it up.
interface PropertyDetailPageProps {
  params: Promise<{ slug: string }>;
}

/** One route architecture shared by all 12 (and any future) listings —
 * nothing here is hardcoded per-property, so adding a 13th property to
 * harlow-realty-properties.ts is enough to get it a working detail page
 * with zero new code. */
export function generateStaticParams() {
  return harlowRealtyProperties.map((property) => ({ slug: property.slug }));
}

function findProperty(slug: string) {
  return harlowRealtyProperties.find((p) => p.slug === slug);
}

export async function generateMetadata({ params }: PropertyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = findProperty(slug);
  if (!property) return { title: "Property Not Found — Harlow Realty Group" };

  return {
    title: `${property.address} — Harlow Realty Group (SHENOVA Demo)`,
    description: property.description,
    robots: { index: false, follow: false },
  };
}

/** Same-type-first, price-band-fallback similarity — simple and
 * deterministic rather than a scoring model, matching the rest of this
 * demo library's "no fake intelligence" approach. */
function findSimilarProperties(current: (typeof harlowRealtyProperties)[number]) {
  const sameType = harlowRealtyProperties.filter(
    (p) => p.slug !== current.slug && p.propertyType === current.propertyType,
  );
  if (sameType.length >= 3) return sameType.slice(0, 3);

  const priceBand = harlowRealtyProperties.filter(
    (p) =>
      p.slug !== current.slug &&
      !sameType.includes(p) &&
      Math.abs(p.price - current.price) <= current.price * 0.25,
  );
  return [...sameType, ...priceBand].slice(0, 3);
}

export default async function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const { slug } = await params;
  const property = findProperty(slug);
  if (!property) notFound();

  const isLand = property.propertyType === "Land";
  const agent = harlowRealty.team.members[0];
  const neighborhoodInfo = harlowRealty.neighborhoods.items.find((n) => n.name === property.neighborhood);
  const similar = findSimilarProperties(property);

  const specs: { label: string; value: string }[] = [
    ...(isLand ? [] : [{ label: "Beds", value: String(property.beds) }, { label: "Baths", value: String(property.baths) }]),
    { label: isLand ? "Lot Size" : "Square Feet", value: `${numberFormatter.format(property.sqft)} sqft` },
    { label: "Property Type", value: property.propertyType },
    ...(property.yearBuilt ? [{ label: "Year Built", value: String(property.yearBuilt) }] : []),
    { label: "Status", value: property.status },
  ];

  return (
    <div className="mx-auto max-w-6xl px-6 pb-16 pt-28 sm:px-8 sm:pt-32 lg:px-10">
      <Link
        href="/examples/real-estate/properties"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5C655F] outline-none transition-colors hover:text-[#1E2321] focus-visible:text-[#1E2321]"
      >
        <span aria-hidden="true">←</span> Back to Properties
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <PropertyGallery images={property.images} propertyLabel={property.address} />

          <div className="mt-10">
            <h2 className="text-xl font-bold text-[#1E2321]">Description</h2>
            <p className="mt-3 leading-relaxed text-[#5C655F]">{property.description}</p>
          </div>

          <div className="mt-10">
            <h2 className="text-xl font-bold text-[#1E2321]">Features</h2>
            <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
              {property.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm text-[#5C655F]">
                  <span className="h-1 w-1 shrink-0 rounded-full bg-[#1F5A4E]" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10">
            <h2 className="text-xl font-bold text-[#1E2321]">Location</h2>
            <div className="mt-3 max-w-md">
              <LocationMapBlock
                address={property.address}
                neighborhood={property.neighborhood}
                neighborhoodDescription={neighborhoodInfo?.description}
              />
            </div>
          </div>

          <SimilarProperties properties={similar} />
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#8f9188]">
            {property.neighborhood} · {property.status}
          </p>
          <h1 className="mt-1 text-3xl font-bold text-[#1E2321] sm:text-4xl">{property.address}</h1>
          <p className="mt-4 text-3xl font-bold text-[#1F5A4E]">{priceFormatter.format(property.price)}</p>

          <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 rounded-xl border border-[#E2E0D8] bg-white p-5">
            {specs.map((spec) => (
              <div key={spec.label}>
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#8f9188]">{spec.label}</dt>
                <dd className="mt-1 text-sm font-medium text-[#1E2321]">{spec.value}</dd>
              </div>
            ))}
          </dl>

          {agent && (
            <div className="mt-6 flex items-center gap-4 rounded-xl border border-[#E2E0D8] bg-white p-5">
              <div className="w-14 shrink-0">
                <EditorialImage image={agent.photo} aspect="1/1" className="rounded-full" sizes="56px" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#1E2321]">{agent.name}</p>
                <p className="text-xs font-semibold text-[#1F5A4E]">{agent.role}</p>
                <a href={harlowRealty.visit.phoneHref} className="mt-1 block text-sm text-[#5C655F] transition-colors hover:text-[#1E2321]">
                  {harlowRealty.visit.phoneDisplay}
                </a>
              </div>
            </div>
          )}

          <div className="mt-6">
            <RequestShowingForm requestShowing={harlowRealty.requestShowing} propertyLabel={property.address} />
          </div>
        </div>
      </div>
    </div>
  );
}
