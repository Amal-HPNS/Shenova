import { STEPS } from "@/lib/start-form";

/**
 * Compact horizontal progress — three numbered nodes connected by a
 * line, the same "line connects steps" motif as the homepage's How It
 * Works section, scaled down. A completed node fills solid blue with a
 * checkmark, the current node is outlined and bold, and upcoming nodes
 * stay muted. Labels stay visible at every breakpoint (no icon-only
 * collapse) so progress is never ambiguous.
 */
export function StepIndicator({ current }: { current: number }) {
  return (
    <ol className="flex items-start" aria-label="Form progress">
      {STEPS.map((step, i) => {
        const isComplete = step.number < current;
        const isCurrent = step.number === current;

        return (
          <li
            key={step.number}
            className={`flex items-center ${i < STEPS.length - 1 ? "flex-1" : ""}`}
          >
            <div className="flex flex-col items-center gap-2 text-center">
              <span
                aria-current={isCurrent ? "step" : undefined}
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold transition-colors ${
                  isComplete
                    ? "border-primary bg-primary text-white"
                    : isCurrent
                      ? "border-primary text-primary"
                      : "border-border text-ink-muted"
                }`}
              >
                {isComplete ? (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  String(step.number).padStart(2, "0")
                )}
              </span>
              <span
                className={`hidden text-xs font-medium sm:block ${
                  isCurrent ? "text-ink" : "text-ink-muted"
                }`}
              >
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <span
                aria-hidden="true"
                className={`mx-2 mt-4 h-px flex-1 sm:mt-4 ${
                  isComplete ? "bg-primary" : "bg-border"
                }`}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
