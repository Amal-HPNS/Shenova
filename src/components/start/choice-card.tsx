"use client";

import { useId } from "react";

/**
 * Shared selectable-card visual for both single-select (radio) and
 * multi-select (checkbox) groups. The real input is visually hidden but
 * stays in the tab order and receives real focus, so keyboard users get
 * a visible ring via `focus-within` on the label — `peer` variants can't
 * reach an ancestor, but `focus-within` can, which is exactly what's
 * needed here. Selection state is communicated by both border/fill
 * (color) and a check/dot glyph, so it never relies on color alone.
 */
function ChoiceCard({
  id,
  type,
  name,
  value,
  label,
  description,
  checked,
  onChange,
}: {
  id: string;
  type: "radio" | "checkbox";
  name: string;
  value: string;
  label: string;
  description?: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label
      htmlFor={id}
      className={`flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3.5 text-sm transition-colors focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 focus-within:ring-offset-background ${
        checked
          ? "border-primary bg-primary/10"
          : "border-border bg-surface hover:border-border-strong hover:bg-surface-hover"
      }`}
    >
      <input
        type={type}
        id={id}
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      <span
        aria-hidden="true"
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 ${
          type === "radio" ? "rounded-full" : "rounded-[6px]"
        } ${checked ? "border-primary bg-primary" : "border-border-strong bg-transparent"}`}
      >
        {checked &&
          (type === "radio" ? (
            <span className="h-2 w-2 rounded-full bg-white" />
          ) : (
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ))}
      </span>
      <span className="flex-1">
        <span className="block font-semibold text-ink">{label}</span>
        {description && (
          <span className="mt-0.5 block text-xs text-ink-muted">
            {description}
          </span>
        )}
      </span>
    </label>
  );
}

interface Option {
  value: string;
  label: string;
  description?: string;
}

interface RadioCardGroupProps {
  legend: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  /** Shows a muted "Optional" label next to the legend — same
   * convention as TextField/TextAreaField's optionalHint. */
  optionalHint?: boolean;
  error?: string;
  columns?: 1 | 2;
  /** Visually hide the legend (kept for screen readers) when the
   * question is instead introduced by custom copy rendered above. */
  hideLegend?: boolean;
}

export function RadioCardGroup({
  legend,
  options,
  value,
  onChange,
  required,
  optionalHint,
  error,
  columns = 1,
  hideLegend,
}: RadioCardGroupProps) {
  const groupId = useId();
  const name = `radio-${groupId}`;

  return (
    <fieldset>
      <legend
        className={
          hideLegend
            ? "sr-only"
            : "mb-2.5 flex items-baseline justify-between text-sm font-medium text-ink"
        }
      >
        <span>
          {legend}
          {required && (
            <span className="ml-1 text-accent" aria-hidden="true">
              *
            </span>
          )}
        </span>
        {optionalHint && !hideLegend && (
          <span className="text-xs font-normal text-ink-muted">Optional</span>
        )}
      </legend>
      <div
        className={`grid gap-2.5 ${columns === 2 ? "sm:grid-cols-2" : "grid-cols-1"}`}
      >
        {options.map((option) => (
          <ChoiceCard
            key={option.value}
            id={`${name}-${option.value}`}
            type="radio"
            name={name}
            value={option.value}
            label={option.label}
            description={option.description}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
          />
        ))}
      </div>
      {error && (
        <p className="mt-1.5 text-xs font-medium text-red-400" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}

interface CheckboxCardGroupProps {
  legend: string;
  hint?: string;
  options: Option[];
  values: string[];
  onChange: (values: string[]) => void;
  columns?: 1 | 2;
}

export function CheckboxCardGroup({
  legend,
  hint,
  options,
  values,
  onChange,
  columns = 2,
}: CheckboxCardGroupProps) {
  const groupId = useId();
  const name = `checkbox-${groupId}`;

  function toggle(optionValue: string) {
    if (values.includes(optionValue)) {
      onChange(values.filter((v) => v !== optionValue));
    } else {
      onChange([...values, optionValue]);
    }
  }

  return (
    <fieldset>
      <legend className="mb-2.5 text-sm font-medium text-ink">{legend}</legend>
      {hint && <p className="mb-2.5 -mt-1.5 text-xs text-ink-muted">{hint}</p>}
      <div
        className={`grid gap-2.5 ${columns === 2 ? "sm:grid-cols-2" : "grid-cols-1"}`}
      >
        {options.map((option) => (
          <ChoiceCard
            key={option.value}
            id={`${name}-${option.value}`}
            type="checkbox"
            name={name}
            value={option.value}
            label={option.label}
            description={option.description}
            checked={values.includes(option.value)}
            onChange={() => toggle(option.value)}
          />
        ))}
      </div>
    </fieldset>
  );
}
