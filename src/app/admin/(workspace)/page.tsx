import { ActionLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { GalleryCard } from "@/components/admin/gallery-card";
import { listAdminGalleries } from "@/lib/galleries/queries";
import { storedGalleryStatuses } from "@/lib/galleries/status";

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ deleted?: string; view?: string }>;
}) {
  const query = await searchParams;
  const includeArchived = query.view === "archived";
  const galleries = await listAdminGalleries({ includeArchived });
  const activeCount = galleries.filter(
    (gallery) => gallery.effectiveStatus === "active",
  ).length;
  const draftCount = galleries.filter((gallery) => gallery.status === "draft").length;
  const expiredCount = galleries.filter(
    (gallery) => gallery.effectiveStatus === "expired",
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-normal text-primary">
            Galleries
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            Real private gallery records from Supabase. Archived galleries are
            hidden from the main list by default.
          </p>
        </div>
        <ActionLink href="/admin/galleries/new" variant="primary">
          Create gallery
        </ActionLink>
      </div>

      {query.deleted === "1" ? (
        <p className="rounded-md border border-[color:var(--success-border)] bg-[color:var(--success-surface)] p-3 text-sm leading-6 text-[color:var(--success)]">
          Gallery deleted.
        </p>
      ) : null}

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
          <p className="text-sm text-muted">Expired</p>
          <p className="mt-1 text-2xl font-semibold text-primary">
            {expiredCount}
          </p>
        </div>
      </section>

      <section aria-labelledby="filters-heading" className="space-y-3">
        <h2 id="filters-heading" className="text-base font-semibold text-primary">
          List view
        </h2>
        <div className="flex flex-wrap gap-2">
          <ActionLink href="/admin" variant={!includeArchived ? "primary" : "secondary"}>
            Main list
          </ActionLink>
          <ActionLink
            href="/admin?view=archived"
            variant={includeArchived ? "primary" : "secondary"}
          >
            Include archived
          </ActionLink>
        </div>
      </section>

      <section className="space-y-4" aria-labelledby="gallery-list-heading">
        <h2
          className="text-base font-semibold text-primary"
          id="gallery-list-heading"
        >
          {includeArchived ? "All galleries" : "Current galleries"}
        </h2>
        {galleries.length > 0 ? (
          <div className="grid gap-4">
            {galleries.map((gallery) => (
              <GalleryCard gallery={gallery} key={gallery.id} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No galleries yet"
            message="Create a draft gallery to start the private sharing workflow."
          />
        )}
        <p className="text-xs text-muted">
          Supported record statuses: {storedGalleryStatuses.join(", ")}. Expired
          is calculated from active galleries whose expiry date has passed.
        </p>
      </section>
    </div>
  );
}
