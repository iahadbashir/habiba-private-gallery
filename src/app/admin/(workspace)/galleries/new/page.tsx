import Link from "next/link";
import { CreateGalleryForm } from "@/components/admin/gallery-form/create-gallery-form";
import { SectionCard } from "@/components/ui/section-card";

export default function NewGalleryPage() {
  return (
    <div className="space-y-6">
      <div>
        <Link
          className="text-sm font-medium text-accent hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          href="/admin"
        >
          Back to galleries
        </Link>
        <h1 className="mt-3 text-3xl font-semibold tracking-normal text-primary">
          Create gallery
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          Create an unpublished Supabase-backed draft. Publishing and private-link
          generation happen from the editor.
        </p>
      </div>

      <SectionCard
        description="No photos are uploaded in this sprint. Keep labels generic during development."
        title="Gallery details"
      >
        <CreateGalleryForm />
      </SectionCard>
    </div>
  );
}
