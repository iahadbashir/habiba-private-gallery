"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdminUser } from "@/lib/galleries/admin-auth";
import { getEffectiveGalleryStatus } from "@/lib/galleries/status";
import { generateGalleryToken } from "@/lib/galleries/tokens";
import {
  calculateExpiresAt,
  expiryChoiceSchema,
  parseGalleryFormData,
} from "@/lib/galleries/validation";
import { createServiceRoleClient } from "@/lib/supabase/server";
import type { GalleryExpiryChoice, StoredGalleryStatus } from "@/types/gallery";

type FieldErrors = {
  title?: string[];
  clientLabel?: string[];
  eventType?: string[];
  eventDate?: string[];
  introMessage?: string[];
  expiryChoice?: string[];
};

export type GalleryActionState = {
  fieldErrors?: FieldErrors;
  message?: string;
  status?: "success" | "error";
  privateUrl?: string;
};

type GalleryRow = {
  id: string;
  status: StoredGalleryStatus;
  expires_at: string | null;
  token_hash: string | null;
};

async function getGalleryForAction(galleryId: string): Promise<GalleryRow | null> {
  const supabase = createServiceRoleClient();
  const { data, error } = await supabase
    .from("galleries")
    .select("id,status,expires_at,token_hash")
    .eq("id", galleryId)
    .single();

  if (error || !data) {
    return null;
  }

  return data as GalleryRow;
}

async function createTokenWithUniqueHash() {
  const supabase = createServiceRoleClient();

  for (let attempt = 0; attempt < 2; attempt += 1) {
    const generated = await generateGalleryToken();
    const { count, error } = await supabase
      .from("galleries")
      .select("id", { count: "exact", head: true })
      .eq("token_hash", generated.hash);

    if (error) {
      throw new Error("Could not prepare a private link.");
    }

    if (count === 0) {
      return generated;
    }
  }

  throw new Error("Could not prepare a unique private link.");
}

function parseExpiryChoice(formData: FormData): GalleryExpiryChoice | null {
  const parsed = expiryChoiceSchema.safeParse(formData.get("expiryChoice") ?? "none");

  return parsed.success ? parsed.data : null;
}

function editorPath(galleryId: string) {
  return `/admin/galleries/${galleryId}`;
}

export async function createGalleryAction(
  _previousState: GalleryActionState,
  formData: FormData,
): Promise<GalleryActionState> {
  void _previousState;

  await requireAdminUser();

  const parsed = parseGalleryFormData(formData);

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: "Check the highlighted fields and try again.",
      status: "error",
    };
  }

  const supabase = createServiceRoleClient();
  const { data, error } = await supabase
    .from("galleries")
    .insert({
      title: parsed.data.title,
      client_label: parsed.data.clientLabel,
      event_type: parsed.data.eventType,
      event_date: parsed.data.eventDate,
      intro_message: parsed.data.introMessage,
      status: "draft",
      token_hash: null,
      expires_at: null,
      published_at: null,
    })
    .select("id")
    .single();

  if (error || !data) {
    return {
      message: "The draft gallery could not be created.",
      status: "error",
    };
  }

  revalidatePath("/admin");
  redirect(`${editorPath(data.id)}?created=1`);
}

export async function updateGalleryAction(
  galleryId: string,
  _previousState: GalleryActionState,
  formData: FormData,
): Promise<GalleryActionState> {
  void _previousState;

  await requireAdminUser();

  const [gallery, parsed] = await Promise.all([
    getGalleryForAction(galleryId),
    Promise.resolve(parseGalleryFormData(formData)),
  ]);

  if (!gallery) {
    return { message: "This gallery could not be found.", status: "error" };
  }

  if (gallery.status === "archived") {
    return { message: "Restore this gallery before editing it.", status: "error" };
  }

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: "Check the highlighted fields and try again.",
      status: "error",
    };
  }

  const shouldUpdateExpiry = gallery.status === "active";
  const supabase = createServiceRoleClient();
  const { error } = await supabase
    .from("galleries")
    .update({
      title: parsed.data.title,
      client_label: parsed.data.clientLabel,
      event_type: parsed.data.eventType,
      event_date: parsed.data.eventDate,
      intro_message: parsed.data.introMessage,
      ...(shouldUpdateExpiry
        ? { expires_at: calculateExpiresAt(parsed.data.expiryChoice) }
        : {}),
    })
    .eq("id", galleryId);

  if (error) {
    return { message: "Gallery details could not be saved.", status: "error" };
  }

  revalidatePath("/admin");
  revalidatePath(editorPath(galleryId));

  return {
    message: shouldUpdateExpiry
      ? "Gallery details and expiry were saved."
      : "Gallery details were saved.",
    status: "success",
  };
}

export async function publishGalleryAction(
  galleryId: string,
  _previousState: GalleryActionState,
  formData: FormData,
): Promise<GalleryActionState> {
  void _previousState;

  await requireAdminUser();

  const gallery = await getGalleryForAction(galleryId);
  const expiryChoice = parseExpiryChoice(formData);

  if (!gallery) {
    return { message: "This gallery could not be found.", status: "error" };
  }

  if (!expiryChoice) {
    return { message: "Choose a valid expiry option.", status: "error" };
  }

  const effectiveStatus = getEffectiveGalleryStatus({
    status: gallery.status,
    expiresAt: gallery.expires_at,
  });

  if (gallery.status === "archived") {
    return { message: "Archived galleries cannot be published.", status: "error" };
  }

  if (effectiveStatus === "active") {
    return {
      message: "This gallery is already active. Rotate the link to replace it.",
      status: "error",
    };
  }

  const generated = await createTokenWithUniqueHash();
  const supabase = createServiceRoleClient();
  const { error } = await supabase
    .from("galleries")
    .update({
      status: "active",
      token_hash: generated.hash,
      expires_at: calculateExpiresAt(expiryChoice),
      published_at: new Date().toISOString(),
    })
    .eq("id", galleryId);

  if (error) {
    return { message: "The gallery could not be published.", status: "error" };
  }

  revalidatePath("/admin");
  revalidatePath(editorPath(galleryId));

  return {
    message:
      "Gallery published. Copy this private link now; it cannot be retrieved later.",
    privateUrl: `/g/${generated.token}`,
    status: "success",
  };
}

export async function rotateGalleryLinkAction(
  galleryId: string,
  _previousState: GalleryActionState,
  formData: FormData,
): Promise<GalleryActionState> {
  void _previousState;

  await requireAdminUser();

  const gallery = await getGalleryForAction(galleryId);
  const expiryChoice = parseExpiryChoice(formData);

  if (!gallery) {
    return { message: "This gallery could not be found.", status: "error" };
  }

  if (!expiryChoice) {
    return { message: "Choose a valid expiry option.", status: "error" };
  }

  if (gallery.status !== "active") {
    return { message: "Only active galleries can rotate links.", status: "error" };
  }

  const generated = await createTokenWithUniqueHash();
  const supabase = createServiceRoleClient();
  const { error } = await supabase
    .from("galleries")
    .update({
      token_hash: generated.hash,
      expires_at: calculateExpiresAt(expiryChoice),
      published_at: new Date().toISOString(),
    })
    .eq("id", galleryId);

  if (error) {
    return { message: "The private link could not be rotated.", status: "error" };
  }

  revalidatePath("/admin");
  revalidatePath(editorPath(galleryId));

  return {
    message:
      "Private link rotated. The previous link is invalid. Copy this new link now.",
    privateUrl: `/g/${generated.token}`,
    status: "success",
  };
}

export async function revokeGalleryAction(
  galleryId: string,
  _previousState: GalleryActionState,
  _formData: FormData,
): Promise<GalleryActionState> {
  void _previousState;
  void _formData;

  await requireAdminUser();

  const gallery = await getGalleryForAction(galleryId);

  if (!gallery) {
    return { message: "This gallery could not be found.", status: "error" };
  }

  if (gallery.status === "archived") {
    return { message: "Archived galleries are already closed.", status: "error" };
  }

  const supabase = createServiceRoleClient();
  const { error } = await supabase
    .from("galleries")
    .update({
      status: "revoked",
      token_hash: null,
      expires_at: null,
    })
    .eq("id", galleryId);

  if (error) {
    return { message: "Gallery access could not be revoked.", status: "error" };
  }

  revalidatePath("/admin");
  revalidatePath(editorPath(galleryId));

  return { message: "Gallery access was revoked.", status: "success" };
}

export async function archiveGalleryAction(
  galleryId: string,
  _previousState: GalleryActionState,
  _formData: FormData,
): Promise<GalleryActionState> {
  void _previousState;
  void _formData;

  await requireAdminUser();

  const gallery = await getGalleryForAction(galleryId);

  if (!gallery) {
    return { message: "This gallery could not be found.", status: "error" };
  }

  const supabase = createServiceRoleClient();
  const { error } = await supabase
    .from("galleries")
    .update({
      status: "archived",
      token_hash: null,
      expires_at: null,
    })
    .eq("id", galleryId);

  if (error) {
    return { message: "Gallery could not be archived.", status: "error" };
  }

  revalidatePath("/admin");
  revalidatePath(editorPath(galleryId));

  return { message: "Gallery archived. It is hidden from the main list.", status: "success" };
}

export async function restoreGalleryToDraftAction(
  galleryId: string,
  _previousState: GalleryActionState,
  _formData: FormData,
): Promise<GalleryActionState> {
  void _previousState;
  void _formData;

  await requireAdminUser();

  const gallery = await getGalleryForAction(galleryId);

  if (!gallery) {
    return { message: "This gallery could not be found.", status: "error" };
  }

  if (gallery.status !== "archived") {
    return { message: "Only archived galleries can be restored.", status: "error" };
  }

  const supabase = createServiceRoleClient();
  const { error } = await supabase
    .from("galleries")
    .update({
      status: "draft",
      token_hash: null,
      expires_at: null,
      published_at: null,
    })
    .eq("id", galleryId);

  if (error) {
    return { message: "Gallery could not be restored.", status: "error" };
  }

  revalidatePath("/admin");
  revalidatePath(editorPath(galleryId));

  return { message: "Gallery restored as a draft.", status: "success" };
}

export async function deleteGalleryAction(
  galleryId: string,
  _previousState: GalleryActionState,
  _formData: FormData,
): Promise<GalleryActionState> {
  void _previousState;
  void _formData;

  await requireAdminUser();

  const supabase = createServiceRoleClient();
  const { error } = await supabase.from("galleries").delete().eq("id", galleryId);

  if (error) {
    return { message: "Gallery could not be deleted.", status: "error" };
  }

  revalidatePath("/admin");
  redirect("/admin?deleted=1");
}
