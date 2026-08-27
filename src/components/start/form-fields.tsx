"use client";

import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";

const fieldBase =
  "w-full rounded-xl border bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/25";

const borderState = (hasError: boolean) =>
  hasError ? "border-red-400/70" : "border-border";

interface FieldWrapperProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  optionalHint?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}

function FieldWrapper({
  label,
  htmlFor,
  required,
  optionalHint,
  error,
  hint,
  children,
}: FieldWrapperProps) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 flex items-baseline justify-between text-sm font-medium text-ink"
      >
        <span>
          {label}
          {required && (
            <span className="ml-1 text-accent" aria-hidden="true">
              *
            </span>
          )}
        </span>
        {optionalHint && (
          <span className="text-xs font-normal text-ink-muted">Optional</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p className="mt-1.5 text-xs text-ink-muted">{hint}</p>
      )}
      {error && (
        <p className="mt-1.5 text-xs font-medium text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

interface TextFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "onChange"> {
  label: string;
  required?: boolean;
  optionalHint?: boolean;
  error?: string;
  hint?: string;
  value: string;
  onChange: (value: string) => void;
}

export function TextField({
  label,
  required,
  optionalHint,
  error,
  hint,
  value,
  onChange,
  className,
  ...inputProps
}: TextFieldProps) {
  const id = useId();

  return (
    <FieldWrapper
      label={label}
      htmlFor={id}
      required={required}
      optionalHint={optionalHint}
      error={error}
      hint={hint}
    >
      <input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-required={required}
        className={`${fieldBase} ${borderState(!!error)} ${className ?? ""}`}
        {...inputProps}
      />
    </FieldWrapper>
  );
}

interface TextAreaFieldProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id" | "onChange"> {
  label: string;
  required?: boolean;
  optionalHint?: boolean;
  error?: string;
  hint?: string;
  value: string;
  onChange: (value: string) => void;
}

export function TextAreaField({
  label,
  required,
  optionalHint,
  error,
  hint,
  value,
  onChange,
  className,
  rows = 5,
  ...textareaProps
}: TextAreaFieldProps) {
  const id = useId();

  return (
    <FieldWrapper
      label={label}
      htmlFor={id}
      required={required}
      optionalHint={optionalHint}
      error={error}
      hint={hint}
    >
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-required={required}
        rows={rows}
        className={`${fieldBase} resize-none ${borderState(!!error)} ${className ?? ""}`}
        {...textareaProps}
      />
    </FieldWrapper>
  );
}
