import type { WorkExample } from "./automotive-service-demo-types";

/**
 * Fictional Summit Auto Care completed-work gallery — 9 jobs spanning
 * the services this demo launches with, used to demonstrate the
 * homepage "Recent Work" grid, the full gallery page, and work detail
 * pages. Nothing here claims a measurable result, a customer quote, a
 * timeline, or a cost figure — see the project's demo honesty
 * requirements. Descriptions read as factual captions, not
 * testimonials. `vehicleType` is a general category only — never a
 * plate, VIN, or other identifying detail.
 *
 * Every job has a working detail page at
 * /examples/automotive-services/work/[slug] via generateStaticParams —
 * the Front Brake Pad & Rotor Replacement (first in this array) is the
 * flagship case study with a before/after pair and a 3-image gallery;
 * the rest have a single photo each, so the page architecture is
 * proven out across the whole set, not just one showcase job.
 */
export const summitAutoCareWork: WorkExample[] = [
  {
    slug: "front-brake-pad-rotor-replacement",
    title: "Front Brake Pad & Rotor Replacement",
    category: "Brake Service",
    vehicleType: "Sedan",
    description:
      "Worn front pads and scored rotors replaced with new components, restoring smooth, quiet braking.",
    featured: true,
    images: [
      {
        src: "/demos/automotive-services/summit-auto-care/work-brake-job-01.jpg",
        alt: "New front brake pad and rotor installed on a sedan",
        variant: "slate",
        seed: 301,
      },
      {
        // No second gallery angle was supplied for this job — stays on
        // generated placeholder art until one is provided.
        alt: "Close-up of a newly installed brake caliper and rotor",
        variant: "azure",
        seed: 302,
      },
      {
        // No third gallery angle was supplied for this job — stays on
        // generated placeholder art until one is provided.
        alt: "Technician torquing a wheel back onto a sedan after brake service",
        variant: "amber",
        seed: 303,
      },
    ],
    beforeAfter: {
      before: {
        src: "/demos/automotive-services/summit-auto-care/work-brake-job-before.jpg",
        alt: "Worn brake pad and scored rotor before replacement",
        variant: "slate",
        seed: 304,
      },
      after: {
        src: "/demos/automotive-services/summit-auto-care/work-brake-job-after.jpg",
        alt: "New brake pad and rotor after replacement",
        variant: "slate",
        seed: 305,
      },
    },
  },
  {
    slug: "check-engine-light-diagnosis",
    title: "Check Engine Light Diagnosis & Repair",
    category: "Diagnostics",
    vehicleType: "Hatchback",
    description:
      "A computer diagnostic scan and hands-on inspection traced a check engine light to a faulty ignition coil, which was replaced.",
    images: [
      {
        src: "/demos/automotive-services/summit-auto-care/work-diagnostics.jpg",
        alt: "Diagnostic scan tool connected to a hatchback's onboard computer",
        variant: "azure",
        seed: 311,
      },
    ],
  },
  {
    slug: "timing-belt-water-pump-service",
    title: "Timing Belt & Water Pump Service",
    category: "Engine Repair",
    vehicleType: "SUV",
    description:
      "Scheduled timing belt and water pump replacement performed together, as recommended for this engine's maintenance interval.",
    featured: true,
    images: [
      {
        src: "/demos/automotive-services/summit-auto-care/work-timing-belt.jpg",
        alt: "Technician replacing a timing belt and water pump on an SUV engine",
        variant: "amber",
        seed: 321,
      },
    ],
  },
  {
    slug: "ac-recharge-leak-repair",
    title: "AC Recharge & Leak Repair",
    category: "AC & Heating",
    vehicleType: "Sedan",
    description:
      "A refrigerant leak was located and repaired, then the air conditioning system was recharged and tested.",
    images: [
      {
        src: "/demos/automotive-services/summit-auto-care/work-ac-repair.jpg",
        alt: "Technician recharging a sedan's air conditioning system",
        variant: "azure",
        seed: 331,
      },
    ],
  },
  {
    slug: "battery-alternator-replacement",
    title: "Battery & Alternator Replacement",
    category: "Electrical Repair",
    vehicleType: "Pickup Truck",
    description:
      "A weak charging system was traced to a failing alternator, which was replaced along with the battery it had been draining.",
    featured: true,
    images: [
      {
        src: "/demos/automotive-services/summit-auto-care/work-alternator-01.jpg",
        alt: "New alternator installed on a pickup truck engine",
        variant: "slate",
        seed: 341,
      },
      {
        // No second gallery angle was supplied for this job — stays on
        // generated placeholder art until one is provided.
        alt: "Technician testing a truck's charging system after alternator replacement",
        variant: "azure",
        seed: 342,
      },
    ],
    // No before/after pair was supplied for this job (only the single
    // installation shot above) — the slider stays on generated
    // placeholder art on both sides until a matching before/after pair
    // exists. Per the install instructions: don't force an unconvincing
    // or nonexistent pair into the slider.
    beforeAfter: {
      before: {
        alt: "Corroded battery terminal before service",
        variant: "amber",
        seed: 343,
      },
      after: {
        alt: "Clean new battery and terminal after service",
        variant: "amber",
        seed: 344,
      },
    },
  },
  {
    slug: "front-strut-replacement",
    title: "Front Strut Replacement",
    category: "Suspension & Steering",
    vehicleType: "Sedan",
    description:
      "Worn front struts were replaced to address a bouncy ride and uneven front-tire wear.",
    images: [
      {
        src: "/demos/automotive-services/summit-auto-care/work-struts.jpg",
        alt: "New front strut installed on a sedan's suspension",
        variant: "slate",
        seed: 351,
      },
    ],
  },
  {
    slug: "full-synthetic-oil-service",
    title: "Full Synthetic Oil & Filter Service",
    category: "Oil & Maintenance",
    vehicleType: "Crossover",
    description:
      "A full synthetic oil and filter change performed as part of a scheduled maintenance visit, along with a multi-point fluid check.",
    images: [
      {
        alt: "Technician performing an oil change on a crossover",
        variant: "amber",
        seed: 361,
      },
    ],
  },
  {
    slug: "tire-replacement-alignment-check",
    title: "Tire Replacement & Alignment Check",
    category: "Tire Service",
    vehicleType: "Sedan",
    description:
      "Four new tires mounted, balanced, and installed, with an alignment check to confirm even wear going forward.",
    images: [
      {
        src: "/demos/automotive-services/summit-auto-care/work-tires.jpg",
        alt: "Technician mounting a new tire onto a sedan's wheel",
        variant: "azure",
        seed: 371,
      },
    ],
  },
  {
    slug: "cooling-system-flush-repair",
    title: "Cooling System Flush & Hose Repair",
    category: "Engine Repair",
    vehicleType: "SUV",
    description:
      "A coolant leak was traced to a cracked hose, which was replaced, followed by a full cooling system flush.",
    images: [
      {
        src: "/demos/automotive-services/summit-auto-care/work-cooling-system.jpg",
        alt: "Technician replacing a coolant hose on an SUV engine",
        variant: "slate",
        seed: 381,
      },
    ],
  },
];
