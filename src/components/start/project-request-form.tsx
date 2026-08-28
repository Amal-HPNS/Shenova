"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  EMPTY_FORM_STATE,
  HAS_EXISTING_WEBSITE_OPTIONS,
  PACKAGE_OPTIONS,
  PAYMENT_PREFERENCE_OPTIONS,
  STORAGE_KEY,
  hasErrors,
  labelFor,
  validateInquiryForm,
  type FieldErrors,
  type HasExistingWebsite,
  type PackageInterest,
  type PaymentPreference,
  type StartFormState,
} from "@/lib/start-form";
import { Button } from "../ui/button";
import { TextField, TextAreaField } from "./form-fields";
import { RadioCardGroup } from "./choice-card";
import { SuccessPanel } from "./success-panel";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

interface SubmitResult {
  referenceId: string;
}

/**
 * Submits the inquiry to /api/inquiries. The route handler
 * re-validates everything independently — this call is not a trust
 * boundary, just the transport. Throws on any non-success response so
 * the caller's try/catch handles all failure paths uniformly.
 */
async function submitInquiry(
  data: StartFormState,
  honeypot: string,
  loadedAt: number,
  submissionToken: string
): Promise<SubmitResult> {
  const response = await fetch("/api/inquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fullName: data.fullName,
      businessName: data.businessName,
      phone: data.phone,
      email: data.email,
      businessType: data.businessType,
      hasExistingWebsite: data.hasExistingWebsite,
      existingWebsiteUrl: data.existingWebsiteUrl,
      packageInterest: data.packageInterest,
      paymentPreference: data.paymentPreference,
      message: data.message,
      honeypot,
      loadedAt,
      submissionToken,
    }),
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

function isKnownPackage(value: string): value is PackageInterest {
  return PACKAGE_OPTIONS.some((o) => o.value === value);
}

function isKnownPaymentPreference(value: string): value is PaymentPreference {
  return PAYMENT_PREFERENCE_OPTIONS.some((o) => o.value === value);
}

/** Applies query-param-selected package/payment preference to a fresh
 * empty form only — never overrides an in-progress draft. Still fully
 * changeable afterward. */
function applyInitialSelections(
  state: StartFormState,
  initialPackage?: string,
  initialPaymentPreference?: string
): StartFormState {
  let next = state;
  if (!next.packageInterest && initialPackage && isKnownPackage(initialPackage)) {
    next = { ...next, packageInterest: initialPackage };
  }
  if (
    !next.paymentPreference &&
    initialPaymentPreference &&
    isKnownPaymentPreference(initialPaymentPreference)
  ) {
    next = { ...next, paymentPreference: initialPaymentPreference };
  }
  return next;
}

/**
 * Reads any unfinished draft out of sessionStorage. Called only from a
 * useEffect after mount — a lazy useState initializer would run during
 * the client's hydration render too, and since the server always
 * renders the empty form, loading a real draft that early would make
 * the client's first render disagree with the server-rendered HTML.
 */
function loadDraft(
  initialPackage?: string,
  initialPaymentPreference?: string
): StartFormState {
  if (typeof window === "undefined") {
    return applyInitialSelections(EMPTY_FORM_STATE, initialPackage, initialPaymentPreference);
  }
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return applyInitialSelections(EMPTY_FORM_STATE, initialPackage, initialPaymentPreference);
    }
    const parsed = JSON.parse(raw) as Partial<StartFormState> | null;
    return parsed
      ? { ...EMPTY_FORM_STATE, ...parsed }
      : applyInitialSelections(EMPTY_FORM_STATE, initialPackage, initialPaymentPreference);
  } catch {
    return applyInitialSelections(EMPTY_FORM_STATE, initialPackage, initialPaymentPreference);
  }
}

/** Generates a per-mount idempotency token (see submission_token on
 * the inquiries table) using the Web Crypto API; falls back to a
 * timestamp+random string on the vanishingly rare browser without
 * crypto.randomUUID rather than throwing. */
function generateSubmissionToken(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

interface ProjectRequestFormProps {
  /** Pre-selects a package chosen on the pricing section before
   * arriving here (e.g. /start?package=business). Only applied to a
   * fresh form. Still fully changeable on this page. */
  initialPackage?: string;
  /** Pre-selects a payment preference chosen alongside the package
   * (e.g. /start?package=max&paymentPreference=monthly). */
  initialPaymentPreference?: string;
}

/**
 * ONE short screen — see start-form.ts's header comment for why this
 * replaced the previous 5-step flow. No "Step X of Y" indicator, no
 * multi-screen navigation: the goal is a fast, low-friction lead
 * capture, with all the detailed project discovery happening in
 * SHENOVA's personal follow-up instead of upfront.
 */
export function ProjectRequestForm({
  initialPackage,
  initialPaymentPreference,
}: ProjectRequestFormProps) {
  // Identical on server and client for the very first render — no
  // sessionStorage read here.
  const [state, setState] = useState<StartFormState>(() =>
    applyInitialSelections(EMPTY_FORM_STATE, initialPackage, initialPaymentPreference)
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [referenceId, setReferenceId] = useState("");
  // Honeypot: a field no sighted or assistive-tech user can ever reach.
  const [honeypot, setHoneypot] = useState("");
  const [loadedAt] = useState(() => Date.now());
  const [submissionToken] = useState(() => generateSubmissionToken());
  const draftLoadedRef = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const draft = loadDraft(initialPackage, initialPaymentPreference);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional post-hydration draft restore, see loadDraft's comment
    setState(draft);
    draftLoadedRef.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist the draft on every change so an accidental refresh doesn't
  // destroy progress.
  useEffect(() => {
    if (!draftLoadedRef.current) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Best-effort only — private browsing, storage disabled, etc.
    }
  }, [state]);

  function update<K extends keyof StartFormState>(key: K, value: StartFormState[K]) {
    setState((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return; // defense-in-depth against duplicate submits

    const formErrors = validateInquiryForm(state);
    if (hasErrors(formErrors)) {
      setErrors(formErrors);
      // Move focus/scroll to the first invalid field rather than just
      // the top of the page — with only one screen now, "top" and
      // "first error" usually coincide, but this stays correct even
      // when they don't.
      const firstErrorKey = Object.keys(formErrors)[0];
      const firstErrorEl = formRef.current?.querySelector<HTMLElement>(
        `[name="${firstErrorKey}"], #${firstErrorKey}`
      );
      (firstErrorEl ?? formRef.current)?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      return;
    }
    setErrors({});
    setStatus("submitting");

    try {
      const result = await submitInquiry(state, honeypot, loadedAt, submissionToken);
      // Only clear the draft once the server has actually confirmed
      // success — a failed request must leave both the on-screen
      // state and the sessionStorage draft untouched.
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
          businessName={state.businessName}
          packageLabel={packageLabel}
        />
      </div>
    );
  }

  return (
    <div>
      <div className="text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-ink-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Start your project
        </div>

        <h1 className="mt-5 text-balance text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl">
          Tell us about your business.
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-ink-muted">
          A quick project inquiry — SHENOVA reviews it personally and
          follows up to talk through the details.
        </p>

        <p className="mt-3 text-sm font-medium text-primary">
          No payment is required to submit this inquiry.
        </p>
      </div>

      <div className="mt-10 rounded-3xl border border-border bg-surface/60 p-6 sm:mt-12 sm:p-10">
        <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-6">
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

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <TextField
              label="Your name"
              required
              autoComplete="name"
              value={state.fullName}
              onChange={(v) => update("fullName", v)}
              error={errors.fullName}
            />
            <TextField
              label="Business name"
              required
              autoComplete="organization"
              value={state.businessName}
              onChange={(v) => update("businessName", v)}
              error={errors.businessName}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <TextField
              label="Phone"
              required
              type="tel"
              autoComplete="tel"
              value={state.phone}
              onChange={(v) => update("phone", v)}
              error={errors.phone}
            />
            <TextField
              label="Email"
              required
              type="email"
              autoComplete="email"
              value={state.email}
              onChange={(v) => update("email", v)}
              error={errors.email}
            />
          </div>

          <TextField
            label="What kind of business is it?"
            required
            placeholder="e.g. Restaurant, contractor, salon, real estate…"
            value={state.businessType}
            onChange={(v) => update("businessType", v)}
            error={errors.businessType}
          />

          <RadioCardGroup
            legend="Do you already have a website?"
            required
            columns={2}
            options={HAS_EXISTING_WEBSITE_OPTIONS}
            value={state.hasExistingWebsite}
            onChange={(v) => update("hasExistingWebsite", v as HasExistingWebsite)}
            error={errors.hasExistingWebsite}
          />

          {state.hasExistingWebsite === "yes" && (
            <TextField
              label="Current website URL"
              required
              placeholder="yourbusiness.com"
              value={state.existingWebsiteUrl}
              onChange={(v) => update("existingWebsiteUrl", v)}
              error={errors.existingWebsiteUrl}
            />
          )}

          <RadioCardGroup
            legend="Which package are you interested in?"
            required
            options={PACKAGE_OPTIONS}
            value={state.packageInterest}
            onChange={(v) => update("packageInterest", v as PackageInterest)}
            error={errors.packageInterest}
          />

          <RadioCardGroup
            legend="How would you prefer to pay?"
            required
            options={PAYMENT_PREFERENCE_OPTIONS}
            value={state.paymentPreference}
            onChange={(v) => update("paymentPreference", v as PaymentPreference)}
            error={errors.paymentPreference}
          />

          <TextAreaField
            label="Anything you'd like us to know?"
            optionalHint
            rows={3}
            placeholder="Optional — goals, timeline, examples you like, anything else."
            value={state.message}
            onChange={(v) => update("message", v)}
          />

          <div className="border-t border-border pt-6">
            <p className="text-center text-sm text-ink-muted">
              No payment is required. We&apos;ll review your project and
              contact you before anything is charged.
            </p>
            <p className="mt-2 text-center text-xs text-ink-muted">
              By submitting this inquiry, you acknowledge our{" "}
              <Link
                href="/privacy"
                className="underline decoration-ink-muted/40 underline-offset-2 transition-colors hover:text-ink"
              >
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link
                href="/terms"
                className="underline decoration-ink-muted/40 underline-offset-2 transition-colors hover:text-ink"
              >
                Terms of Service
              </Link>
              .
            </p>
            <div className="mt-5 flex justify-center">
              <Button
                type="submit"
                variant="primary"
                disabled={status === "submitting"}
                className="w-full sm:w-auto sm:px-10"
              >
                {status === "submitting" ? "Please wait…" : "Submit Project Inquiry"}
              </Button>
            </div>

            {status === "error" && (
              <p
                className="mt-4 text-center text-xs font-medium text-red-400"
                role="alert"
              >
                Something went wrong submitting your project. Your answers are
                still here — please try again.
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
