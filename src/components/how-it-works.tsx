"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";

const steps = [
  {
    number: "01",
    title: "Tell Us What You Need",
    description:
      "Select a package or start a project, then share your branding, content, images, and the functionality you need.",
  },
  {
    number: "02",
    title: "We Build It",
    description:
      "We design and build your site around your business and goals. For eligible projects, it's ready in as little as 24 hours once we have what we need.",
  },
  {
    number: "03",
    title: "Review & Launch",
    description:
      "Review the result, use your included revisions, and approve — then we launch. Add optional Website Care afterward for ongoing normal updates.",
  },
];

/**
 * Horizontal numbered timeline on desktop, a left-aligned vertical
 * timeline on mobile — two distinct layouts (not one reflowed grid)
 * because the "line connects the steps" idea needs different geometry
 * in each direction. Both share one scroll-triggered reveal, but that
 * reveal is scoped to the connecting line and its step dots only — the
 * actual content (numbers, titles, descriptions) is always rendered at
 * full opacity with no transition of its own. The line "draws" through
 * the steps in order to sell progression; it's decoration layered on
 * top of content that was never dependent on it to be visible.
 *
 * Progressive enhancement, deliberately: `inView` defaults to `true`, so
 * everything renders fully visible on first paint no matter what — no
 * JS, no window/matchMedia access, and no IntersectionObserver involved
 * in the default state. Only after mount, and only if we can confirm
 * the section is genuinely below the fold (and motion isn't reduced),
 * do we briefly flip the line/dots to hidden so there's something to
 * animate in on scroll. If that check can't run, times out, an
 * automated tool captures the page before/without a real scroll, or a
 * screenshot lands mid-transition, the worst case is a static or
 * half-drawn line — the step content itself is unaffected either way.
 */
export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return; // stay visible, skip the animation entirely

    const alreadyVisible = node.getBoundingClientRect().top < window.innerHeight;
    if (alreadyVisible) return; // nothing to reveal — just show the final state

    setInView(false); // safe to animate now; scrolling it into view will reveal it

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="relative border-t border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            How it works
          </div>

          <h2 className="mt-6 text-balance text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl">
            Three steps. Then you&apos;re live.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-ink-muted">
            No complicated agency process. No weeks of back-and-forth.
          </p>
        </div>

        {/* Desktop / tablet — horizontal timeline */}
        <div className="mt-20 hidden md:block">
          <div className="relative grid grid-cols-3 items-center px-6">
            <div
              className="pointer-events-none absolute inset-x-6 top-1/2 h-px -translate-y-1/2 bg-border"
              aria-hidden="true"
            />
            <div
              className={`pointer-events-none absolute inset-x-6 top-1/2 h-px origin-left -translate-y-1/2 bg-primary transition-transform duration-[1400ms] ease-out motion-reduce:transition-none ${
                inView ? "scale-x-100" : "scale-x-0"
              }`}
              aria-hidden="true"
            />
            {steps.map((step, i) => (
              <div key={step.number} className="relative flex justify-center">
                <span
                  className={`z-10 flex h-4 w-4 items-center justify-center rounded-full border-2 border-primary bg-background transition-all duration-500 ease-out motion-reduce:transition-none ${
                    inView
                      ? "scale-100 opacity-100"
                      : "scale-50 opacity-0"
                  }`}
                  style={{ transitionDelay: inView ? `${i * 250}ms` : "0ms" }}
                  aria-hidden="true"
                />
                {i < steps.length - 1 && (
                  <span
                    className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 pl-2 text-primary"
                    aria-hidden="true"
                  >
                    →
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-3 gap-x-10 text-center">
            {steps.map((step) => (
              <div key={step.number}>
                <p className="text-5xl font-extrabold tracking-tight text-primary/20 sm:text-6xl">
                  {step.number}
                </p>
                <h3 className="mt-3 text-lg font-bold text-ink sm:text-xl">
                  {step.title}
                </h3>
                <p className="mx-auto mt-3 max-w-xs text-pretty text-sm leading-relaxed text-ink-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile — vertical timeline */}
        <div className="relative mt-16 md:hidden">
          <div
            className="absolute left-4 top-2 bottom-2 w-px bg-border"
            aria-hidden="true"
          />
          <div
            className={`absolute left-4 top-2 w-px origin-top bg-primary transition-transform duration-[1400ms] ease-out motion-reduce:transition-none ${
              inView ? "scale-y-100" : "scale-y-0"
            }`}
            style={{ bottom: "0.5rem" }}
            aria-hidden="true"
          />

          <ol className="space-y-10">
            {steps.map((step) => (
              <li key={step.number} className="relative flex gap-5">
                <span
                  className="relative z-10 mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-background"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-3xl font-extrabold tracking-tight text-primary/20">
                    {step.number}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-sm text-pretty text-sm leading-relaxed text-ink-muted">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 flex justify-center sm:mt-20">
          <Button href="/start" variant="primary">
            Get My Website
          </Button>
        </div>
      </div>
    </section>
  );
}
