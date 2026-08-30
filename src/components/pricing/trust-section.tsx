import { TRUST_POINTS } from "./data";
import {
  LogoSparkleIcon,
  RevisionsIcon,
  OwnershipIcon,
  HostingIcon,
  SupportIcon,
  NoFeesIcon,
} from "./icons";

const ICONS = [LogoSparkleIcon, RevisionsIcon, OwnershipIcon, HostingIcon, SupportIcon, NoFeesIcon];

export function TrustSection() {
  return (
    <div className="mx-auto mt-16 max-w-5xl sm:mt-20">
      <div className="text-center">
        <h3 className="text-balance text-2xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-3xl">
          No surprises. Know what you&apos;re paying for.
        </h3>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {TRUST_POINTS.map((point, i) => {
          const Icon = ICONS[i];
          return (
            <div
              key={point.title}
              className="rounded-2xl border border-border bg-surface p-5 sm:p-6"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon className="h-4 w-4" />
              </span>
              <p className="mt-3.5 text-sm font-bold text-ink">{point.title}</p>
              <p className="mt-1.5 text-pretty text-sm leading-relaxed text-ink-muted">
                {point.body}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
