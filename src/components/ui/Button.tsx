import { Link } from "@/i18n/Link";
import { Arrow } from "@/components/ui/Arrow";
import { type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";

type Variant = "primary" | "secondary" | "tertiary";

const base =
  "inline-flex items-center justify-center gap-2 min-h-11 px-7 py-3 text-sm font-medium tracking-wide transition-[color,background-color,border-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.97] active:duration-150";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-contrast shadow-[0_2px_10px_-4px_rgba(47,76,145,0.5)] hover:bg-accent-hover hover:-translate-y-px hover:shadow-[0_10px_28px_-8px_rgba(47,76,145,0.45)]",
  secondary:
    "border border-primary bg-transparent text-primary hover:bg-primary hover:text-accent-contrast hover:-translate-y-px",
  tertiary:
    "text-text-primary underline underline-offset-4 decoration-border hover:decoration-accent hover:text-accent px-0 py-1 min-h-0 active:scale-100",
};

function Spinner({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`animate-spin ${className}`}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

interface CommonProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  ariaLabel?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  ariaLabel,
  arrow = false,
  ...rest
}: CommonProps & {
  href: string;
  /** Adds a directional arrow (mirrors in RTL) that nudges forward on hover. */
  arrow?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={`group ${base} ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
      {arrow && (
        <Arrow className="transition-transform duration-500 ease-out group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
      )}
    </Link>
  );
}

export function Button({
  children,
  variant = "primary",
  className = "",
  ariaLabel,
  loading = false,
  disabled,
  ...rest
}: CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    /** Shows a spinner in place of the leading edge and disables the button. */
    loading?: boolean;
  }) {
  return (
    <button
      aria-label={ariaLabel}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      className={`${base} ${variants[variant]} disabled:pointer-events-none disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-sm ${className}`}
      {...rest}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}
