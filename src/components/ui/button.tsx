import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps {
  href?: string;
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
  /** Omit `href` and pass these to render a real <button> instead of a
   * <Link> — for in-page actions (form navigation, submit) rather than
   * route changes. All existing call sites keep passing `href` and are
   * unaffected. */
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white shadow-[0_1px_0_rgba(255,255,255,0.08)_inset,0_10px_30px_-10px_rgba(49,87,246,0.65)] hover:bg-primary-hover hover:shadow-[0_1px_0_rgba(255,255,255,0.08)_inset,0_14px_36px_-8px_rgba(49,87,246,0.8)] hover:-translate-y-0.5 active:translate-y-0",
  secondary:
    "bg-surface text-ink border border-border hover:border-border-strong hover:bg-surface-hover hover:-translate-y-0.5 active:translate-y-0",
  ghost: "text-ink-muted hover:text-ink",
};

/**
 * Shared CTA button. Keep every call site on `variant="primary"` for the
 * main conversion action so "Get My Website" stays visually consistent
 * sitewide — see the brand brief's CTA strategy.
 */
export function Button({
  href,
  variant = "primary",
  children,
  className = "",
  type = "button",
  onClick,
  disabled,
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
