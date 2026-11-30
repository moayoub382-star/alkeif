/**
 * Directional arrow that points along the reading direction: right in LTR,
 * left in RTL (mirrored via the `rtl:` variant, so it needs no locale prop).
 */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      width="20"
      height="12"
      viewBox="0 0 20 12"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 rtl:-scale-x-100 ${className}`}
    >
      <path d="M0 6h18M13 1l5 5-5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
