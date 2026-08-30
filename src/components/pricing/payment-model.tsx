import { ONE_TIME_POINTS, MONTHLY_POINTS } from "./data";
import { CheckIcon } from "./icons";

function PaymentColumn({
  title,
  tag,
  points,
}: {
  title: string;
  tag: string;
  points: string[];
}) {
  return (
    <div className="flex-1 rounded-2xl border border-border bg-surface p-6 sm:p-7">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-background px-3 py-1 text-xs font-semibold uppercase tracking-wide text-ink-muted">
        {tag}
      </span>
      <h4 className="mt-3 text-lg font-bold text-ink">{title}</h4>
      <ul className="mt-4 space-y-2.5">
        {points.map((point) => (
          <li key={point} className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <CheckIcon className="h-2.5 w-2.5" />
            </span>
            <span className="text-sm leading-snug text-ink-muted">{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PaymentModel() {
  return (
    <div className="mx-auto mt-16 max-w-4xl sm:mt-20">
      <div className="text-center">
        <h3 className="text-balance text-2xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-3xl">
          Choose how you want to pay.
        </h3>
        <p className="mx-auto mt-3 max-w-lg text-pretty text-sm leading-relaxed text-ink-muted">
          Every package works either way. Pick one — not both.
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-5 sm:flex-row">
        <PaymentColumn title="One-Time Purchase" tag="Pay once" points={ONE_TIME_POINTS} />
        <PaymentColumn title="Monthly Website Plan" tag="Subscription" points={MONTHLY_POINTS} />
      </div>
    </div>
  );
}
