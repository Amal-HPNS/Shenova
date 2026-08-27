import type { Metadata } from "next";
import { rowanStudio } from "@/content/demos/rowan-studio";
import { rowanStudioServices } from "@/content/demos/rowan-studio-services";
import { rowanStudioTeam } from "@/content/demos/rowan-studio-team";
import { rowanStudioGallery } from "@/content/demos/rowan-studio-gallery";
import { RowanHero } from "@/components/demos/barbers-salons/rowan-hero";
import { ServicesSection } from "@/components/demos/barbers-salons/services-section";
import { BookingBandSection } from "@/components/demos/barbers-salons/booking-band-section";
import { TeamSection } from "@/components/demos/barbers-salons/team-section";
import { GallerySection } from "@/components/demos/barbers-salons/gallery-section";
import { ExperienceSection } from "@/components/demos/barbers-salons/experience-section";
import { VisitSection } from "@/components/demos/barbers-salons/visit-section";
import { FinalCtaSection } from "@/components/demos/barbers-salons/final-cta-section";

export const metadata: Metadata = {
  title: "Rowan Studio — Barbering & Beauty in Fairhaven (SHENOVA Demo)",
  description:
    "A SHENOVA demo barbershop & salon website concept — services and pricing, team, gallery, and an honest online booking flow, built to show what SHENOVA can build for a barbershop, salon, or independent stylist.",
  robots: { index: false, follow: false },
};

export default function BarbersSalonsDemoPage() {
  return (
    <>
      <RowanHero hero={rowanStudio.hero} />
      <ServicesSection heading={rowanStudio.servicesHeading} services={rowanStudioServices} />
      <BookingBandSection bookingBand={rowanStudio.bookingBand} />
      <TeamSection teamHeading={rowanStudio.teamHeading} team={rowanStudioTeam} />
      <GallerySection galleryHeading={rowanStudio.galleryHeading} gallery={rowanStudioGallery} />
      <ExperienceSection experience={rowanStudio.experience} />
      <VisitSection visit={rowanStudio.visit} />
      <FinalCtaSection finalCta={rowanStudio.finalCta} />
    </>
  );
}
