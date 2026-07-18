"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import {
  publishGalleryAction,
  rotateGalleryLinkAction,
  type GalleryActionState,
} from "@/actions/galleries";
import { ActionFeedback } from "@/components/admin/action-feedback";
import { CopyPrivateLink } from "@/components/admin/copy-private-link";
import { Button } from "@/components/ui/button";
import { expiryChoices } from "@/lib/galleries/validation";
import type { AdminGallery } from "@/types/gallery";

const initialState: GalleryActionState = {};

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();

  return (
    <Button disabled={pending} type="submit" variant="primary">
      {pending ? "Working..." : label}
    </Button>
  );
}

function ExpiryChoices({ namePrefix }: { namePrefix: string }) {
  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-medium text-primary">Expiry after publishing</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {expiryChoices.map((option) => (
          <label
            className="flex min-h-11 items-center gap-3 rounded-md border border-border bg-surface px-3 py-2 text-sm text-primary"
            key={`${namePrefix}-${option.value}`}
          >
            <input
              defaultChecked={option.value === "30-days"}
              name="expiryChoice"
              type="radio"
              value={option.value}
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function AccessControls({ gallery }: { gallery: AdminGallery }) {
  const publishAction = publishGalleryAction.bind(null, gallery.id);
  const rotateAction = rotateGalleryLinkAction.bind(null, gallery.id);
  const [publishState, publishFormAction] = useActionState(
    publishAction,
    initialState,
  );
  const [rotateState, rotateFormAction] = useActionState(rotateAction, initialState);
  const canPublish =
    gallery.status !== "archived" && gallery.effectiveStatus !== "active";
  const canRotate = gallery.status === "active";

  return (
    <div className="space-y-5">
      <div className="rounded-md border border-border bg-muted-surface p-4 text-sm leading-6 text-muted">
        Private links are generated server-side and only a SHA-256 hash is stored.
        A generated link is shown once after publishing or rotating.
      </div>

      {canPublish ? (
        <form action={publishFormAction} className="space-y-4">
          <ExpiryChoices namePrefix="publish" />
          <SubmitButton label="Publish and generate private link" />
          <ActionFeedback state={publishState} />
          {publishState.privateUrl ? (
            <CopyPrivateLink privateUrl={publishState.privateUrl} />
          ) : null}
        </form>
      ) : null}

      {canRotate ? (
        <form action={rotateFormAction} className="space-y-4">
          <ExpiryChoices namePrefix="rotate" />
          <SubmitButton label="Rotate private link" />
          <ActionFeedback state={rotateState} />
          {rotateState.privateUrl ? (
            <CopyPrivateLink privateUrl={rotateState.privateUrl} />
          ) : null}
        </form>
      ) : null}

      {!canPublish && !canRotate ? (
        <p className="text-sm leading-6 text-muted">
          Archived galleries cannot generate private links. Restore this gallery to
          draft before publishing again.
        </p>
      ) : null}
    </div>
  );
}
