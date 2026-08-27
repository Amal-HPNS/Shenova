import type { RealEstateDemoContent } from "@/content/demos/real-estate-demo-types";
import { EditorialImage } from "@/components/demos/shared/editorial-image";

interface TeamSectionProps {
  team: RealEstateDemoContent["team"];
}

/** Built to read correctly whether `team.members` holds one agent
 * (solo) or several (small brokerage/team) — the grid just wraps, so a
 * future client deleting two entries or adding three more never breaks
 * the layout. No years-in-business, sales volume, award, or review data
 * anywhere here — see AgentProfile's honesty note. */
export function TeamSection({ team }: TeamSectionProps) {
  return (
    <section id="team" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E0D8] bg-[#F6F5F2] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#1F5A4E]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1F5A4E]" />
            {team.eyebrow}
          </div>
          <h2 className="mt-6 text-balance text-3xl font-bold tracking-tight text-[#1E2321] sm:text-4xl">
            {team.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-[#5C655F]">{team.body}</p>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.members.map((member) => (
            <div key={member.name} className="text-center">
              <div className="mx-auto w-40">
                <EditorialImage image={member.photo} aspect="1/1" className="rounded-full" sizes="160px" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#1E2321]">{member.name}</h3>
              <p className="text-sm font-semibold text-[#1F5A4E]">{member.role}</p>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-[#5C655F]">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
