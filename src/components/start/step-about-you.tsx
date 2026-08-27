"use client";

import type { FieldErrors, StartFormState } from "@/lib/start-form";
import { CONTACT_METHOD_OPTIONS } from "@/lib/start-form";
import { TextField } from "./form-fields";
import { RadioCardGroup } from "./choice-card";

interface StepAboutYouProps {
  state: StartFormState;
  errors: FieldErrors;
  update: <K extends keyof StartFormState>(key: K, value: StartFormState[K]) => void;
}

export function StepAboutYou({ state, errors, update }: StepAboutYouProps) {
  return (
    <div className="space-y-6">
      <TextField
        label="Full Name"
        required
        value={state.fullName}
        onChange={(v) => update("fullName", v)}
        error={errors.fullName}
        autoComplete="name"
        placeholder="Jordan Ramirez"
      />

      <TextField
        label="Email"
        required
        type="email"
        inputMode="email"
        value={state.email}
        onChange={(v) => update("email", v)}
        error={errors.email}
        autoComplete="email"
        placeholder="you@business.com"
      />

      <TextField
        label="Phone Number"
        optionalHint
        type="tel"
        inputMode="tel"
        value={state.phone}
        onChange={(v) => update("phone", v)}
        error={errors.phone}
        autoComplete="tel"
        placeholder="(555) 123-4567"
      />

      <RadioCardGroup
        legend="Preferred Contact Method"
        required
        options={CONTACT_METHOD_OPTIONS}
        value={state.preferredContact}
        onChange={(v) =>
          update("preferredContact", v as StartFormState["preferredContact"])
        }
        error={errors.preferredContact}
        columns={2}
      />

      <TextField
        label="Business Name"
        required
        value={state.businessName}
        onChange={(v) => update("businessName", v)}
        error={errors.businessName}
        autoComplete="organization"
        placeholder="Ember Kitchen"
      />

      <TextField
        label="Type of Business"
        required
        value={state.businessType}
        onChange={(v) => update("businessType", v)}
        error={errors.businessType}
        placeholder="Restaurant, dealership, contractor, barber, online store..."
      />

      <TextField
        label="Service Area"
        optionalHint
        value={state.serviceArea}
        onChange={(v) => update("serviceArea", v)}
        placeholder="City, region, or 'nationwide / online only'"
      />
    </div>
  );
}
