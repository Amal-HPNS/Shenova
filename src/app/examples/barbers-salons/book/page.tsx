import type { Metadata } from "next";
import { rowanStudio } from "@/content/demos/rowan-studio";
import { rowanStudioServices } from "@/content/demos/rowan-studio-services";
import { rowanStudioTeam } from "@/content/demos/rowan-studio-team";
import { BookingFlow } from "@/components/demos/barbers-salons/booking-flow";

export const metadata: Metadata = {
  title: "Book an Appointment — Rowan Studio (SHENOVA Demo)",
  description: "A demo booking flow for Rowan Studio — choose a service, a stylist, and a time. Nothing is actually scheduled.",
  robots: { index: false, follow: false },
};

interface BookPageProps {
  searchParams: Promise<{ service?: string; stylist?: string }>;
}

/** Reads the `service`/`stylist` query params (set by a service card,
 * the services page, or a team card's "Book with [Name]" link) on the
 * server and passes them down as the BookingFlow's initial selection —
 * avoids needing useSearchParams/Suspense in the client component. */
export default async function BookPage({ searchParams }: BookPageProps) {
  const params = await searchParams;
  const initialServiceSlug = rowanStudioServices.some((s) => s.slug === params.service) ? params.service : undefined;
  const initialStylistSlug = rowanStudioTeam.some((m) => m.slug === params.stylist) ? params.stylist : undefined;

  return (
    <section className="px-6 pb-20 pt-32 sm:pb-28 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-balance font-['Newsreader_Variable'] text-3xl font-semibold tracking-tight text-[#241B16] sm:text-4xl">
          {rowanStudio.booking.heading}
        </h1>
        <p className="mx-auto mt-3 max-w-md text-pretty leading-relaxed text-[#6B5D4F]">{rowanStudio.booking.body}</p>
      </div>

      <div className="mt-10">
        <BookingFlow
          booking={rowanStudio.booking}
          visit={rowanStudio.visit}
          services={rowanStudioServices}
          team={rowanStudioTeam}
          initialServiceSlug={initialServiceSlug}
          initialStylistSlug={initialStylistSlug}
        />
      </div>
    </section>
  );
}
