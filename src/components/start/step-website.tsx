"use client";

import type { Feature, FieldErrors, StartFormState } from "@/lib/start-form";
import {
  FEATURE_OPTIONS,
  PACKAGE_OPTIONS,
  WEBSITE_NEED_OPTIONS,
} from "@/lib/start-form";
import { TextField } from "./form-fields";
import { CheckboxCardGroup, RadioCardGroup } from "./choice-card";

interface StepWebsiteProps {
  state: StartFormState;
  errors: FieldErrors;
  update: <K extends keyof StartFormState>(key: K, value: StartFormState[K]) => void;
}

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

      <RadioCardGroup
        legend="Which package are you interested in?"
        required
        options={PACKAGE_OPTIONS}
        value={state.packageInterest}
        onChange={(v) =>
          update("packageInterest", v as StartFormState["packageInterest"])
        }
        error={errors.packageInterest}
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
