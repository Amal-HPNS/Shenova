import type { BarbersSalonsDemoContent, TeamMember } from "@/content/demos/barbers-salons-demo-types";
import { EditorialImage } from "@/components/demos/shared/editorial-image";

interface TeamSectionProps {
  teamHeading: BarbersSalonsDemoContent["teamHeading"];
  team: TeamMember[];
}

/** Built to read correctly whether `team` holds one stylist (solo
 * operator) or several (a small studio team) — the grid just wraps, so
 * a future client deleting three entries down to one, or adding more,
 * never breaks the layout. No years-of-experience, award,
 * certification, or follower-count claims anywhere here — see the
 * project's honesty requirements. Each card's "Book with [Name]" link
 * carries the stylist into the booking flow preselected. */
export function TeamSection({ teamHeading, team }: TeamSectionProps) {
  return (
    <section id="team" className="scroll-mt-20 bg-[#FAF7F1] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E4D9C8] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#6B2737]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6B2737]" />
            {teamHeading.eyebrow}
          </div>
          <h2 className="mt-6 text-balance font-['Newsreader_Variable'] text-3xl font-semibold tracking-tight text-[#241B16] sm:text-4xl">
            {teamHeading.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-[#6B5D4F]">{teamHeading.body}</p>
        </div>

        <div className="mx-auto mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <div key={member.slug} className="group">
              <EditorialImage image={member.photo} aspect="4/5" sizes="(min-width: 1024px) 25vw, 45vw" />
              <h3 className="mt-4 text-base font-bold text-[#241B16]">{member.name}</h3>
              <p className="text-sm font-semibold text-[#6B2737]">{member.role}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#6B5D4F]">{member.bio}</p>
              <a
                href={`/examples/barbers-salons/book?stylist=${member.slug}`}
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#8B6F47] transition-colors hover:text-[#6E5638]"
              >
                Book with {member.name.split(" ")[0]} <span aria-hidden="true">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
