import Link from "next/link";
import { Button, ActionLink } from "@/components/ui/button";
import { FormField, inputClasses } from "@/components/ui/form-field";
import { SectionCard } from "@/components/ui/section-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { PhotoOrderList } from "@/components/admin/photo-order-list";
import { deviceStateLabels, getMockGallery } from "@/data/mock-galleries";

export default async function GalleryEditorPage({
  params,
}: {
  params: Promise<{ galleryId: string }>;
}) {
  const { galleryId } = await params;
  const gallery = getMockGallery(galleryId);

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
            <StatusBadge status={gallery.status} />
          </div>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            Static gallery editor using demonstration content. Security actions
            are not connected in this sprint.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ActionLink href={`/g/${gallery.token}`} variant="primary">
            Preview gallery
          </ActionLink>
          <Button disabled>Publish prototype</Button>
          <Button disabled>Copy private link prototype</Button>
          <Button disabled>Reset device prototype</Button>
          <Button disabled variant="danger">
            Revoke prototype
          </Button>
        </div>
      </div>

      <SectionCard title="Gallery details">
        <div className="grid gap-5 md:grid-cols-2">
          <FormField id="edit-title" label="Title">
            <input
              className={inputClasses}
              defaultValue={gallery.title}
              id="edit-title"
              type="text"
            />
          </FormField>
          <FormField id="edit-client" label="Client label">
            <input
              className={inputClasses}
              defaultValue={gallery.clientLabel ?? ""}
              id="edit-client"
              type="text"
            />
          </FormField>
          <FormField id="edit-event-type" label="Event type">
            <input
              className={inputClasses}
              defaultValue={gallery.eventType}
              id="edit-event-type"
              type="text"
            />
          </FormField>
          <FormField id="edit-event-date" label="Event date">
            <input
              className={inputClasses}
              defaultValue={gallery.eventDate ?? ""}
              id="edit-event-date"
              type="date"
            />
          </FormField>
          <FormField id="edit-expiry" label="Expiry">
            <input
              className={inputClasses}
              defaultValue={gallery.expiry}
              id="edit-expiry"
              type="text"
            />
          </FormField>
          <FormField id="edit-introduction" label="Introduction message">
            <textarea
              className={`${inputClasses} min-h-28 resize-y`}
              defaultValue={gallery.introduction}
              id="edit-introduction"
            />
          </FormField>
        </div>
      </SectionCard>

      <SectionCard
        description="Upload and storage will be connected later. This area previews the expected workflow without accepting files."
        title="Photos"
      >
        <div className="rounded-lg border border-dashed border-border bg-muted-surface p-6 text-center">
          <h2 className="text-base font-semibold text-primary">
            Drag and drop photos
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-muted">
            JPEG or PNG images, up to 30 photos per gallery. Future uploads
            should create web-optimized private images before client viewing.
          </p>
          <div className="mt-4">
            <Button disabled>Upload unavailable in prototype</Button>
          </div>
        </div>
        <div className="mt-6">
          <h3 className="mb-3 text-base font-semibold text-primary">
            Ordered demonstration photos
          </h3>
          <PhotoOrderList photos={gallery.photos} />
        </div>
      </SectionCard>

      <SectionCard title="Access">
        <dl className="grid gap-4 text-sm md:grid-cols-2">
          <div>
            <dt className="text-muted">Private-link state</dt>
            <dd className="mt-1 font-medium text-primary">
              Mock token available after publishing
            </dd>
          </div>
          <div>
            <dt className="text-muted">Expiry</dt>
            <dd className="mt-1 font-medium text-primary">{gallery.expiry}</dd>
          </div>
          <div>
            <dt className="text-muted">Registered device</dt>
            <dd className="mt-1 font-medium text-primary">
              {deviceStateLabels[gallery.deviceState]}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Last access</dt>
            <dd className="mt-1 font-medium text-primary">{gallery.lastAccess}</dd>
          </div>
        </dl>
        <p className="mt-5 text-sm leading-6 text-muted">
          In a later sprint, gallery access will be checked server-side and the
          first approved browser/device will be registered for returning access.
        </p>
        <div className="mt-4">
          <Button disabled>Reset device prototype</Button>
        </div>
      </SectionCard>

      <SectionCard
        description="These actions are shown so the final workflow has a clear place for access closure and record cleanup."
        title="Danger zone"
      >
        <div className="rounded-md border border-[color:var(--danger-border)] bg-[color:var(--danger-surface)] p-4">
          <p className="text-sm leading-6 text-[color:var(--danger)]">
            Destructive actions are not connected in this sprint and do not
            change any data.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button disabled variant="danger">
              Revoke gallery prototype
            </Button>
            <Button disabled variant="danger">
              Archive gallery prototype
            </Button>
            <Button disabled variant="danger">
              Delete gallery prototype
            </Button>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
