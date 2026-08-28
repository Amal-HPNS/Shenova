"use client";

import type { Feature, FieldErrors, StartFormState } from "@/lib/start-form";
import {
  FEATURE_OPTIONS,
  WEBSITE_NEED_OPTIONS,
} from "@/lib/start-form";
import { TextField } from "./form-fields";
import { CheckboxCardGroup, RadioCardGroup } from "./choice-card";

interface StepWebsiteProps {
  state: StartFormState;
  errors: FieldErrors;
  update: <K extends keyof StartFormState>(key: K, value: StartFormState[K]) => void;
}

/**
 * Step 2 — Your Website. Package interest moved to Step 4 ("Plan &
 * Payment Preference") — this step is scoped to the website itself:
 * what they need, what pages/functionality, current site (if any).
 */
export function StepWebsite({ state, errors, update }: StepWebsiteProps) {
  const showUrlField = state.websiteNeed === "redesign";
  const showOtherFeature = state.features.includes("other");

  return (
    <div className="space-y-6">
      <RadioCardGroup
        legend="What do you need?"
        required
        options={WEBSITE_NEED_OPTIONS}
        value={state.websiteNeed}
        onChange={(v) => update("websiteNeed", v as StartFormState["websiteNeed"])}
        error={errors.websiteNeed}
      />

      {showUrlField && (
        <TextField
          label="Current website URL"
          required
          type="url"
          inputMode="url"
          value={state.currentWebsiteUrl}
          onChange={(v) => update("currentWebsiteUrl", v)}
          error={errors.currentWebsiteUrl}
          hint="We'll need this to review what's there before redesigning it."
          autoComplete="url"
          placeholder="yourbusiness.com"
        />
      )}

      <TextField
        label="Pages you think you'll need"
        optionalHint
        value={state.requestedPages}
        onChange={(v) => update("requestedPages", v)}
        hint="A rough list is fine — we'll help you finalize it."
        placeholder="e.g. Home, About, Services, Contact"
      />

      <CheckboxCardGroup
        legend="What does your website need?"
        hint="Select all that apply."
        options={FEATURE_OPTIONS}
        values={state.features}
        onChange={(v) => update("features", v as Feature[])}
      />

      {showOtherFeature && (
        <TextField
          label="Tell us more about “Other”"
          optionalHint
          value={state.otherFeatureDetail}
          onChange={(v) => update("otherFeatureDetail", v)}
          placeholder="What else does your site need?"
        />
      )}
    </div>
  );
}
