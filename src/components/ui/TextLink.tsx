import { Link } from "@/i18n/Link";
import { Arrow } from "@/components/ui/Arrow";

/**
 * Quiet, editorial call to action: label with a hairline underline and a
 * directional arrow that nudges forward on hover. For secondary navigation
 * ("Read our story", "View the full gallery") where a filled button would
 * shout.
 */
export function TextLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 text-sm font-medium tracking-wide text-text-primary transition-colors hover:text-accent ${className}`}
    >
      <span className="relative pb-1">
        {children}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-current opacity-40 transition-opacity duration-500 group-hover:opacity-100 rtl:origin-right"
        />
      </span>
      <Arrow className="transition-transform duration-500 ease-out group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
    </Link>
  );
}
