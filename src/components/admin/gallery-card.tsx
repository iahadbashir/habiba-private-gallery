import Link from "next/link";
import { deviceStateLabels } from "@/data/mock-galleries";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import type { Gallery } from "@/types/gallery";

export function GalleryCard({ gallery }: { gallery: Gallery }) {
  return (
    <article className="rounded-lg border border-border bg-surface p-5 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-2">
          <StatusBadge status={gallery.status} />
          <h2 className="break-words text-lg font-semibold text-primary">
            {gallery.title}
          </h2>
          <p className="text-sm text-muted">
            {gallery.clientLabel ? `${gallery.clientLabel} - ` : ""}
            {gallery.eventType}
          </p>
        </div>
        <Link
          className="inline-flex min-h-11 items-center justify-center rounded-md border border-border px-4 py-2 text-sm font-medium text-primary hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          href={`/admin/galleries/${gallery.id}`}
        >
          Open editor
        </Link>
      </div>
      <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <dt className="text-muted">Photos</dt>
          <dd className="font-medium text-primary">{gallery.photoCount}</dd>
        </div>
        <div>
          <dt className="text-muted">Expiry</dt>
          <dd className="font-medium text-primary">{gallery.expiry}</dd>
        </div>
        <div>
          <dt className="text-muted">Device</dt>
          <dd className="font-medium text-primary">
            {deviceStateLabels[gallery.deviceState]}
          </dd>
        </div>
        <div>
          <dt className="text-muted">Created</dt>
          <dd className="font-medium text-primary">{gallery.createdDate}</dd>
        </div>
      </dl>
      <div className="mt-5 flex flex-wrap gap-2">
        <Button disabled>Copy link prototype</Button>
        <Button disabled>Reset device prototype</Button>
        <Button disabled variant="danger">
          Revoke prototype
        </Button>
      </div>
    </article>
  );
}
