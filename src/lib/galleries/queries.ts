import { notFound } from "next/navigation";
import { requireAdminUser } from "@/lib/galleries/admin-auth";
import { getEffectiveGalleryStatus } from "@/lib/galleries/status";
import { createServiceRoleClient } from "@/lib/supabase/server";
import type { AdminGallery, StoredGalleryStatus } from "@/types/gallery";

type GalleryRow = {
  id: string;
  title: string;
  client_label: string | null;
  event_type: string | null;
  event_date: string | null;
  intro_message: string | null;
  status: StoredGalleryStatus;
  token_hash: string | null;
  expires_at: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

function mapGallery(row: GalleryRow): AdminGallery {
  return {
    id: row.id,
    title: row.title,
    clientLabel: row.client_label,
    eventType: row.event_type,
    eventDate: row.event_date,
    introMessage: row.intro_message,
    status: row.status,
    effectiveStatus: getEffectiveGalleryStatus({
      status: row.status,
      expiresAt: row.expires_at,
    }),
    tokenHash: row.token_hash,
    expiresAt: row.expires_at,
    publishedAt: row.published_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

const galleryColumns =
  "id,title,client_label,event_type,event_date,intro_message,status,token_hash,expires_at,published_at,created_at,updated_at";

export async function listAdminGalleries({ includeArchived = false } = {}) {
  await requireAdminUser();

  const supabase = createServiceRoleClient();
  let query = supabase
    .from("galleries")
    .select(galleryColumns)
    .order("updated_at", { ascending: false });

  if (!includeArchived) {
    query = query.neq("status", "archived");
  }

  const { data, error } = await query;

  if (error) {
    throw new Error("Could not load galleries.");
  }

  return (data as GalleryRow[]).map(mapGallery);
}

export async function getAdminGallery(galleryId: string) {
  await requireAdminUser();

  const supabase = createServiceRoleClient();
  const { data, error } = await supabase
    .from("galleries")
    .select(galleryColumns)
    .eq("id", galleryId)
    .single();

  if (error || !data) {
    notFound();
  }

  return mapGallery(data as GalleryRow);
}
