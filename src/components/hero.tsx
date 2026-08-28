import { Button } from "./ui/button";

const trustItems = [
  "Ready in as little as 24h",
  "Mobile-optimized",
  "Modern custom design",
  "Starting at $199",
];

// No mockup/preview visual here on purpose — see the report on why the
// old abstract "yourbusiness.com" browser-frame graphic was removed.
// It communicated nothing real. The section directly below this one
// (DemoShowcase) is the actual proof: real screenshots of real,
// working SHENOVA sites, so the hero doesn't need to fake one.
export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      {/* Ambient glow — blue primary, orange kept minimal per brand hierarchy */}
      <div
        className="pointer-events-none absolute left-1/2 top-[-12%] -z-10 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-primary/25 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[-8%] top-[38%] -z-10 h-[300px] w-[300px] rounded-full bg-accent/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Launch pricing — available now
          </div>

          <h1 className="mt-6 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-6xl">
            Your website.
            <br />
            <span className="bg-gradient-to-r from-primary via-primary to-blue-300 bg-clip-text text-transparent">
              Ready to go.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-ink-muted sm:text-lg">
            Professional websites starting at $199, ready in as little as 24
            hours. Tell us about your business — we&apos;ll review your
            project and follow up personally. No payment required to start.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/start" variant="primary" className="w-full sm:w-auto">
              Start Your Project
            </Button>
            <Button href="#pricing" variant="secondary" className="w-full sm:w-auto">
              See Pricing
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {trustItems.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm text-ink-muted"
              >
                <CheckIcon />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0 text-primary"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
