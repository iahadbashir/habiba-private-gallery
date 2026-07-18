"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import {
  archiveGalleryAction,
  deleteGalleryAction,
  restoreGalleryToDraftAction,
  revokeGalleryAction,
  type GalleryActionState,
} from "@/actions/galleries";
import { ActionFeedback } from "@/components/admin/action-feedback";
import { Button } from "@/components/ui/button";
import type { AdminGallery } from "@/types/gallery";

const initialState: GalleryActionState = {};

function SubmitButton({
  children,
  variant = "secondary",
}: {
  children: string;
  variant?: "secondary" | "danger";
}) {
  const { pending } = useFormStatus();

  return (
    <Button disabled={pending} type="submit" variant={variant}>
      {pending ? "Working..." : children}
    </Button>
  );
}

function ActionForm({
  action,
  buttonLabel,
  variant,
}: {
  action: (
    previousState: GalleryActionState,
    formData: FormData,
  ) => Promise<GalleryActionState>;
  buttonLabel: string;
  variant?: "secondary" | "danger";
}) {
  const [state, formAction] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-3">
      <SubmitButton variant={variant}>{buttonLabel}</SubmitButton>
      <ActionFeedback state={state} />
    </form>
  );
}

export function DangerActions({ gallery }: { gallery: AdminGallery }) {
  const revokeAction = revokeGalleryAction.bind(null, gallery.id);
  const archiveAction = archiveGalleryAction.bind(null, gallery.id);
  const restoreAction = restoreGalleryToDraftAction.bind(null, gallery.id);
  const deleteAction = deleteGalleryAction.bind(null, gallery.id);
  const isArchived = gallery.status === "archived";

  return (
    <div className="space-y-5">
      <p className="text-sm leading-6 text-muted">
        Revoking closes access while keeping the token hash so the old private
        link can show the revoked state. Archiving removes the stored token hash.
        Deleting permanently removes the gallery record.
      </p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {!isArchived ? (
          <>
            <ActionForm
              action={revokeAction}
              buttonLabel="Revoke access"
              variant="danger"
            />
            <ActionForm
              action={archiveAction}
              buttonLabel="Archive gallery"
              variant="danger"
            />
          </>
        ) : (
          <ActionForm action={restoreAction} buttonLabel="Restore to draft" />
        )}
        <ActionForm action={deleteAction} buttonLabel="Delete gallery" variant="danger" />
      </div>
    </div>
  );
}
