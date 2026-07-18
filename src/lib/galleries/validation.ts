import { z } from "zod";
import type { GalleryExpiryChoice } from "@/types/gallery";

export const expiryChoices = [
  { value: "7-days", label: "7 days" },
  { value: "30-days", label: "30 days" },
  { value: "90-days", label: "90 days" },
  { value: "none", label: "No automatic expiry" },
] as const satisfies ReadonlyArray<{
  value: GalleryExpiryChoice;
  label: string;
}>;

export const expiryChoiceSchema = z.enum(["7-days", "30-days", "90-days", "none"]);

const optionalText = z
  .string()
  .trim()
  .max(500, "Keep this field under 500 characters.")
  .transform((value) => (value.length > 0 ? value : null));

export const galleryMetadataSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Enter a gallery title.")
    .max(120, "Keep the title under 120 characters."),
  clientLabel: z
    .string()
    .trim()
    .max(80, "Keep the client label under 80 characters.")
    .transform((value) => (value.length > 0 ? value : null)),
  eventType: optionalText,
  eventDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a valid date.")
    .or(z.literal(""))
    .transform((value) => (value ? value : null)),
  introMessage: z
    .string()
    .trim()
    .max(1200, "Keep the introduction under 1200 characters.")
    .transform((value) => (value.length > 0 ? value : null)),
  expiryChoice: expiryChoiceSchema,
});

export type GalleryMetadataInput = z.infer<typeof galleryMetadataSchema>;

export function parseGalleryFormData(formData: FormData) {
  return galleryMetadataSchema.safeParse({
    title: formData.get("title"),
    clientLabel: formData.get("clientLabel") ?? "",
    eventType: formData.get("eventType") ?? "",
    eventDate: formData.get("eventDate") ?? "",
    introMessage: formData.get("introMessage") ?? "",
    expiryChoice: formData.get("expiryChoice") ?? "none",
  });
}

export function calculateExpiresAt(choice: GalleryExpiryChoice, from = new Date()) {
  if (choice === "none") {
    return null;
  }

  const daysByChoice: Record<Exclude<GalleryExpiryChoice, "none">, number> = {
    "7-days": 7,
    "30-days": 30,
    "90-days": 90,
  };
  const expiresAt = new Date(from);

  expiresAt.setUTCDate(expiresAt.getUTCDate() + daysByChoice[choice]);

  return expiresAt.toISOString();
}

export function getExpiryChoiceFromExpiresAt(expiresAt: string | null): GalleryExpiryChoice {
  if (!expiresAt) {
    return "none";
  }

  const daysUntilExpiry = Math.ceil(
    (new Date(expiresAt).getTime() - Date.now()) / (1000 * 60 * 60 * 24),
  );

  if (daysUntilExpiry <= 10) {
    return "7-days";
  }

  if (daysUntilExpiry <= 45) {
    return "30-days";
  }

  return "90-days";
}
