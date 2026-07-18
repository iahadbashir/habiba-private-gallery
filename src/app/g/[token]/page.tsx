import type { Metadata } from "next";
import { PhotoPlaceholder } from "@/components/gallery/photo-placeholder";
import { AccessState, type AccessStateName } from "@/components/gallery/access-state";
import { getPublicGalleryByToken } from "@/lib/galleries/queries";
import type { GalleryPhoto } from "@/types/gallery";

export const metadata: Metadata = {
  title: "Private Gallery - Habiba Salon",
  robots: {
    index: false,
    follow: false,
  },
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

const accessStates = ["blocked", "expired", "revoked", "unavailable"] as const;

const placeholderPhotos: GalleryPhoto[] = [
  {
    alt: "Private gallery image placeholder",
    id: "private-placeholder-1",
    order: 1,
    orientation: "portrait",
    title: "Image placeholder",
    tone: "warm",
  },
  {
    alt: "Private gallery image placeholder",
    id: "private-placeholder-2",
    order: 2,
    orientation: "square",
    title: "Image placeholder",
    tone: "linen",
  },
  {
    alt: "Private gallery image placeholder",
    id: "private-placeholder-3",
    order: 3,
    orientation: "square",
    title: "Image placeholder",
    tone: "rose",
  },
];

function isAccessState(value: string | undefined): value is AccessStateName {
  return accessStates.some((state) => state === value);
}

export default async function PrivateGalleryPage({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ state?: string }>;
}) {
  const [{ token }, query] = await Promise.all([params, searchParams]);

  if (isAccessState(query.state)) {
    return <AccessState state={query.state} />;
  }

  const result = await getPublicGalleryByToken(token);

  if (result.state !== "active") {
    return <AccessState state={result.state} />;
  }

  const { gallery } = result;

  return (
    <main className="min-h-dvh bg-page text-primary">
      <article className="mx-auto w-full max-w-3xl px-5 py-8 sm:px-6 sm:py-12">
        <header className="mb-8">
          <p className="text-sm font-medium text-accent">Habiba Salon</p>
          <h1 className="mt-4 text-3xl font-semibold tracking-normal sm:text-4xl">
            {gallery.title}
          </h1>
          <p className="mt-3 text-sm text-muted">
            {gallery.eventType ?? "Private gallery"}
            {gallery.eventDate ? ` - ${gallery.eventDate}` : ""}
          </p>
          {gallery.introMessage ? (
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
              {gallery.introMessage}
            </p>
          ) : null}
          <div className="mt-6 rounded-md border border-border bg-surface p-4 text-sm leading-6 text-muted">
            This private gallery is prepared for review through an approved
            access path. Please avoid sharing the link outside the intended
            recipient.
          </div>
        </header>

        <section aria-label="Curated gallery images" className="space-y-5">
          {placeholderPhotos.map((photo, index) => (
            <button
              aria-label={`View ${photo.title}`}
              className={`block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus ${
                index === 1 || index === 2 ? "sm:inline-block sm:w-[calc(50%-0.75rem)]" : ""
              } ${index === 1 ? "sm:mr-3" : ""}`}
              key={photo.id}
              type="button"
            >
              <PhotoPlaceholder photo={photo} />
            </button>
          ))}
        </section>

        <footer className="mt-10 border-t border-border pt-6 text-sm leading-6 text-muted">
          Photo uploads and signed image delivery are not implemented yet. No
          public gallery discovery or marketing navigation is provided.
        </footer>
      </article>
    </main>
  );
}
