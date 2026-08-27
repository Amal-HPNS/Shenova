import type { ContractorDemoContent } from "./contractor-demo-types";

/**
 * All Stone Ridge–specific content lives here and nowhere else. Every
 * component under src/components/demos/contractors reads its copy
 * from this object (or a future sibling implementing the same
 * ContractorDemoContent shape) — nothing contractor-specific is
 * hardcoded in JSX. Projects live separately in
 * stone-ridge-projects.ts, since the gallery changes independently of
 * brand copy.
 *
 * Stone Ridge Construction is an explicitly fictional SHENOVA demo
 * concept. Nothing here claims a review rating, a review count, a
 * years-in-business figure, a license number, an award, or a
 * certification — see the project's demo honesty requirements.
 * "Licensed" and "Insured" are kept as neutral, configurable status
 * labels (a real client would replace them with their own verified
 * information); no specific license number or insurer is invented.
 */
export const stoneRidge: ContractorDemoContent = {
  brand: {
    name: "Stone Ridge Construction",
    wordmark: "Stone Ridge",
    tagline: "Built to last. Priced to trust.",
    phoneDigits: "5550198234",
    phoneDisplay: "(555) 019-8234",
    email: "hello@stoneridgeconstruction.com",
  },

  nav: {
    links: [
      { label: "Services", href: "/examples/contractors/services" },
      { label: "Projects", href: "/examples/contractors/projects" },
      { label: "Process", href: "/examples/contractors#process" },
      { label: "Service Area", href: "/examples/contractors#service-area" },
      { label: "About", href: "/examples/contractors#about" },
      { label: "FAQ", href: "/examples/contractors#faq" },
    ],
    primaryCta: { label: "Get a Quote", href: "/examples/contractors#quote" },
  },

  hero: {
    eyebrow: "General Contractor & Home Services",
    headline: "Built to last. Priced to trust.",
    subhead:
      "Stone Ridge Construction handles roofing, remodeling, and concrete work with straightforward pricing and no surprises at the end.",
    primaryCta: { label: "Get a Quote", href: "/examples/contractors#quote" },
    secondaryCta: { label: "See Our Work", href: "/examples/contractors/projects" },
    image: {
      src: "/demos/contractors/stone-ridge/stone-ridge-hero.jpg",
      alt: "Stone Ridge Construction crew installing shingles on a residential roof",
      variant: "paper",
      seed: 1,
    },
    trustBadges: ["Licensed", "Insured"],
  },

  services: {
    eyebrow: "What We Do",
    heading: "Our services",
    body: "Three core services today — architected so a future Stone Ridge–style client in any home-service trade can swap these in for their own.",
    items: [
      {
        slug: "roofing",
        name: "Roofing",
        shortDescription:
          "Roof replacement, repair, and new installation for asphalt, metal, and shingle roofing.",
        highlights: ["Full roof replacement", "Storm damage repair", "New construction roofing"],
        image: {
          src: "/demos/contractors/stone-ridge/stone-ridge-service-roofing.jpg",
          alt: "Roofing crew nailing new shingles into place",
          variant: "clay",
          seed: 11,
        },
      },
      {
        slug: "remodeling",
        name: "Remodeling",
        shortDescription:
          "Kitchen, bathroom, and basement remodeling — from a single-room update to a full renovation.",
        highlights: ["Kitchen remodels", "Bathroom renovations", "Basement finishing"],
        image: {
          src: "/demos/contractors/stone-ridge/stone-ridge-service-remodeling.jpg",
          alt: "Renovated kitchen with white cabinetry and a wood-toned island",
          variant: "paper",
          seed: 12,
        },
      },
      {
        slug: "concrete",
        name: "Concrete",
        shortDescription:
          "Driveways, patios, walkways, and foundation repair, poured and finished on-site.",
        highlights: ["Driveway replacement", "Patios & walkways", "Foundation repair"],
        image: {
          src: "/demos/contractors/stone-ridge/stone-ridge-service-concrete.jpg",
          alt: "Crew pouring and finishing a concrete slab",
          variant: "moss",
          seed: 13,
        },
      },
    ],
    viewAllCta: { label: "View All Services", href: "/examples/contractors/services" },
  },

  whyUs: {
    eyebrow: "Why Stone Ridge",
    heading: "Home improvement, done right",
    points: [
      {
        title: "Transparent Quotes",
        body: "Every quote lays out the full scope of work up front — no vague line items, no surprise costs once the job starts.",
      },
      {
        title: "Quality Craftsmanship",
        body: "Work is done to last, not just to pass a walkthrough. We stand behind what we build.",
      },
      {
        title: "Clear Communication",
        body: "You'll know what's happening and when — from the first quote through the final walkthrough.",
      },
      {
        title: "Locally Owned & Operated",
        body: "A local crew making local decisions, not a call center routing you to a subcontractor.",
      },
    ],
  },

  projectsHeading: {
    eyebrow: "Recent Work",
    heading: "Recent projects",
    body: "A look at recent roofing, remodeling, and concrete work — see the full gallery for everything we've done.",
    viewAllCta: { label: "View All Projects", href: "/examples/contractors/projects" },
  },

  process: {
    eyebrow: "How It Works",
    heading: "Our process",
    body: "The same straightforward process for every project, big or small.",
    steps: [
      {
        step: 1,
        title: "Request a Quote",
        description: "Tell us about your project and how to reach you — takes a couple of minutes.",
      },
      {
        step: 2,
        title: "On-Site Assessment",
        description: "We visit the property, take measurements, and talk through what you're looking for.",
      },
      {
        step: 3,
        title: "Detailed Proposal",
        description: "You get a clear, itemized proposal — scope of work, materials, and pricing.",
      },
      {
        step: 4,
        title: "Work Begins",
        description: "Once approved, we schedule the work and keep you updated as it progresses.",
      },
      {
        step: 5,
        title: "Final Walkthrough",
        description: "We walk the finished job with you before considering it complete.",
      },
    ],
  },

  serviceArea: {
    eyebrow: "Service Area",
    heading: "Where we work",
    body: "Stone Ridge Construction serves Ashford and the surrounding area. Not sure if you're in range? Ask when you request a quote.",
    cities: ["Ashford", "Brookline", "Millhaven", "Cedar Ridge", "Northfield", "Riverton"],
  },

  about: {
    eyebrow: "About Stone Ridge",
    heading: "A local crew, built around doing the job right",
    paragraphs: [
      "Stone Ridge Construction is a locally owned general contractor handling roofing, remodeling, and concrete work for homeowners in and around Ashford.",
      "We keep crews small and jobs manageable so the person who quoted your project is the same person who checks in while it's underway.",
    ],
    image: {
      src: "/demos/contractors/stone-ridge/stone-ridge-about.jpg",
      alt: "Stone Ridge Construction crew reviewing project plans inside a framed addition",
      variant: "moss",
      seed: 21,
    },
  },

  trust: {
    eyebrow: "Licensed & Insured",
    heading: "Working with confidence",
    body: "Stone Ridge Construction operates as a licensed and insured contractor. This is a SHENOVA demo, so the badges below are placeholders for where a real client's verified credentials — license number, insurance carrier, certifications — would appear.",
    badges: ["Licensed", "Insured"],
    disclaimer:
      "Demo content — on a real Stone Ridge site, this section would show the business's actual license number, insurance information, and any real certifications, not placeholder labels.",
  },

  faq: {
    eyebrow: "FAQ",
    heading: "Common questions",
    items: [
      {
        question: "How do I get a quote?",
        answer:
          "Fill out the quote request form below with a bit about your project, and we'll follow up to schedule an on-site assessment.",
      },
      {
        question: "What areas do you serve?",
        answer:
          "We serve Ashford and the surrounding towns — see the Service Area section above for the full list. If you're not sure whether you're in range, ask when you request a quote.",
      },
      {
        question: "Do you offer free estimates?",
        answer: "Yes — the on-site assessment and the proposal that follows it are both free.",
      },
      {
        question: "How long does a typical project take?",
        answer:
          "It depends on the scope — a repair might take a day, while a full remodel takes longer. You'll get a project timeline as part of your proposal.",
      },
      {
        question: "Are you licensed and insured?",
        answer:
          "Yes. License and insurance details are available on request — see the Licensed & Insured section above.",
      },
    ],
  },

  quote: {
    eyebrow: "Get a Quote",
    heading: "Tell us about your project",
    body: "Share a few details and we'll follow up to schedule a free on-site assessment.",
    serviceOptions: ["Roofing", "Remodeling", "Concrete", "Not sure yet"],
    contactMethodOptions: ["Phone", "Email", "Text"],
    submitLabel: "Request a Quote",
    disclaimer:
      "This is a demo experience — no request is actually submitted to Stone Ridge Construction. A real Stone Ridge site would route this to the business's actual inbox or CRM.",
    confirmationHeading: "Thanks — here's what happens next",
    confirmationBody:
      "This is a demo, so nothing was actually submitted. On a real SHENOVA client site, this would notify the business directly and kick off scheduling for an on-site assessment.",
  },

  visit: {
    addressLines: ["1420 Ridge Line Road", "Ashford", "(Demo address — fictional)"],
    hours: [
      { day: "Mon – Fri", hours: "7:00am – 5:00pm" },
      { day: "Sat", hours: "8:00am – 1:00pm" },
      { day: "Sun", hours: "Closed" },
    ],
    phoneDisplay: "(555) 019-8234",
    phoneHref: "tel:+15550198234",
    email: "hello@stoneridgeconstruction.com",
  },

  footer: {
    note: "Stone Ridge Construction is a fictional concept created by SHENOVA to demonstrate what a real contractor website could look like.",
  },

  demoBadge: {
    label: "SHENOVA Demo",
    ctaLabel: "Build a site like this →",
    ctaHref: "/start",
    homeHref: "/",
  },
};
