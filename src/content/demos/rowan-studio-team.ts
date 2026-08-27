import type { TeamMember } from "./barbers-salons-demo-types";

/**
 * Rowan Studio's team — 4 fictional stylists, each with their own
 * specialty focus, sized to prove the team section reads correctly for
 * a small team (see TeamSection — the same layout also has to hold up
 * for a single solo operator, which is tested independently). No
 * invented years-of-experience, award, certification, or
 * celebrity-client claims — see the project's honesty requirements.
 */
export const rowanStudioTeam: TeamMember[] = [
  {
    slug: "rowan-ellis",
    name: "Rowan Ellis",
    role: "Founder & Barber",
    bio: "Opened the studio around one idea: a good haircut shouldn't feel rushed. Focuses on precision cuts and clean fades.",
    photo: {
      src: "/demos/barbers-salons/rowan-studio/team-rowan-ellis.jpg",
      alt: "Portrait of Rowan Ellis, Founder & Barber, smiling in the studio",
      variant: "brass",
      seed: 1,
    },
    specialties: ["Hair", "Grooming"],
  },
  {
    slug: "jade-whitfield",
    name: "Jade Whitfield",
    role: "Colorist",
    bio: "Spends most appointments talking through what will actually grow out well, not just what looks good the day you leave.",
    photo: {
      src: "/demos/barbers-salons/rowan-studio/team-jade-whitfield.jpg",
      alt: "Portrait of Jade Whitfield, Colorist, smiling in the studio",
      variant: "brass",
      seed: 2,
    },
    specialties: ["Color & Styling"],
  },
  {
    slug: "theo-marsh",
    name: "Theo Marsh",
    role: "Barber",
    bio: "Known around the studio for hot towel shaves and a steady hand with a straight razor.",
    photo: {
      src: "/demos/barbers-salons/rowan-studio/team-theo-marsh.jpg",
      alt: "Portrait of Theo Marsh, Barber, smiling in the studio",
      variant: "brass",
      seed: 3,
    },
    specialties: ["Hair", "Grooming"],
  },
  {
    slug: "simone-okafor",
    name: "Simone Okafor",
    role: "Lash & Brow Specialist",
    bio: "Focused entirely on lashes and brows — lifts, tints, and shaping tailored to your natural growth pattern.",
    photo: {
      src: "/demos/barbers-salons/rowan-studio/team-simone-okafor.jpg",
      alt: "Portrait of Simone Okafor, Lash & Brow Specialist, smiling in the studio",
      variant: "brass",
      seed: 4,
    },
    specialties: ["Beauty & Specialty"],
  },
];
