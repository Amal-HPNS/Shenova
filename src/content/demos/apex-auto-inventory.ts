import type { Vehicle } from "./dealership-demo-types";

/**
 * Fictional Apex Auto inventory — 12 vehicles spanning a realistic
 * independent-dealer mix (multiple makes, body styles, and price
 * points), used to demonstrate the homepage quick search, the full
 * inventory filters, and vehicle detail pages. Nothing here claims a
 * Carfax history, accident history, certification, or warranty — see
 * the project's demo honesty requirements. Prices, mileage, and specs
 * are invented for demonstration only.
 *
 * Every vehicle has a working detail page at
 * /examples/automotive/dealership/inventory/[slug] via generateStaticParams — the
 * 2022 BMW 330i (first in this array) is the fully art-directed
 * showcase with a 5-image gallery, all five of the SAME physical
 * vehicle; the other 11 vehicles each carry a single real-photo slot
 * (used as both the card thumbnail and the whole detail-page gallery).
 *
 * IMAGE SLOTS — each `images` entry is an ImageRef (see
 * shared-demo-types.ts). Real photography from the client-provided photo
 * pack is now wired into every slot below via `src`, pointing at
 * public/demos/automotive/apex/. If a future vehicle is added without a
 * photo yet, just omit `src` on its ImageRef — EditorialImage falls back
 * to generated placeholder art automatically (see editorial-image.tsx),
 * no component changes needed either way.
 *
 * Filename → vehicle mapping actually wired (see also the README in
 * public/demos/automotive/apex/):
 *   apex-hero.jpg              → apex-auto.ts hero.image
 *   apex-showroom.jpg          → apex-auto.ts about.image
 *   bmw-330i-01.jpg            → 2022-bmw-330i, images[0] (front 3/4)
 *   bmw-330i-02.jpg            → 2022-bmw-330i, images[1] (rear 3/4)
 *   bmw-330i-03.jpg            → 2022-bmw-330i, images[2] (alternate exterior angle)
 *   bmw-330i-interior.jpg      → 2022-bmw-330i, images[3] (interior)
 *   bmw-330i-dashboard.jpg     → 2022-bmw-330i, images[4] (dashboard)
 *   vehicle-02.jpg             → 2021-mercedes-benz-c300
 *   vehicle-03.jpg             → 2023-audi-q5
 *   vehicle-04.jpg             → 2020-ford-f150-xlt
 *   vehicle-05.jpg             → 2022-toyota-camry-xse
 *   vehicle-06.jpg             → 2021-chevrolet-tahoe-lt
 *   vehicle-07.jpg             → 2023-honda-accord-sport
 *   vehicle-08.jpg             → 2019-porsche-macan
 *   vehicle-09.jpg             → 2022-tesla-model-3
 *   vehicle-10.jpg             → 2021-jeep-wrangler-unlimited-sahara
 *   vehicle-11.jpg             → 2020-audi-a4
 *   vehicle-12.jpg             → 2022-gmc-sierra-1500
 */
export const apexAutoInventory: Vehicle[] = [
  {
    slug: "2022-bmw-330i",
    year: 2022,
    make: "BMW",
    model: "3 Series",
    trim: "330i",
    price: 34500,
    mileage: 18240,
    bodyStyle: "Sedan",
    drivetrain: "RWD",
    transmission: "Automatic",
    fuelType: "Gasoline",
    exteriorColor: "Alpine White",
    description:
      "A well-equipped 330i sedan finished in Alpine White over a tan leather interior. Balanced, quick, and ready for a test drive.",
    features: [
      "Leather Seats",
      "Panoramic Sunroof",
      "Navigation System",
      "Heated Front Seats",
      "Apple CarPlay",
      "Blind Spot Monitoring",
      "Premium Sound System",
    ],
    featured: true,
    // All five slots below are the SAME physical vehicle — see
    // bmw-330i-*.jpg in the mapping above. Order matches the incoming
    // gallery: front 3/4, rear 3/4, alternate exterior angle, interior,
    // dashboard.
    images: [
      {
        src: "/demos/automotive/apex/bmw-330i-01.jpg",
        alt: "2022 BMW 330i, front three-quarter exterior",
        variant: "carbon",
        seed: 101,
      },
      {
        src: "/demos/automotive/apex/bmw-330i-02.jpg",
        alt: "2022 BMW 330i, rear three-quarter exterior",
        variant: "steel",
        seed: 102,
      },
      {
        src: "/demos/automotive/apex/bmw-330i-03.jpg",
        alt: "2022 BMW 330i, alternate exterior angle",
        variant: "carbon",
        seed: 103,
      },
      {
        src: "/demos/automotive/apex/bmw-330i-interior.jpg",
        alt: "2022 BMW 330i, interior",
        variant: "steel",
        seed: 104,
      },
      {
        src: "/demos/automotive/apex/bmw-330i-dashboard.jpg",
        alt: "2022 BMW 330i, dashboard",
        variant: "crimson",
        seed: 105,
      },
    ],
  },
  {
    slug: "2021-mercedes-benz-c300",
    year: 2021,
    make: "Mercedes-Benz",
    model: "C-Class",
    trim: "C300",
    price: 31900,
    mileage: 24610,
    bodyStyle: "Sedan",
    drivetrain: "RWD",
    transmission: "Automatic",
    fuelType: "Gasoline",
    exteriorColor: "Obsidian Black",
    description:
      "A clean C300 in Obsidian Black with a comfortable, tech-forward cabin. Smooth ride, easy to live with every day.",
    features: [
      "Leather Seats",
      "Ambient Interior Lighting",
      "Navigation System",
      "Backup Camera",
      "Heated Front Seats",
      "Android Auto",
    ],
    featured: true,
    images: [
      {
        src: "/demos/automotive/apex/vehicle-02.jpg",
        alt: "2021 Mercedes-Benz C300, front three-quarter exterior",
        variant: "carbon",
        seed: 111,
      },
    ],
  },
  {
    slug: "2023-audi-q5",
    year: 2023,
    make: "Audi",
    model: "Q5",
    trim: "Premium",
    price: 42800,
    mileage: 9120,
    bodyStyle: "SUV",
    drivetrain: "AWD",
    transmission: "Automatic",
    fuelType: "Gasoline",
    exteriorColor: "Glacier White",
    description:
      "A low-mileage Q5 in Glacier White with Audi's quattro all-wheel drive. Spacious, quiet, and nearly new.",
    features: [
      "Leather Seats",
      "Panoramic Sunroof",
      "Navigation System",
      "Heated & Ventilated Seats",
      "Adaptive Cruise Control",
      "Wireless Phone Charging",
      "Power Liftgate",
    ],
    featured: true,
    images: [
      {
        src: "/demos/automotive/apex/vehicle-03.jpg",
        alt: "2023 Audi Q5, front three-quarter exterior",
        variant: "steel",
        seed: 121,
      },
    ],
  },
  {
    slug: "2020-ford-f150-xlt",
    year: 2020,
    make: "Ford",
    model: "F-150",
    trim: "XLT",
    price: 29950,
    mileage: 41300,
    bodyStyle: "Truck",
    drivetrain: "4WD",
    transmission: "Automatic",
    fuelType: "Gasoline",
    exteriorColor: "Magnetic Gray",
    description:
      "A capable XLT SuperCrew in Magnetic Gray, set up for work or weekends. Bed liner and tow package included.",
    features: [
      "Tow Package",
      "Backup Camera",
      "Bluetooth Connectivity",
      "Alloy Wheels",
      "Remote Start",
      "All-Weather Floor Mats",
    ],
    images: [
      {
        src: "/demos/automotive/apex/vehicle-04.jpg",
        alt: "2020 Ford F-150 XLT, front three-quarter exterior",
        variant: "carbon",
        seed: 131,
      },
    ],
  },
  {
    slug: "2022-toyota-camry-xse",
    year: 2022,
    make: "Toyota",
    model: "Camry",
    trim: "XSE",
    price: 26400,
    mileage: 15800,
    bodyStyle: "Sedan",
    drivetrain: "FWD",
    transmission: "Automatic",
    fuelType: "Gasoline",
    exteriorColor: "Supersonic Red",
    description:
      "A sharp-looking XSE in Supersonic Red with sport-tuned suspension and a well-kept interior throughout.",
    features: [
      "Leather Seats",
      "Moonroof",
      "Apple CarPlay",
      "Android Auto",
      "Lane Keep Assist",
      "Push-Button Start",
    ],
    featured: true,
    images: [
      {
        src: "/demos/automotive/apex/vehicle-05.jpg",
        alt: "2022 Toyota Camry XSE, front three-quarter exterior",
        variant: "crimson",
        seed: 141,
      },
    ],
  },
  {
    slug: "2021-chevrolet-tahoe-lt",
    year: 2021,
    make: "Chevrolet",
    model: "Tahoe",
    trim: "LT",
    price: 38700,
    mileage: 33450,
    bodyStyle: "SUV",
    drivetrain: "4WD",
    transmission: "Automatic",
    fuelType: "Gasoline",
    exteriorColor: "Black",
    description:
      "A three-row Tahoe LT with plenty of room for a family and gear. Straightforward, roomy, and easy to drive.",
    features: [
      "Third-Row Seating",
      "Leather Seats",
      "Navigation System",
      "Backup Camera",
      "Tow Package",
      "Heated Front Seats",
    ],
    images: [
      {
        src: "/demos/automotive/apex/vehicle-06.jpg",
        alt: "2021 Chevrolet Tahoe LT, front three-quarter exterior",
        variant: "steel",
        seed: 151,
      },
    ],
  },
  {
    slug: "2023-honda-accord-sport",
    year: 2023,
    make: "Honda",
    model: "Accord",
    trim: "Sport",
    price: 27300,
    mileage: 6540,
    bodyStyle: "Sedan",
    drivetrain: "FWD",
    transmission: "Automatic",
    fuelType: "Gasoline",
    exteriorColor: "Sonic Gray Pearl",
    description:
      "A nearly-new Accord Sport in Sonic Gray Pearl. Efficient, comfortable, and barely broken in.",
    features: [
      "Backup Camera",
      "Apple CarPlay",
      "Android Auto",
      "Lane Keep Assist",
      "Alloy Wheels",
      "Bluetooth Connectivity",
    ],
    images: [
      {
        src: "/demos/automotive/apex/vehicle-07.jpg",
        alt: "2023 Honda Accord Sport, front three-quarter exterior",
        variant: "carbon",
        seed: 161,
      },
    ],
  },
  {
    slug: "2019-porsche-macan",
    year: 2019,
    make: "Porsche",
    model: "Macan",
    price: 36900,
    mileage: 38900,
    bodyStyle: "SUV",
    drivetrain: "AWD",
    transmission: "Automatic",
    fuelType: "Gasoline",
    exteriorColor: "Jet Black Metallic",
    description:
      "A driver-focused Macan in Jet Black Metallic — genuinely fun to drive with the practicality of an SUV.",
    features: [
      "Leather Seats",
      "Panoramic Sunroof",
      "Navigation System",
      "Heated Front Seats",
      "Premium Sound System",
      "Alloy Wheels",
    ],
    images: [
      {
        src: "/demos/automotive/apex/vehicle-08.jpg",
        alt: "2019 Porsche Macan, front three-quarter exterior",
        variant: "crimson",
        seed: 171,
      },
    ],
  },
  {
    slug: "2022-tesla-model-3",
    year: 2022,
    make: "Tesla",
    model: "Model 3",
    trim: "Long Range",
    price: 33200,
    mileage: 19700,
    bodyStyle: "Sedan",
    drivetrain: "RWD",
    transmission: "Automatic",
    fuelType: "Electric",
    exteriorColor: "Pearl White",
    description:
      "A Long Range Model 3 in Pearl White with a minimalist interior and strong efficiency for daily driving.",
    features: [
      "Autopilot Hardware",
      "Premium Sound System",
      "Heated Front Seats",
      "Wireless Phone Charging",
      "Glass Roof",
    ],
    images: [
      {
        src: "/demos/automotive/apex/vehicle-09.jpg",
        alt: "2022 Tesla Model 3, front three-quarter exterior",
        variant: "steel",
        seed: 181,
      },
    ],
  },
  {
    slug: "2021-jeep-wrangler-unlimited-sahara",
    year: 2021,
    make: "Jeep",
    model: "Wrangler Unlimited",
    trim: "Sahara",
    price: 34100,
    mileage: 27600,
    bodyStyle: "SUV",
    drivetrain: "4WD",
    transmission: "Automatic",
    fuelType: "Gasoline",
    exteriorColor: "Firecracker Red",
    description:
      "A four-door Wrangler Sahara in Firecracker Red, set up for weekend trail runs or the daily commute.",
    features: [
      "Removable Hardtop",
      "Backup Camera",
      "Bluetooth Connectivity",
      "Alloy Wheels",
      "Tow Package",
    ],
    images: [
      {
        src: "/demos/automotive/apex/vehicle-10.jpg",
        alt: "2021 Jeep Wrangler Unlimited Sahara, front three-quarter exterior",
        variant: "crimson",
        seed: 191,
      },
    ],
  },
  {
    slug: "2020-audi-a4",
    year: 2020,
    make: "Audi",
    model: "A4",
    trim: "Premium",
    price: 24750,
    mileage: 46200,
    bodyStyle: "Sedan",
    drivetrain: "AWD",
    transmission: "Automatic",
    fuelType: "Gasoline",
    exteriorColor: "Brilliant Black",
    description:
      "A well-priced A4 with quattro all-wheel drive in Brilliant Black. Comfortable, composed, and ready to go.",
    features: [
      "Leather Seats",
      "Navigation System",
      "Backup Camera",
      "Heated Front Seats",
      "Bluetooth Connectivity",
    ],
    images: [
      {
        src: "/demos/automotive/apex/vehicle-11.jpg",
        alt: "2020 Audi A4, front three-quarter exterior",
        variant: "steel",
        seed: 201,
      },
    ],
  },
  {
    slug: "2022-gmc-sierra-1500",
    year: 2022,
    make: "GMC",
    model: "Sierra 1500",
    trim: "SLE",
    price: 37450,
    mileage: 21300,
    bodyStyle: "Truck",
    drivetrain: "4WD",
    transmission: "Automatic",
    fuelType: "Gasoline",
    exteriorColor: "Summit White",
    description:
      "A capable Sierra 1500 SLE in Summit White with low mileage for its age. Ready for work or the weekend.",
    features: [
      "Tow Package",
      "Backup Camera",
      "Bluetooth Connectivity",
      "Bed Liner",
      "Alloy Wheels",
      "Remote Start",
    ],
    images: [
      {
        src: "/demos/automotive/apex/vehicle-12.jpg",
        alt: "2022 GMC Sierra 1500, front three-quarter exterior",
        variant: "carbon",
        seed: 211,
      },
    ],
  },
];
