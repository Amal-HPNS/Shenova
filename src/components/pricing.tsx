import { Button } from "./ui/button";

const tiers = [
  {
    name: "Starter",
    value: "starter",
    price: "$150",
    priceNote: "one-time",
    bestFor:
      "Small businesses, simple service sites, landing pages, and personal brands.",
    features: [
      "Up to 3 pages",
      "Mobile optimized",
      "Contact form",
      "Basic custom design",
      "Basic SEO setup",
      "1 revision",
      "Delivery in as little as 24 hours for eligible projects",
    ],
    cta: "Get Starter",
    emphasis: "neutral" as const,
  },
  {
    name: "Business",
    value: "business",
    price: "$299",
    priceNote: "one-time",
    bestFor:
      "Established businesses that need more pages, more customization, and lead-generation functionality.",
    features: [
      "Up to 7 pages",
      "Mobile optimized",
      "Contact form",
      "Full custom design",
      "SEO setup",
      "Booking/forms",
      "2 revisions",
      "Delivery in as little as 24 hours for eligible projects",
    ],
    cta: "Get Business",
    emphasis: "popular" as const,
  },
  {
    name: "Custom",
    value: "custom",
    price: "$499",
    priceNote: "one-time — scoped to your project",
    startingAt: true,
    bestFor:
      "E-commerce, advanced integrations, larger sites, or projects outside the standard packages.",
    features: [
      "Custom page count",
      "Mobile optimized",
      "Contact forms",
      "Full custom design",
      "SEO setup",
      "Booking/forms",
      "Payments/e-commerce",
      "Advanced integrations",
      "3 revisions",
      "Delivery timeline based on project complexity",
    ],
    cta: "Start Custom Project",
    emphasis: "premium" as const,
  },
];

const cardStyles = {
  neutral: "border border-border bg-surface",
  popular: "border-2 border-primary bg-surface lg:-translate-y-2",
  premium: "border border-border bg-background",
};

export function Pricing() {
  return (
    <section
      id="pricing"
      className="relative border-t border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Launch pricing
          </div>

          <h2 className="mt-6 text-balance text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl">
            Simple, transparent pricing.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-ink-muted">
            Professional websites without traditional agency pricing.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-6 sm:mt-20 lg:grid-cols-3 lg:items-start lg:gap-6">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative flex h-full flex-col rounded-2xl p-8 ${cardStyles[tier.emphasis]}`}
            >
              {tier.emphasis === "popular" && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3.5 py-1 text-xs font-semibold text-white shadow-[0_8px_20px_-6px_rgba(49,87,246,0.6)]">
                  Most Popular
                </span>
              )}

              <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                {tier.name}
              </p>

              <div className="mt-4">
                {tier.startingAt ? (
                  <p className="flex items-baseline gap-2">
                    <span className="text-base font-medium text-ink-muted">
                      Starting at
                    </span>
                    <span className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
                      {tier.price}
                    </span>
                  </p>
                ) : (
                  <p className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
                    {tier.price}
                  </p>
                )}
                <p className="mt-1 text-sm text-ink-muted">{tier.priceNote}</p>
              </div>

              <p className="mt-5 text-pretty text-sm leading-relaxed text-ink-muted">
                {tier.bestFor}
              </p>

              <ul className="mt-6 flex-1 space-y-3">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-ink"
                  >
                    <CheckIcon />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                href={`/start?package=${tier.value}`}
                variant={tier.emphasis === "popular" ? "primary" : "secondary"}
                className="mt-8 w-full"
              >
                {tier.cta}
              </Button>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-12 max-w-lg text-center text-sm text-ink-muted sm:mt-14">
          Need ongoing changes after launch?{" "}
          <span className="font-medium text-ink">Website Care</span> is
          available separately.
        </p>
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
      className="mt-0.5 shrink-0 text-primary"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
