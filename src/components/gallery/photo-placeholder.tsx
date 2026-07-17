import type { GalleryPhoto } from "@/types/gallery";

const toneClasses: Record<GalleryPhoto["tone"], string> = {
  warm: "bg-[color:var(--photo-warm)]",
  soft: "bg-[color:var(--photo-soft)]",
  linen: "bg-[color:var(--photo-linen)]",
  rose: "bg-[color:var(--photo-rose)]",
};

const ratioClasses: Record<GalleryPhoto["orientation"], string> = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
};

export function PhotoPlaceholder({
  photo,
  compact = false,
}: {
  photo: GalleryPhoto;
  compact?: boolean;
}) {
  return (
    <div
      aria-label={photo.alt}
      className={`${ratioClasses[photo.orientation]} ${toneClasses[photo.tone]} relative overflow-hidden rounded-md border border-border`}
      role="img"
    >
      <div className="absolute inset-4 border border-white/60" />
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 text-xs font-medium text-primary/70">
        <span>{photo.title}</span>
        {!compact ? <span>Image {photo.order}</span> : null}
      </div>
    </div>
  );
}
