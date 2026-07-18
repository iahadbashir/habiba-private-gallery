export type GalleryStatus =
  | "draft"
  | "active"
  | "revoked"
  | "expired"
  | "archived";

export type StoredGalleryStatus = Exclude<GalleryStatus, "expired">;

export type GalleryExpiryChoice = "7-days" | "30-days" | "90-days" | "none";

export type DeviceState = "unclaimed" | "registered" | "reset-required";

export type GalleryPhoto = {
  id: string;
  order: number;
  title: string;
  alt: string;
  orientation: "portrait" | "landscape" | "square";
  tone: "warm" | "soft" | "linen" | "rose";
};

export type Gallery = {
  id: string;
  token: string;
  title: string;
  clientLabel?: string;
  eventType: string;
  eventDate?: string;
  status: GalleryStatus;
  photoCount: number;
  expiry: string;
  deviceState: DeviceState;
  createdDate: string;
  introduction: string;
  lastAccess: string;
  photos: GalleryPhoto[];
};

export type AdminGallery = {
  id: string;
  title: string;
  clientLabel: string | null;
  eventType: string | null;
  eventDate: string | null;
  introMessage: string | null;
  status: StoredGalleryStatus;
  effectiveStatus: GalleryStatus;
  tokenHash: string | null;
  expiresAt: string | null;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
};
