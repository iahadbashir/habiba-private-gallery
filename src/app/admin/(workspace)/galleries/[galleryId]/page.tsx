import Link from "next/link";
import { AccessControls } from "@/components/admin/gallery-editor/access-controls";
import { DangerActions } from "@/components/admin/gallery-editor/danger-actions";
import { GalleryMetadataForm } from "@/components/admin/gallery-editor/gallery-metadata-form";
import { SectionCard } from "@/components/ui/section-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { getAdminGallery } from "@/lib/galleries/queries";
import { formatDate, formatExpiry } from "@/lib/galleries/status";

export default async function GalleryEditorPage({
  params,
  searchParams,
}: {
  params: Promise<{ galleryId: string }>;
  searchParams: Promise<{ created?: string }>;
}) {
  const [{ galleryId }, query] = await Promise.all([params, searchParams]);
  const gallery = await getAdminGallery(galleryId);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <Link
            className="text-sm font-medium text-accent hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            href="/admin"
          >
            Back to dashboard
          </Link>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h1 className="break-words text-3xl font-semibold tracking-normal text-primary">
              {gallery.title}
            </h1>
            <StatusBadge status={gallery.effectiveStatus} />
          </div>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            Edit gallery metadata and manage the private access link. Photo
            uploads and final client viewing are not implemented in this sprint.
          </p>
        </div>
      </div>

      {query.created === "1" ? (
        <p className="rounded-md border border-[color:var(--success-border)] bg-[color:var(--success-surface)] p-3 text-sm leading-6 text-[color:var(--success)]">
          Draft gallery created.
        </p>
      ) : null}

      <SectionCard title="Gallery details">
        <GalleryMetadataForm gallery={gallery} />
      </SectionCard>

      <SectionCard
        description="Uploads and image storage operations are intentionally outside this sprint."
        title="Photos"
      >
        <div className="rounded-lg border border-dashed border-border bg-muted-surface p-6 text-center">
          <h2 className="text-base font-semibold text-primary">No photo uploads yet</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-muted">
            This sprint manages gallery records and private links only. Uploading,
            ordering, and signed image delivery remain planned for a later sprint.
          </p>
        </div>
      </SectionCard>

      <SectionCard title="Access">
        <dl className="mb-5 grid gap-4 text-sm md:grid-cols-2">
          <div>
            <dt className="text-muted">Private-link state</dt>
            <dd className="mt-1 font-medium text-primary">
              {gallery.tokenHash ? "Token hash stored" : "No active token hash"}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Expiry</dt>
            <dd className="mt-1 font-medium text-primary">{formatExpiry(gallery)}</dd>
          </div>
          <div>
            <dt className="text-muted">Published</dt>
            <dd className="mt-1 font-medium text-primary">
              {formatDate(gallery.publishedAt)}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Updated</dt>
            <dd className="mt-1 font-medium text-primary">
              {formatDate(gallery.updatedAt)}
            </dd>
          </div>
        </dl>
        <AccessControls gallery={gallery} />
      </SectionCard>

      <SectionCard title="Danger zone">
        <DangerActions gallery={gallery} />
      </SectionCard>
    </div>
  );
}
