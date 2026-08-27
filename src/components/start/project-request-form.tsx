"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import {
  EMPTY_FORM_STATE,
  PACKAGE_OPTIONS,
  STEPS,
  STORAGE_KEY,
  hasErrors,
  isPayablePackage,
  labelFor,
  validateStep1,
  validateStep2,
  validateStep3,
  validateStep4,
  type FieldErrors,
  type PackageInterest,
  type StartFormState,
} from "@/lib/start-form";
import { Button } from "../ui/button";
import { StepIndicator } from "./step-indicator";
import { StepAboutYou } from "./step-about-you";
import { StepWebsite } from "./step-website";
import { StepDetails } from "./step-details";
import { StepReview } from "./step-review";
import { SuccessPanel } from "./success-panel";

// The last step the customer actually fills in and validates through
// — "Review" (step 4). Step 5, "Payment", is not a form screen; it's
// the transient state shown only while a payable package's checkout
// redirect is in flight (see currentStep === 5 below). A no-payment
// submission never visits step 5 at all — it goes straight from
// step 4's submit action to the success panel.
const FORM_STEPS = 4;
const LAST_INDICATOR_STEP = STEPS.length;

type SubmitStatus = "idle" | "submitting" | "success" | "error";

interface SubmitResult {
  referenceId: string;
}

/**
 * Submits the no-payment request to /api/project-request. The route
 * handler re-validates everything independently — this call is not a
 * trust boundary, just the transport. Throws on any non-success
 * response so the caller's try/catch handles all failure paths
 * uniformly (network failure, non-2xx, malformed JSON).
 */
async function submitProjectRequest(
  data: StartFormState,
  honeypot: string,
  loadedAt: number
): Promise<SubmitResult> {
  const response = await fetch("/api/project-request", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, honeypot, loadedAt }),
  });

  const result = (await response.json().catch(() => null)) as {
    ok?: boolean;
    referenceId?: string;
  } | null;

  if (!response.ok || !result?.ok) {
    throw new Error("Submission failed.");
  }

  return { referenceId: result.referenceId ?? "" };
}

/** Starts a Stripe Checkout session for a payable package and returns
 * the hosted checkout URL to redirect to. Same trust-boundary note as
 * above — the server independently re-validates and re-derives the
 * price; nothing here is treated as authoritative. */
async function startCheckout(
  data: StartFormState,
  honeypot: string,
  loadedAt: number
): Promise<{ url: string }> {
  const response = await fetch("/api/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, honeypot, loadedAt }),
  });

  const result = (await response.json().catch(() => null)) as {
    ok?: boolean;
    url?: string;
  } | null;

  if (!response.ok || !result?.ok || !result.url) {
    throw new Error("Checkout failed to start.");
  }

  return { url: result.url };
}

function isKnownPackage(value: string): value is PackageInterest {
  return PACKAGE_OPTIONS.some((o) => o.value === value);
}

/** Applies a query-param-selected package/Care interest to a fresh
 * empty form only — never overrides an in-progress draft (a customer
 * partway through the form has already made a real choice, which a
 * stale or re-clicked link shouldn't silently overwrite). */
function applyInitialSelections(
  state: StartFormState,
  initialPackage?: string,
  initialCare?: string
): StartFormState {
  let next = state;
  if (!next.packageInterest && initialPackage && isKnownPackage(initialPackage)) {
    next = { ...next, packageInterest: initialPackage };
  }
  if (!next.careInterest && initialCare) {
    next = { ...next, careInterest: "yes" };
  }
  return next;
}

/**
 * Reads any unfinished draft out of sessionStorage. Deliberately
 * called only from a useEffect after mount (see the component below),
 * never from a useState lazy initializer — a lazy initializer runs
 * during the client's hydration render too, and since the server
 * always renders the empty form (no sessionStorage on the server),
 * loading a real draft that early would make the client's first
 * render disagree with the server-rendered HTML and trigger a React
 * hydration error. Deferring to an effect means the first client
 * render always matches the server exactly, at the cost of one
 * imperceptible frame between "empty form" and "your draft is back."
 */
function loadDraft(
  initialPackage?: string,
  initialCare?: string
): { state: StartFormState; step: number } {
  if (typeof window === "undefined") {
    return { state: applyInitialSelections(EMPTY_FORM_STATE, initialPackage, initialCare), step: 1 };
  }
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { state: applyInitialSelections(EMPTY_FORM_STATE, initialPackage, initialCare), step: 1 };
    }
    const parsed = JSON.parse(raw) as {
      state?: Partial<StartFormState>;
      step?: number;
    };
    const step =
      parsed.step && parsed.step >= 1 && parsed.step <= FORM_STEPS
        ? parsed.step
        : 1;
    return {
      state: parsed.state
        ? { ...EMPTY_FORM_STATE, ...parsed.state }
        : applyInitialSelections(EMPTY_FORM_STATE, initialPackage, initialCare),
      step,
    };
  } catch {
    return { state: applyInitialSelections(EMPTY_FORM_STATE, initialPackage, initialCare), step: 1 };
  }
}

interface ProjectRequestFormProps {
  /** Pre-selects a package chosen on the pricing section before
   * arriving here (e.g. /start?package=business). Only applied to a
   * fresh form — see applyInitialSelections. */
  initialPackage?: string;
  /** Pre-selects "yes" for Website Care interest (e.g. /start?care=1),
   * from the Website Care section's CTA. */
  initialCare?: string;
}

export function ProjectRequestForm({ initialPackage, initialCare }: ProjectRequestFormProps) {
  // Identical on server and client for the very first render — no
  // sessionStorage read here. See loadDraft's comment and the
  // mount effect below for why.
  const [state, setState] = useState<StartFormState>(() =>
    applyInitialSelections(EMPTY_FORM_STATE, initialPackage, initialCare)
  );
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [referenceId, setReferenceId] = useState("");
  // Honeypot: a field no sighted or assistive-tech user can ever reach
  // (visually hidden AND aria-hidden AND unfocusable), so only a bot
  // that blindly fills every input in the DOM will ever populate it.
  const [honeypot, setHoneypot] = useState("");
  // Captured once per mount, not per render. Sent to the server purely
  // as a minor, non-authoritative signal (a caller controls this value
  // completely, so it's never treated as real security) — see
  // isSuspiciouslyFast in project-request-validation.ts.
  const [loadedAt] = useState(() => Date.now());
  // Guards the persist-effect below from writing the initial (empty)
  // render's state back over a real saved draft before the mount
  // effect has had a chance to load it — see both effects' comments.
  const draftLoadedRef = useRef(false);

  // Loads any real draft AFTER the first (hydration-safe, always-empty)
  // render commits — see loadDraft's comment for why this can't run
  // any earlier. Runs once per mount only. This is a deliberate,
  // narrow exception to "don't setState in an effect": there's no
  // external-system subscription to model here, just a one-time
  // read of sessionStorage that has to happen post-hydration —
  // exactly the case React's own docs carve out for synchronizing
  // from an external store on mount.
  useEffect(() => {
    const draft = loadDraft(initialPackage, initialCare);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional post-hydration draft restore, see comment above
    setState(draft.state);
    setCurrentStep(draft.step);
    draftLoadedRef.current = true;
    // Deliberately mount-only: initialPackage/initialCare come from
    // the URL at page load and aren't expected to change during the
    // component's lifetime.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist the draft on every change so an accidental refresh doesn't
  // destroy progress. sessionStorage.setItem is a side effect on an
  // external system, not a setState call, so this is exactly what
  // useEffect is for. Only steps 1–4 are ever persisted as "step" —
  // step 5 is a transient redirect state, never something to resume
  // into after a refresh. Skipped until the mount effect above has
  // run once, so the very first (always-empty) render never
  // overwrites a real draft still sitting in sessionStorage.
  useEffect(() => {
    if (!draftLoadedRef.current) return;
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ state, step: Math.min(currentStep, FORM_STEPS) })
      );
    } catch {
      // Best-effort only — private browsing, storage disabled, etc.
    }
  }, [state, currentStep]);

  function update<K extends keyof StartFormState>(key: K, value: StartFormState[K]) {
    setState((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function goToStep(step: number) {
    setErrors({});
    setCurrentStep(Math.min(Math.max(step, 1), FORM_STEPS));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goNext() {
    const stepErrors =
      currentStep === 1
        ? validateStep1(state)
        : currentStep === 2
          ? validateStep2(state)
          : validateStep3();

    if (hasErrors(stepErrors)) {
      setErrors(stepErrors);
      return;
    }

    setErrors({});
    setCurrentStep((s) => Math.min(s + 1, FORM_STEPS));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goBack() {
    setErrors({});
    setCurrentStep((s) => Math.max(s - 1, 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Belt-and-suspenders against accidental early submission: Enter
  // inside a text input on steps 1–3 is swallowed rather than left to
  // trigger native form submission. Step 4 (Review) is where the real
  // submit action lives, so Enter is allowed through there.
  function handleFormKeyDown(e: KeyboardEvent<HTMLFormElement>) {
    if (e.key !== "Enter" || currentStep === FORM_STEPS) return;
    const target = e.target as HTMLElement;
    if (target.tagName === "INPUT") e.preventDefault();
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (currentStep !== FORM_STEPS) return; // never submit before Review
    if (status === "submitting") return; // defense-in-depth against duplicate submits

    const reviewErrors = validateStep4(state);
    if (hasErrors(reviewErrors)) {
      setErrors(reviewErrors);
      return;
    }
    setErrors({});

    const payable = isPayablePackage(state.packageInterest);
    setStatus("submitting");

    if (payable) {
      // Advance the progress indicator to "Payment" while the redirect
      // is being prepared — purely visual, not persisted as a resumable
      // step (see the sessionStorage effect above).
      setCurrentStep(5);
      try {
        const { url } = await startCheckout(state, honeypot, loadedAt);
        // Full navigation, not client-side routing — Stripe Checkout is
        // a separate hosted page. The draft is deliberately NOT cleared
        // here: if the customer cancels and returns, their in-progress
        // data should still be there (see /start/canceled).
        window.location.href = url;
      } catch {
        setStatus("error");
        setCurrentStep(FORM_STEPS);
      }
      return;
    }

    try {
      const result = await submitProjectRequest(state, honeypot, loadedAt);
      // Only clear the draft once the server has actually confirmed
      // success — a failed request must leave both the on-screen
      // state and the sessionStorage draft untouched so nothing the
      // customer typed is ever lost.
      try {
        sessionStorage.removeItem(STORAGE_KEY);
      } catch {
        // Best-effort only.
      }
      setReferenceId(result.referenceId);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    const packageLabel = labelFor(PACKAGE_OPTIONS, state.packageInterest) ?? "your project";
    return (
      <div className="rounded-3xl border border-border bg-surface/60 p-6 sm:p-10">
        <SuccessPanel
          referenceId={referenceId || "—"}
          packageLabel={packageLabel}
          isScopedQuote={state.packageInterest === "custom"}
        />
      </div>
    );
  }

  const payable = isPayablePackage(state.packageInterest);
  const redirecting = currentStep === 5;

  return (
    <div>
      <div className="text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-ink-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Start your project
        </div>

        <h1 className="mt-5 text-balance text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl">
          Tell us about your website.
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-ink-muted">
          Answer a few quick questions about your business and what
          you&apos;re looking for. We&apos;ll review your project and get
          back to you with the next steps.
        </p>

        <p className="mt-3 text-sm text-ink-muted">
          {payable
            ? "Starter and Business packages are paid securely via Stripe after you review your details."
            : "No payment required to submit a request."}
        </p>
      </div>

      <div className="mt-10 rounded-3xl border border-border bg-surface/60 p-6 sm:mt-12 sm:p-10">
        <StepIndicator current={Math.min(currentStep, LAST_INDICATOR_STEP)} />

        {redirecting ? (
          <div className="mt-10 py-6 text-center">
            <div
              className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-border border-t-primary"
              aria-hidden="true"
            />
            <p className="mt-4 text-sm font-medium text-ink">
              Redirecting you to secure checkout…
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              You&apos;ll be taken to Stripe to complete payment.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            onKeyDown={handleFormKeyDown}
            noValidate
            className="mt-10"
          >
            {/* Honeypot — invisible and unreachable by any real user
             * (sighted or assistive-tech), including keyboard tab order.
             * Only a bot that blindly fills every field will ever set
             * this, which the server treats as a silent no-op success. */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "-9999px",
                width: "1px",
                height: "1px",
                overflow: "hidden",
              }}
            >
              <label htmlFor="website">Leave this field blank</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            {currentStep === 1 && (
              <StepAboutYou state={state} errors={errors} update={update} />
            )}
            {currentStep === 2 && (
              <StepWebsite state={state} errors={errors} update={update} />
            )}
            {currentStep === 3 && <StepDetails state={state} update={update} />}
            {currentStep === 4 && (
              <StepReview state={state} errors={errors} update={update} goToStep={goToStep} />
            )}

            <div className="mt-10 flex items-center justify-between gap-4 border-t border-border pt-6">
              {currentStep > 1 ? (
                <Button type="button" variant="ghost" onClick={goBack}>
                  Back
                </Button>
              ) : (
                <span aria-hidden="true" />
              )}

              {currentStep < FORM_STEPS ? (
                // `key` is deliberate: without it, React can patch this same
                // Button in place when the branch flips (type="button" →
                // type="submit") rather than swapping it out, and doing
                // that mid-click can make the browser treat the very click
                // that advances to the last step as a native form
                // submission. Distinct keys force a clean unmount/remount.
                <Button key="continue" type="button" variant="primary" onClick={goNext}>
                  Continue →
                </Button>
              ) : (
                <Button
                  key="submit"
                  type="submit"
                  variant="primary"
                  disabled={status === "submitting"}
                >
                  {status === "submitting"
                    ? "Please wait…"
                    : payable
                      ? "Continue to Payment →"
                      : "Submit Project Request"}
                </Button>
              )}
            </div>

            {currentStep === FORM_STEPS && (
              <p className="mt-4 text-center text-xs text-ink-muted">
                {payable
                  ? "You'll pay securely on Stripe's hosted checkout — SHENOVA never sees your card details."
                  : "No payment is required. We'll review your request before anything is charged."}
              </p>
            )}

            {status === "error" && (
              <p
                className="mt-4 text-center text-xs font-medium text-red-400"
                role="alert"
              >
                {payable
                  ? "Something went wrong starting checkout. Please try again."
                  : "Something went wrong submitting your request. Please try again."}
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
