"use client";

import type { Asset, StartFormState } from "@/lib/start-form";
import {
  ASSET_OPTIONS,
  BRANDING_STATUS_OPTIONS,
  CARE_INTEREST_OPTIONS,
  LAUNCH_TIMEFRAME_OPTIONS,
} from "@/lib/start-form";
import { TextAreaField } from "./form-fields";
import { CheckboxCardGroup, RadioCardGroup } from "./choice-card";

interface StepDetailsProps {
  state: StartFormState;
  update: <K extends keyof StartFormState>(key: K, value: StartFormState[K]) => void;
}

/**
 * Step 3 — Project Details. The "Assets you have" checkboxes below
 * are also how has_logo / has_photos / has_content get derived
 * server-side (see deriveAssetTriStates in inquiry-validation.ts) —
 * deliberately not three separate yes/no questions, to keep this step
 * quick rather than turning "do you have a logo?" into its own
 * decision point.
 */
export function StepDetails({ state, update }: StepDetailsProps) {
  return (
    <div className="space-y-6">
      <TextAreaField
        label="Tell us what you're looking for"
        optionalHint
        value={state.projectDescription}
        onChange={(v) => update("projectDescription", v)}
        placeholder="Briefly describe what you'd like your website to do or what you have in mind."
      />

      <TextAreaField
        label="What are your goals for the website?"
        optionalHint
        value={state.websiteGoals}
        onChange={(v) => update("websiteGoals", v)}
        placeholder="e.g. more bookings, look more established, sell online, explain your services clearly..."
        rows={3}
      />

      <CheckboxCardGroup
        legend="Do you already have any of these?"
        hint="This just helps us prepare — no files needed yet."
        options={ASSET_OPTIONS}
        values={state.assets}
        onChange={(v) => update("assets", v as Asset[])}
      />

      <RadioCardGroup
        legend="Where are you starting from with branding?"
        options={BRANDING_STATUS_OPTIONS}
        value={state.brandingStatus}
        onChange={(v) => update("brandingStatus", v as StartFormState["brandingStatus"])}
        optionalHint
      />

      <TextAreaField
        label="Style, colors, or inspiration"
        optionalHint
        value={state.designNotes}
        onChange={(v) => update("designNotes", v)}
        placeholder="Sites you like, colors to use or avoid, a general feel you're going for — anything helps."
      />

      <RadioCardGroup
        legend="When would you like to launch?"
        options={LAUNCH_TIMEFRAME_OPTIONS}
        value={state.launchTimeframe}
        onChange={(v) => update("launchTimeframe", v as StartFormState["launchTimeframe"])}
        optionalHint
        columns={2}
      />

      <div>
        <p className="mb-1 text-sm font-medium text-ink">
          Interested in Website Care?
        </p>
        <p className="mb-3 text-xs leading-relaxed text-ink-muted">
          Optional $30/month after launch for unlimited normal updates to
          your existing website.
        </p>
        <RadioCardGroup
          legend="Interested in Website Care?"
          hideLegend
          options={CARE_INTEREST_OPTIONS}
          value={state.careInterest}
          onChange={(v) =>
            update("careInterest", v as StartFormState["careInterest"])
          }
          columns={2}
        />
      </div>

      <TextAreaField
        label="Anything else you want SHENOVA to know?"
        optionalHint
        value={state.additionalNotes}
        onChange={(v) => update("additionalNotes", v)}
        placeholder="Anything not covered above — we're listening."
        rows={3}
      />
    </div>
  );
}
