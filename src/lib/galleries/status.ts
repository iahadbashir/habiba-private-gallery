import type { AdminGallery, GalleryStatus, StoredGalleryStatus } from "@/types/gallery";

export const galleryStatusLabels: Record<GalleryStatus, string> = {
  draft: "Draft",
  active: "Active",
  revoked: "Revoked",
  expired: "Expired",
  archived: "Archived",
};

export const storedGalleryStatuses: StoredGalleryStatus[] = [
  "draft",
  "active",
  "revoked",
  "archived",
];

export function getEffectiveGalleryStatus({
  status,
  expiresAt,
}: {
  status: StoredGalleryStatus;
  expiresAt: string | null;
}): GalleryStatus {
  if (status === "active" && expiresAt && new Date(expiresAt).getTime() <= Date.now()) {
    return "expired";
  }

  return status;
}

export function formatDate(value: string | null): string {
  if (!value) {
    return "Not set";
  }

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
  }).format(new Date(value));
}

export function formatExpiry(gallery: Pick<AdminGallery, "expiresAt" | "effectiveStatus">) {
  if (!gallery.expiresAt) {
    return "No automatic expiry";
  }

  if (gallery.effectiveStatus === "expired") {
    return `Expired ${formatDate(gallery.expiresAt)}`;
  }

  return `Expires ${formatDate(gallery.expiresAt)}`;
}
