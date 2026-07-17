import type { ReactNode } from "react";

export function FormField({
  id,
  label,
  helper,
  children,
}: {
  id: string;
  label: string;
  helper?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-primary" htmlFor={id}>
        {label}
      </label>
      {children}
      {helper ? <p className="text-sm leading-5 text-muted">{helper}</p> : null}
    </div>
  );
}

export const inputClasses =
  "min-h-11 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-primary shadow-sm outline-none transition placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-focus";
