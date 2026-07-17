import { ActionLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { GalleryCard } from "@/components/admin/gallery-card";
import { galleryStatuses, mockGalleries } from "@/data/mock-galleries";

export default function AdminDashboardPage() {
  const activeCount = mockGalleries.filter(
    (gallery) => gallery.status === "active",
  ).length;
  const draftCount = mockGalleries.filter(
    (gallery) => gallery.status === "draft",
  ).length;
  const expiringCount = mockGalleries.filter((gallery) =>
    gallery.expiry.toLowerCase().includes("30 days"),
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-normal text-primary">
            Galleries
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            Static gallery management prototype for private client galleries.
            Data shown here is demonstration content only.
          </p>
        </div>
        <ActionLink href="/admin/galleries/new" variant="primary">
          Create gallery
        </ActionLink>
      </div>

      <section
        aria-label="Operational summary"
        className="grid gap-3 sm:grid-cols-3"
      >
        <div className="rounded-lg border border-border bg-surface p-4">
          <p className="text-sm text-muted">Active galleries</p>
          <p className="mt-1 text-2xl font-semibold text-primary">{activeCount}</p>
        </div>
        <div className="rounded-lg border border-border bg-surface p-4">
          <p className="text-sm text-muted">Drafts</p>
          <p className="mt-1 text-2xl font-semibold text-primary">{draftCount}</p>
        </div>
        <div className="rounded-lg border border-border bg-surface p-4">
          <p className="text-sm text-muted">Expiring soon</p>
          <p className="mt-1 text-2xl font-semibold text-primary">
            {expiringCount}
          </p>
        </div>
      </section>

      <section aria-labelledby="filters-heading" className="space-y-3">
        <h2 id="filters-heading" className="text-base font-semibold text-primary">
          Status filters
        </h2>
        <div className="flex flex-wrap gap-2">
          <button
            className="min-h-11 rounded-md border border-accent bg-surface px-4 py-2 text-sm font-medium text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            type="button"
          >
            All
          </button>
          {galleryStatuses.map((status) => (
            <button
              className="min-h-11 rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium capitalize text-primary hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              key={status}
              type="button"
            >
              {status}
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-4" aria-labelledby="gallery-list-heading">
        <h2
          className="text-base font-semibold text-primary"
          id="gallery-list-heading"
        >
          Demonstration galleries
        </h2>
        {mockGalleries.length > 0 ? (
          <div className="grid gap-4">
            {mockGalleries.map((gallery) => (
              <GalleryCard gallery={gallery} key={gallery.id} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No galleries yet"
            message="Created galleries will appear here once persistence is added in a later sprint."
          />
        )}
        <EmptyState
          title="Empty state preview"
          message="This static preview shows how the dashboard will behave before any galleries exist."
        />
      </section>
    </div>
  );
}
