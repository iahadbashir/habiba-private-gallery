export type GalleryStatus =
  | "draft"
  | "active"
  | "revoked"
  | "expired"
  | "archived";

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
