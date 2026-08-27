import type { BarbersSalonsDemoContent } from "./barbers-salons-demo-types";

/**
 * Rowan Studio — SHENOVA's first Barbers & Salons demo (Direction A,
 * approved 2026-08-27: broad, reusable, booking-first). Fictional
 * brand, fictional studio, fictional team and services. No invented
 * Google ratings, review counts, awards, years-in-business claims,
 * certifications, follower counts, appointment counts, "best
 * salon"/"#1 barber" claims, or celebrity clients — see the project's
 * honesty requirements. The booking flow never claims to connect to a
 * real provider (Square Appointments, Fresha, Booksy, Vagaro,
 * Calendly, or otherwise) — see `booking` below and BookingFlow.
 */
export const rowanStudio: BarbersSalonsDemoContent = {
  brand: {
    name: "Rowan Studio",
    wordmark: "Rowan",
    tagline: "Modern cuts, color, and care — booked in minutes.",
    phoneDigits: "5550218834",
    phoneDisplay: "(555) 021-8834",
    email: "hello@rowanstudio.com",
  },

  nav: {
    links: [
      { label: "Services", href: "/examples/barbers-salons#services" },
      { label: "Team", href: "/examples/barbers-salons#team" },
      { label: "Gallery", href: "/examples/barbers-salons#gallery" },
      { label: "Visit", href: "/examples/barbers-salons#visit" },
    ],
    primaryCta: { label: "Book an Appointment", href: "/examples/barbers-salons/book" },
  },

  hero: {
    eyebrow: "Barbering & Beauty, Fairhaven",
    headline: "A studio built around a good chair and an unhurried appointment.",
    subhead:
      "Haircuts, color, and beauty services in a calm, modern space — book online in a couple of minutes.",
    image: {
      src: "/demos/barbers-salons/rowan-studio/hero-studio-interior.jpg",
      alt: "Warm, modern barbershop interior with black leather barber chairs, brass fixtures, and natural light through tall street-facing windows",
      variant: "ivory",
      seed: 1,
    },
    primaryCta: { label: "Book an Appointment", href: "/examples/barbers-salons/book" },
    secondaryCta: { label: "View Services", href: "/examples/barbers-salons#services" },
  },

  servicesHeading: {
    eyebrow: "Services & Pricing",
    heading: "A menu that's actually easy to read",
    body: "Every price and duration up front — no guessing, no \"contact for pricing.\"",
    viewAllCta: { label: "View Full Menu", href: "/examples/barbers-salons/services" },
  },

  bookingBand: {
    eyebrow: "Booking",
    heading: "Book in about a minute",
    body: "Pick a service, pick a stylist if you have one, pick a time that works — that's it.",
    cta: { label: "Book an Appointment", href: "/examples/barbers-salons/book" },
  },

  teamHeading: {
    eyebrow: "The Team",
    heading: "Meet the people behind the chair",
    body: "A small team, each with their own focus — book with anyone, or someone specific.",
  },

  galleryHeading: {
    eyebrow: "Gallery",
    heading: "A look inside the studio",
    body: "Recent work, the space itself, and the details in between.",
  },

  experience: {
    eyebrow: "Why Rowan",
    heading: "What makes an appointment here different",
    points: [
      {
        title: "A Real Consultation",
        body: "Every appointment starts with a quick conversation about what you actually want — not just what's fastest.",
      },
      {
        title: "Unhurried Appointments",
        body: "We don't overbook the day. Your appointment gets the time it needs.",
      },
      {
        title: "Easy Online Booking",
        body: "See real availability and book in a couple of minutes — no phone tag required.",
      },
      {
        title: "A Relaxed Space",
        body: "Good light, good music, no pressure to upsell you on something you didn't ask for.",
      },
    ],
  },

  visit: {
    eyebrow: "Visit",
    heading: "Find us in Fairhaven",
    addressLines: ["214 Wrenfield Avenue", "Fairhaven", "(Demo studio — fictional)"],
    hours: [
      { day: "Monday", hours: "Closed" },
      { day: "Tuesday", hours: "10:00 AM – 7:00 PM" },
      { day: "Wednesday", hours: "10:00 AM – 7:00 PM" },
      { day: "Thursday", hours: "10:00 AM – 8:00 PM" },
      { day: "Friday", hours: "10:00 AM – 8:00 PM" },
      { day: "Saturday", hours: "9:00 AM – 5:00 PM" },
      { day: "Sunday", hours: "Closed" },
    ],
    phoneDisplay: "(555) 021-8834",
    phoneHref: "tel:5550218834",
    email: "hello@rowanstudio.com",
    directionsHref: "https://maps.google.com/?q=214+Wrenfield+Avenue+Fairhaven",
    social: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "TikTok", href: "https://tiktok.com" },
    ],
  },

  booking: {
    heading: "Book an Appointment",
    body: "This is a demo booking flow — see the note at the end before you finish.",
    steps: [
      { key: "service", label: "Service" },
      { key: "stylist", label: "Stylist" },
      { key: "time", label: "Date & Time" },
      { key: "contact", label: "Your Info" },
      { key: "review", label: "Review" },
    ],
    stylistStepSkipLabel: "No preference — any available stylist",
    contactMethodOptions: ["Email", "Phone Call", "Text Message"],
    submitLabel: "Confirm Appointment",
    disclaimer:
      "This is a demo booking flow. Nothing is actually scheduled, and no real availability is being checked.",
    confirmationHeading: "Appointment request received (demo)",
    confirmationBody:
      "In a real Rowan Studio website, this would connect to an actual booking system — Rowan's own calendar, or a provider like Square Appointments, Fresha, Booksy, Vagaro, or Calendly. This demo doesn't check real availability or schedule anything.",
  },

  finalCta: {
    heading: "Ready for your next appointment?",
    body: "Book online, or reach out and we'll help you find a time that works.",
    primaryCta: { label: "Book Now", href: "/examples/barbers-salons/book" },
    secondaryCta: { label: "Call (555) 021-8834", href: "tel:5550218834" },
  },

  footer: {
    note: "Rowan Studio is a fictional concept created by SHENOVA to demonstrate what a real barbershop or salon website could look like. Services, pricing, and team profiles shown are for demonstration purposes only.",
  },

  demoBadge: {
    label: "SHENOVA Demo",
    ctaLabel: "Build a site like this →",
    ctaHref: "/start",
    homeHref: "/",
  },
};
