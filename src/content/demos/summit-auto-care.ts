import type { AutomotiveServiceDemoContent } from "./automotive-service-demo-types";

/**
 * All Summit Auto Care–specific content lives here and nowhere else.
 * Every component under src/components/demos/automotive-services reads
 * its copy from this object (or a future sibling implementing the same
 * AutomotiveServiceDemoContent shape) — nothing Summit-specific is
 * hardcoded in JSX. Work examples live separately in
 * summit-auto-care-work.ts, since the gallery changes independently of
 * brand copy.
 *
 * Summit Auto Care is an explicitly fictional SHENOVA demo concept — a
 * general automotive service center (not a dealership: no inventory,
 * no financing, no trade-in flow — see Apex Auto for that model).
 * Nothing here claims a review rating, a review count, a years-in-
 * business figure, a license number, an ASE/BAR/STAR/OEM certification,
 * an insurance-company partnership, an award, or a warranty — see the
 * project's demo honesty requirements. "Licensed Shop" and "Locally
 * Owned" are kept as neutral, configurable status labels (a real
 * client would replace them with their own verified information); no
 * specific license number or certifying body is invented.
 *
 * Reusability note: Summit itself launches with general repair &
 * maintenance services only (no collision/body work, no smog check) —
 * that's a deliberate choice to keep this demo's own content honest and
 * uncluttered, not a limit of the architecture. A future collision shop
 * or smog/emissions shop is a new content file implementing this same
 * AutomotiveServiceDemoContent interface, adding entries like
 * "Collision Repair & Paint" or "Smog Check & Emissions Testing" to its
 * own `services.items` array — no component code changes required.
 */
export const summitAutoCare: AutomotiveServiceDemoContent = {
  brand: {
    name: "Summit Auto Care",
    wordmark: "Summit Auto Care",
    tagline: "Straight answers. Solid work. Every time.",
    phoneDigits: "5550163947",
    phoneDisplay: "(555) 016-3947",
    email: "hello@summitautocare.com",
  },

  nav: {
    links: [
      { label: "Services", href: "/examples/automotive-services/services" },
      { label: "Our Work", href: "/examples/automotive-services/work" },
      { label: "How It Works", href: "/examples/automotive-services#process" },
      { label: "About", href: "/examples/automotive-services#about" },
      { label: "FAQ", href: "/examples/automotive-services#faq" },
    ],
    primaryCta: { label: "Request Service", href: "/examples/automotive-services#request-service" },
  },

  hero: {
    eyebrow: "General Automotive Repair & Maintenance",
    headline: "Straight answers. Solid work. Every time.",
    subhead:
      "Summit Auto Care diagnoses the problem, explains it in plain terms, and gives you a clear estimate before any work begins — no guesswork, no surprises on pickup.",
    primaryCta: { label: "Request Service", href: "/examples/automotive-services#request-service" },
    secondaryCta: { label: "Call Now", href: "tel:+15550163947" },
    image: {
      src: "/demos/automotive-services/summit-auto-care/hero-shop-bay.jpg",
      alt: "Technician working on a vehicle on a lift inside Summit Auto Care's service bay",
      variant: "slate",
      seed: 1,
    },
    trustBadges: ["Licensed Shop", "Locally Owned"],
  },

  services: {
    eyebrow: "What We Fix",
    heading: "Our services",
    body: "General repair and maintenance today — architected so a future collision shop, smog shop, or specialty service center can swap these in for their own service list.",
    items: [
      {
        slug: "diagnostics",
        name: "Diagnostics",
        shortDescription:
          "Computer diagnostics and hands-on inspection to find the actual cause of a warning light or drivability issue.",
        highlights: ["Check engine light diagnosis", "Drivability & performance issues", "Pre-repair inspection"],
        image: {
          src: "/demos/automotive-services/summit-auto-care/service-diagnostics.jpg",
          alt: "Technician connecting a diagnostic scan tool to a vehicle's onboard computer",
          variant: "azure",
          seed: 11,
        },
      },
      {
        slug: "brake-service",
        name: "Brake Service",
        shortDescription: "Pad, rotor, and brake system service and repair for safer, quieter stopping.",
        highlights: ["Pad & rotor replacement", "Brake fluid service", "Caliper & line repair"],
        image: {
          src: "/demos/automotive-services/summit-auto-care/service-brakes.jpg",
          alt: "Technician installing a new brake caliper and rotor",
          variant: "slate",
          seed: 12,
        },
      },
      {
        slug: "engine-repair",
        name: "Engine Repair",
        shortDescription: "Engine repair and maintenance, from routine service to larger mechanical work.",
        highlights: ["Timing & belt service", "Gasket & seal repair", "Cooling system service"],
        image: {
          src: "/demos/automotive-services/summit-auto-care/service-engine.jpg",
          alt: "Technician working on an open engine bay",
          variant: "amber",
          seed: 13,
        },
      },
      {
        slug: "ac-heating",
        name: "AC & Heating",
        shortDescription: "Air conditioning and heating system diagnosis, repair, and recharge service.",
        highlights: ["AC recharge & leak repair", "Compressor & condenser service", "Heater core & blower repair"],
        image: {
          src: "/demos/automotive-services/summit-auto-care/service-ac-heating.jpg",
          alt: "Technician servicing a vehicle's air conditioning system under the hood",
          variant: "azure",
          seed: 14,
        },
      },
      {
        slug: "oil-maintenance",
        name: "Oil & Maintenance",
        shortDescription: "Oil changes and scheduled maintenance to keep small issues from becoming big ones.",
        highlights: ["Oil & filter service", "Fluid checks & top-offs", "Scheduled maintenance intervals"],
        image: {
          src: "/demos/automotive-services/summit-auto-care/service-oil-maintenance.jpg",
          alt: "Technician draining oil during a routine maintenance service",
          variant: "slate",
          seed: 15,
        },
      },
      {
        slug: "suspension-steering",
        name: "Suspension & Steering",
        shortDescription: "Suspension and steering repair for a smoother, more controlled ride.",
        highlights: ["Shocks & struts", "Alignment-related repair", "Steering & control arm service"],
        image: {
          src: "/demos/automotive-services/summit-auto-care/service-suspension.jpg",
          alt: "Technician inspecting a vehicle's front suspension components on a lift",
          variant: "amber",
          seed: 16,
        },
      },
      {
        slug: "electrical-repair",
        name: "Electrical Repair",
        shortDescription: "Battery, alternator, starter, and electrical system diagnosis and repair.",
        highlights: ["Battery & charging system", "Starter & alternator replacement", "Wiring & electrical faults"],
        image: {
          src: "/demos/automotive-services/summit-auto-care/service-electrical.jpg",
          alt: "Technician testing a vehicle's battery and charging system",
          variant: "azure",
          seed: 17,
        },
      },
      {
        slug: "tire-service",
        name: "Tire Service",
        shortDescription: "Tire mounting, balancing, rotation, and replacement.",
        highlights: ["Tire mounting & balancing", "Rotation & pressure service", "Tire replacement"],
        image: {
          src: "/demos/automotive-services/summit-auto-care/service-tires.jpg",
          alt: "Technician mounting a tire onto a wheel in the service bay",
          variant: "slate",
          seed: 18,
        },
      },
    ],
    viewAllCta: { label: "View All Services", href: "/examples/automotive-services/services" },
  },

  commonProblems: {
    eyebrow: "Not Sure What's Wrong?",
    heading: "Common problems we hear about",
    body: "If any of this sounds familiar, it's worth having a technician take a look.",
    items: [
      {
        symptom: "Check engine light is on",
        explanation: "Could be something minor or something worth catching early — a diagnostic scan tells you which.",
        relatedServiceSlug: "diagnostics",
      },
      {
        symptom: "Brakes squeaking or grinding",
        explanation: "Usually worn pads, but grinding can mean rotor damage — best not to wait on this one.",
        relatedServiceSlug: "brake-service",
      },
      {
        symptom: "Car won't start or cranks slowly",
        explanation: "Often the battery, starter, or alternator — an electrical diagnosis narrows it down fast.",
        relatedServiceSlug: "electrical-repair",
      },
      {
        symptom: "AC isn't blowing cold",
        explanation: "Could be low refrigerant, a leak, or a failing component — worth checking before summer heat.",
        relatedServiceSlug: "ac-heating",
      },
      {
        symptom: "Steering feels loose or the car pulls",
        explanation: "Often a suspension or steering component — this affects handling and is worth addressing.",
        relatedServiceSlug: "suspension-steering",
      },
      {
        symptom: "Overdue for an oil change",
        explanation: "Staying on schedule is the simplest way to avoid bigger repairs down the road.",
        relatedServiceSlug: "oil-maintenance",
      },
    ],
  },

  whyUs: {
    eyebrow: "Why Summit",
    heading: "Straightforward auto repair",
    points: [
      {
        title: "Clear Estimates",
        body: "You'll see the diagnosis and the estimate before any work starts — no repairs happen without your sign-off.",
      },
      {
        title: "Work You Can See",
        body: "We're glad to show you what we found and what was replaced — nothing about the repair is a black box.",
      },
      {
        title: "Straightforward Communication",
        body: "Plain-language explanations, not jargon — you'll know what's wrong and what your options are.",
      },
      {
        title: "Locally Owned & Operated",
        body: "A local shop making local decisions, not a call center routing you to a subcontractor.",
      },
    ],
  },

  workHeading: {
    eyebrow: "Recent Work",
    heading: "Recent work",
    body: "A look at recent repair and maintenance work — see the full gallery for everything we've done.",
    viewAllCta: { label: "View All Work", href: "/examples/automotive-services/work" },
  },

  process: {
    eyebrow: "How It Works",
    heading: "Requesting service",
    body: "The same straightforward process whether it's a routine oil change or a bigger repair.",
    steps: [
      {
        step: 1,
        title: "Tell Us What's Going On",
        description: "Submit a service request with your vehicle info and what you're noticing — takes a couple of minutes.",
      },
      {
        step: 2,
        title: "We Confirm a Time",
        description: "We follow up to confirm an appointment and, if needed, schedule a diagnostic.",
      },
      {
        step: 3,
        title: "Diagnosis & Estimate",
        description: "We inspect the vehicle and give you a clear, written estimate before any work begins.",
      },
      {
        step: 4,
        title: "Work Completed & Reviewed",
        description: "Once approved, we complete the work and walk you through what was done before you pick up.",
      },
    ],
  },

  about: {
    eyebrow: "About Summit",
    heading: "A local shop built around getting it right the first time",
    paragraphs: [
      "Summit Auto Care is a locally owned general automotive repair shop handling diagnostics, brakes, engine work, and routine maintenance for drivers in and around Crestline.",
      "We keep the team small and the shop organized so the technician who diagnoses your vehicle is the same one who explains what's happening and sees the repair through.",
    ],
    image: {
      src: "/demos/automotive-services/summit-auto-care/about-shop-team.jpg",
      // Alt text updated to match what the supplied photo actually shows — a
      // wide shop-floor shot, not technicians conferring over a report (no
      // photo matching that original depiction was supplied).
      alt: "Wide view of the Summit Auto Care shop floor with vehicles on lifts",
      variant: "azure",
      seed: 21,
    },
  },

  trust: {
    eyebrow: "Licensed Shop",
    heading: "Working with confidence",
    body: "Summit Auto Care operates as a licensed automotive repair shop. This is a SHENOVA demo, so the badges below are placeholders for where a real client's verified credentials — license number, certifications, insurance information — would appear.",
    badges: ["Licensed Shop", "Locally Owned"],
    disclaimer:
      "Demo content — on a real Summit Auto Care site, this section would show the shop's actual license number, any real certifications, and verified insurance information, not placeholder labels.",
  },

  faq: {
    eyebrow: "FAQ",
    heading: "Common questions",
    items: [
      {
        question: "How do I get an estimate?",
        answer:
          "Fill out the request form below with your vehicle info and what you're noticing, and we'll follow up to schedule a diagnostic and confirm an estimate before any work starts.",
      },
      {
        question: "What information do I need to provide?",
        answer:
          "Your vehicle's year, make, and model, a brief description of the issue, and how to reach you. A VIN or insurance information is never required to request service.",
      },
      {
        question: "Do you offer free estimates?",
        answer: "Yes — the initial diagnosis and the written estimate that follows it are both free.",
      },
      {
        question: "How long does a typical repair take?",
        answer:
          "It depends on the issue — routine maintenance might take under an hour, while a bigger repair takes longer. You'll get a timeframe as part of your estimate.",
      },
      {
        question: "Are you a licensed shop?",
        answer: "Yes. License and insurance details are available on request — see the Licensed Shop section above.",
      },
    ],
  },

  requestService: {
    eyebrow: "Request Service",
    heading: "Tell us about your vehicle",
    body: "Share a few details and we'll follow up to schedule a diagnostic and estimate.",
    serviceOptions: [
      "Diagnostics",
      "Brake Service",
      "Engine Repair",
      "AC & Heating",
      "Oil & Maintenance",
      "Suspension & Steering",
      "Electrical Repair",
      "Tire Service",
      "Not sure yet",
    ],
    submitLabel: "Request Service",
    disclaimer:
      "This is a demo experience — no request is actually submitted to Summit Auto Care. A real Summit Auto Care site would route this to the shop's actual inbox or CRM.",
    confirmationHeading: "Thanks — here's what happens next",
    confirmationBody:
      "This is a demo, so nothing was actually submitted. On a real SHENOVA client site, this would notify the shop directly and kick off scheduling for a diagnostic and estimate.",
  },

  visit: {
    addressLines: ["4210 Summit Trail Road", "Crestline", "(Demo address — fictional)"],
    hours: [
      { day: "Mon – Fri", hours: "7:30am – 6:00pm" },
      { day: "Sat", hours: "8:00am – 2:00pm" },
      { day: "Sun", hours: "Closed" },
    ],
    phoneDisplay: "(555) 016-3947",
    phoneHref: "tel:+15550163947",
    email: "hello@summitautocare.com",
    areaNote: "Also serving Dellwood, Northgate, and Fairview Heights.",
  },

  finalCta: {
    heading: "Ready to get your vehicle looked at?",
    body: "Request service online or call the shop directly — whichever is easier for you.",
    primaryCta: { label: "Request Service", href: "/examples/automotive-services#request-service" },
    secondaryCta: { label: "Call Now", href: "tel:+15550163947" },
  },

  footer: {
    note: "Summit Auto Care is a fictional concept created by SHENOVA to demonstrate what a real automotive service website could look like.",
  },

  demoBadge: {
    label: "SHENOVA Demo",
    ctaLabel: "Build a site like this →",
    ctaHref: "/start",
    homeHref: "/",
  },
};
