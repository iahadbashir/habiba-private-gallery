import type { Gallery, GalleryStatus, DeviceState } from "@/types/gallery";

export const mockGalleries: Gallery[] = [
  {
    id: "sample-bridal-gallery",
    token: "demo-token",
    title: "Sample Bridal Gallery",
    clientLabel: "Client 01",
    eventType: "Bridal",
    eventDate: "2026-07-12",
    status: "active",
    photoCount: 12,
    expiry: "Expires in 30 days",
    deviceState: "registered",
    createdDate: "2026-07-14",
    introduction:
      "A carefully ordered preview of selected photographs prepared for private review.",
    lastAccess: "Demo placeholder",
    photos: [
      {
        id: "photo-01",
        order: 1,
        title: "Opening portrait",
        alt: "Warm portrait placeholder for the first curated gallery image",
        orientation: "portrait",
        tone: "warm",
      },
      {
        id: "photo-02",
        order: 2,
        title: "Detail frame",
        alt: "Soft detail placeholder for a close-up gallery image",
        orientation: "square",
        tone: "linen",
      },
      {
        id: "photo-03",
        order: 3,
        title: "Second detail",
        alt: "Rose-toned detail placeholder for a curated gallery image",
        orientation: "square",
        tone: "rose",
      },
      {
        id: "photo-04",
        order: 4,
        title: "Wide composition",
        alt: "Landscape placeholder showing the gallery image rhythm",
        orientation: "landscape",
        tone: "soft",
      },
      {
        id: "photo-05",
        order: 5,
        title: "Closing portrait",
        alt: "Portrait placeholder for the final gallery image",
        orientation: "portrait",
        tone: "warm",
      },
    ],
  },
  {
    id: "demo-walima-gallery",
    token: "demo-walima-token",
    title: "Demo Walima Gallery",
    clientLabel: "Client 02",
    eventType: "Walima",
    eventDate: "2026-07-08",
    status: "draft",
    photoCount: 8,
    expiry: "No automatic expiry selected",
    deviceState: "unclaimed",
    createdDate: "2026-07-10",
    introduction:
      "Demonstration content for the static prototype. No real client photos are included.",
    lastAccess: "Not available in prototype",
    photos: [
      {
        id: "walima-01",
        order: 1,
        title: "Portrait placeholder",
        alt: "Portrait placeholder for a demo walima gallery image",
        orientation: "portrait",
        tone: "linen",
      },
      {
        id: "walima-02",
        order: 2,
        title: "Landscape placeholder",
        alt: "Landscape placeholder for a demo walima gallery image",
        orientation: "landscape",
        tone: "soft",
      },
    ],
  },
  {
    id: "client-03-preview",
    token: "demo-archived-token",
    title: "Client 03 Preview",
    clientLabel: "Client 03",
    eventType: "Reception",
    status: "revoked",
    photoCount: 0,
    expiry: "Access closed",
    deviceState: "reset-required",
    createdDate: "2026-07-02",
    introduction:
      "A revoked demonstration gallery used to preview administrative states.",
    lastAccess: "Demo placeholder",
    photos: [],
  },
];

export const galleryStatuses: GalleryStatus[] = [
  "draft",
  "active",
  "revoked",
  "expired",
  "archived",
];

export const deviceStateLabels: Record<DeviceState, string> = {
  unclaimed: "No device approved",
  registered: "One device approved",
  "reset-required": "Reset required",
};

export const galleryStatusLabels: Record<GalleryStatus, string> = {
  draft: "Draft",
  active: "Active",
  revoked: "Revoked",
  expired: "Expired",
  archived: "Archived",
};

export function getMockGallery(galleryId: string): Gallery {
  return mockGalleries.find((gallery) => gallery.id === galleryId) ?? mockGalleries[0];
}

export function getGalleryByToken(token: string): Gallery {
  return mockGalleries.find((gallery) => gallery.token === token) ?? mockGalleries[0];
}
