import type { ReactNode } from "react";

export function SectionCard({
  title,
  description,
  children,
}: {
  title?: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-lg border border-border bg-surface p-5 shadow-sm sm:p-6">
      {(title || description) && (
        <div className="mb-5 space-y-2">
          {title ? (
            <h2 className="text-lg font-semibold tracking-normal text-primary">
              {title}
            </h2>
          ) : null}
          {description ? (
            <p className="max-w-3xl text-sm leading-6 text-muted">{description}</p>
          ) : null}
        </div>
      )}
      {children}
    </section>
  );
}
