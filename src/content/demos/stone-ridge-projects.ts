import type { Project } from "./contractor-demo-types";

/**
 * Fictional Stone Ridge Construction project gallery — 9 projects
 * spanning the three services this demo launches with (Roofing,
 * Remodeling, Concrete), used to demonstrate the homepage "Recent
 * Projects" grid, the full gallery page, and project detail pages.
 * Nothing here claims a measurable result, a customer quote, a
 * timeline, or a budget figure — see the project's demo honesty
 * requirements. Descriptions read as factual captions, not
 * testimonials.
 *
 * Every project has a working detail page at
 * /examples/contractors/projects/[slug] via generateStaticParams — the
 * Ashford Full Roof Replacement (first in this array) is the flagship
 * case study with a before/after pair and a 3-image gallery; the rest
 * have a single photo each, so the page architecture is proven out
 * across the whole set, not just one showcase project.
 */
export const stoneRidgeProjects: Project[] = [
  {
    slug: "ashford-full-roof-replacement",
    title: "Full Roof Replacement",
    category: "Roofing",
    location: "Ashford",
    description:
      "A complete tear-off and replacement of an aging asphalt shingle roof, including new underlayment, flashing, and ridge venting.",
    featured: true,
    images: [
      {
        src: "/demos/contractors/stone-ridge/project-ashford-roof-01.jpg",
        alt: "Completed roof replacement, Ashford",
        variant: "clay",
        seed: 301,
      },
      {
        src: "/demos/contractors/stone-ridge/project-ashford-roof-02.jpg",
        alt: "New shingle detail and ridge line, Ashford roof replacement",
        variant: "moss",
        seed: 302,
      },
      {
        src: "/demos/contractors/stone-ridge/project-ashford-roof-03.jpg",
        alt: "Roofing crew installing underlayment, Ashford",
        variant: "paper",
        seed: 303,
      },
    ],
    beforeAfter: {
      before: {
        src: "/demos/contractors/stone-ridge/project-ashford-roof-before.jpg",
        alt: "Roof before replacement, worn asphalt shingles",
        variant: "clay",
        seed: 304,
      },
      after: {
        src: "/demos/contractors/stone-ridge/project-ashford-roof-after.jpg",
        alt: "Roof after replacement, new asphalt shingles",
        variant: "clay",
        seed: 305,
      },
    },
  },
  {
    slug: "brookline-storm-damage-roof-repair",
    title: "Roof Repair After Storm Damage",
    category: "Roofing",
    location: "Brookline",
    description:
      "Localized shingle and flashing repair following wind damage, matched to the existing roof to keep the repair visually consistent.",
    images: [
      {
        src: "/demos/contractors/stone-ridge/project-brookline-storm-repair.jpg",
        alt: "Repaired section of roof after storm damage, Brookline",
        variant: "moss",
        seed: 311,
      },
    ],
  },
  {
    slug: "cedar-ridge-metal-roof-installation",
    title: "Metal Roof Installation",
    category: "Roofing",
    location: "Cedar Ridge",
    description:
      "A standing-seam metal roof installed over a new home build, chosen for long-term durability and a clean, modern roofline.",
    images: [
      {
        src: "/demos/contractors/stone-ridge/project-cedar-ridge-metal-roof.jpg",
        alt: "Standing-seam metal roof installation, Cedar Ridge",
        variant: "clay",
        seed: 312,
      },
    ],
  },
  {
    slug: "millhaven-kitchen-remodel",
    title: "Kitchen Remodel",
    category: "Remodeling",
    location: "Millhaven",
    description:
      "A full kitchen remodel including new cabinetry, countertops, and layout changes to open the space toward the adjoining dining area.",
    featured: true,
    images: [
      {
        src: "/demos/contractors/stone-ridge/project-millhaven-kitchen.jpg",
        alt: "Remodeled kitchen with new cabinetry, Millhaven",
        variant: "paper",
        seed: 321,
      },
    ],
  },
  {
    slug: "northfield-bathroom-renovation",
    title: "Bathroom Renovation",
    category: "Remodeling",
    location: "Northfield",
    description:
      "A full bathroom renovation with a walk-in shower conversion, new tile work, and updated fixtures throughout.",
    images: [
      {
        src: "/demos/contractors/stone-ridge/project-northfield-bathroom.jpg",
        alt: "Renovated bathroom with walk-in shower, Northfield",
        variant: "moss",
        seed: 322,
      },
    ],
  },
  {
    slug: "ashford-basement-finishing",
    title: "Basement Finishing",
    category: "Remodeling",
    location: "Ashford",
    description:
      "An unfinished basement converted into usable living space, including framing, insulation, drywall, and flooring.",
    images: [
      {
        src: "/demos/contractors/stone-ridge/project-ashford-basement.jpg",
        alt: "Finished basement living space, Ashford",
        variant: "paper",
        seed: 323,
      },
    ],
  },
  {
    slug: "riverton-driveway-replacement",
    title: "Driveway Replacement",
    category: "Concrete",
    location: "Riverton",
    description:
      "A cracked, aging driveway removed and replaced with a new reinforced concrete pour, finished with a broom texture for traction.",
    featured: true,
    images: [
      {
        src: "/demos/contractors/stone-ridge/project-riverton-driveway.jpg",
        alt: "New concrete driveway, Riverton",
        variant: "clay",
        seed: 331,
      },
    ],
  },
  {
    slug: "brookline-patio-walkway",
    title: "Patio & Walkway Installation",
    category: "Concrete",
    location: "Brookline",
    description:
      "A new backyard patio and connecting front walkway, poured and finished to match the home's existing exterior stonework.",
    images: [
      {
        src: "/demos/contractors/stone-ridge/project-brookline-patio.jpg",
        alt: "New concrete patio and walkway, Brookline",
        variant: "moss",
        seed: 332,
      },
    ],
  },
  {
    slug: "cedar-ridge-foundation-repair",
    title: "Foundation Repair",
    category: "Concrete",
    location: "Cedar Ridge",
    description:
      "Structural crack repair and waterproofing along a home's foundation wall, addressing a recurring basement moisture issue.",
    images: [
      {
        src: "/demos/contractors/stone-ridge/project-cedar-ridge-foundation.jpg",
        alt: "Foundation repair and waterproofing, Cedar Ridge",
        variant: "clay",
        seed: 333,
      },
    ],
  },
];
