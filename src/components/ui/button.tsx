import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "quiet" | "danger";

const variantClasses: Record<Variant, string> = {
  primary:
    "border-accent bg-accent text-accent-text hover:bg-[color:var(--accent-strong)]",
  secondary:
    "border-border bg-surface text-primary hover:border-accent hover:text-accent",
  quiet: "border-transparent bg-transparent text-muted hover:text-primary",
  danger:
    "border-[color:var(--danger-border)] bg-[color:var(--danger-surface)] text-[color:var(--danger)]",
};

const baseClasses =
  "inline-flex min-h-11 items-center justify-center rounded-md border px-4 py-2 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-55";

export function Button({
  children,
  variant = "secondary",
  type = "button",
  disabled,
  onClick,
}: {
  children: ReactNode;
  variant?: Variant;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]}`}
      disabled={disabled}
      onClick={onClick}
      type={type}
    >
      {children}
    </button>
  );
}

export function ActionLink({
  children,
  href,
  variant = "secondary",
}: {
  children: ReactNode;
  href: string;
  variant?: Variant;
}) {
  return (
    <Link className={`${baseClasses} ${variantClasses[variant]}`} href={href}>
      {children}
    </Link>
  );
}
