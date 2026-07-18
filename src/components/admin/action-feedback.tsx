import type { GalleryActionState } from "@/actions/galleries";

export function ActionFeedback({ state }: { state: GalleryActionState }) {
  if (!state.message) {
    return null;
  }

  const classes =
    state.status === "success"
      ? "border-[color:var(--success-border)] bg-[color:var(--success-surface)] text-[color:var(--success)]"
      : "border-[color:var(--danger-border)] bg-[color:var(--danger-surface)] text-[color:var(--danger)]";

  return (
    <p className={`rounded-md border p-3 text-sm leading-6 ${classes}`}>
      {state.message}
    </p>
  );
}
