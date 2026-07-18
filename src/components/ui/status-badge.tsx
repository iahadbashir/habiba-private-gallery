import { galleryStatusLabels } from "@/lib/galleries/status";
import type { GalleryStatus } from "@/types/gallery";

const statusClasses: Record<GalleryStatus, string> = {
  draft: "border-border bg-muted-surface text-muted",
  active: "border-[color:var(--success-border)] bg-[color:var(--success-surface)] text-[color:var(--success)]",
  revoked: "border-[color:var(--danger-border)] bg-[color:var(--danger-surface)] text-[color:var(--danger)]",
  expired: "border-[color:var(--warning-border)] bg-[color:var(--warning-surface)] text-[color:var(--warning)]",
  archived: "border-border bg-surface text-muted",
};

export function StatusBadge({ status }: { status: GalleryStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-sm border px-2.5 py-1 text-xs font-medium ${statusClasses[status]}`}
    >
      {galleryStatusLabels[status]}
    </span>
  );
}
