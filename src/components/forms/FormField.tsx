export function inputClass(hasError: boolean) {
  return `min-h-11 w-full rounded-md border bg-surface px-4 py-2.5 text-[15px] text-text-primary placeholder:text-text-muted focus-visible:outline-2 focus-visible:outline-accent ${
    hasError ? "border-error" : "border-border"
  }`;
}

export function FormField({
  id,
  label,
  optional,
  optionalLabel,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  optionalLabel?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm text-text-secondary">
        {label} {optional && <span className="text-text-muted">{optionalLabel}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-error">
          {error}
        </p>
      )}
    </div>
  );
}
