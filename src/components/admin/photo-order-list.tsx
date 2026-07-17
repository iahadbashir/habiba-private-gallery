"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PhotoPlaceholder } from "@/components/gallery/photo-placeholder";
import type { GalleryPhoto } from "@/types/gallery";

function reorder(
  photos: GalleryPhoto[],
  index: number,
  direction: "up" | "down",
): GalleryPhoto[] {
  const next = [...photos];
  const targetIndex = direction === "up" ? index - 1 : index + 1;

  if (targetIndex < 0 || targetIndex >= next.length) {
    return photos;
  }

  [next[index], next[targetIndex]] = [next[targetIndex], next[index]];

  return next.map((photo, photoIndex) => ({
    ...photo,
    order: photoIndex + 1,
  }));
}

export function PhotoOrderList({ photos }: { photos: GalleryPhoto[] }) {
  const [orderedPhotos, setOrderedPhotos] = useState(photos);

  if (orderedPhotos.length === 0) {
    return (
      <p className="rounded-md border border-dashed border-border bg-muted-surface p-5 text-sm text-muted">
        No demonstration photos are attached to this gallery state.
      </p>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {orderedPhotos.map((photo, index) => (
        <article
          className="rounded-lg border border-border bg-surface p-3"
          key={photo.id}
        >
          <PhotoPlaceholder compact photo={photo} />
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-primary">
                {photo.order}. {photo.title}
              </p>
              <p className="text-xs text-muted">{photo.alt}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                className="min-h-10 rounded-md border border-border px-3 py-2 text-sm font-medium text-primary hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:opacity-50"
                disabled={index === 0}
                onClick={() => setOrderedPhotos(reorder(orderedPhotos, index, "up"))}
                type="button"
              >
                Move up
              </button>
              <button
                className="min-h-10 rounded-md border border-border px-3 py-2 text-sm font-medium text-primary hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:opacity-50"
                disabled={index === orderedPhotos.length - 1}
                onClick={() =>
                  setOrderedPhotos(reorder(orderedPhotos, index, "down"))
                }
                type="button"
              >
                Move down
              </button>
              <Button disabled>Remove prototype</Button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
