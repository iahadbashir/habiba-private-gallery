"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import {
  updateGalleryAction,
  type GalleryActionState,
} from "@/actions/galleries";
import { ActionFeedback } from "@/components/admin/action-feedback";
import { Button } from "@/components/ui/button";
import { FormField, inputClasses } from "@/components/ui/form-field";
import {
  expiryChoices,
  getExpiryChoiceFromExpiresAt,
} from "@/lib/galleries/validation";
import type { AdminGallery } from "@/types/gallery";

const initialState: GalleryActionState = {};

function SubmitButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();

  return (
    <Button disabled={disabled || pending} type="submit" variant="primary">
      {pending ? "Saving..." : "Save details"}
    </Button>
  );
}

function FieldError({ errors }: { errors?: string[] }) {
  return errors?.length ? (
    <p className="text-sm text-[color:var(--danger)]">{errors[0]}</p>
  ) : null;
}

export function GalleryMetadataForm({ gallery }: { gallery: AdminGallery }) {
  const action = updateGalleryAction.bind(null, gallery.id);
  const [state, formAction] = useActionState(action, initialState);
  const isArchived = gallery.status === "archived";
  const showExpiry = gallery.status === "active";

  return (
    <form action={formAction} className="space-y-5">
      <ActionFeedback state={state} />
      <div className="grid gap-5 md:grid-cols-2">
        <FormField id="edit-title" label="Title">
          <input
            className={inputClasses}
            defaultValue={gallery.title}
            disabled={isArchived}
            id="edit-title"
            name="title"
            type="text"
          />
          <FieldError errors={state.fieldErrors?.title} />
        </FormField>
        <FormField id="edit-client" label="Client label">
          <input
            className={inputClasses}
            defaultValue={gallery.clientLabel ?? ""}
            disabled={isArchived}
            id="edit-client"
            name="clientLabel"
            type="text"
          />
          <FieldError errors={state.fieldErrors?.clientLabel} />
        </FormField>
        <FormField id="edit-event-type" label="Event type">
          <input
            className={inputClasses}
            defaultValue={gallery.eventType ?? ""}
            disabled={isArchived}
            id="edit-event-type"
            name="eventType"
            type="text"
          />
          <FieldError errors={state.fieldErrors?.eventType} />
        </FormField>
        <FormField id="edit-event-date" label="Event date">
          <input
            className={inputClasses}
            defaultValue={gallery.eventDate ?? ""}
            disabled={isArchived}
            id="edit-event-date"
            name="eventDate"
            type="date"
          />
          <FieldError errors={state.fieldErrors?.eventDate} />
        </FormField>
        <div className="md:col-span-2">
          <FormField id="edit-introduction" label="Introduction message">
            <textarea
              className={`${inputClasses} min-h-28 resize-y`}
              defaultValue={gallery.introMessage ?? ""}
              disabled={isArchived}
              id="edit-introduction"
              name="introMessage"
            />
            <FieldError errors={state.fieldErrors?.introMessage} />
          </FormField>
        </div>
      </div>

      {showExpiry ? (
        <fieldset className="space-y-3">
          <legend className="text-sm font-medium text-primary">Expiry</legend>
          <p className="text-sm leading-6 text-muted">
            Changing expiry affects future private-link access.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {expiryChoices.map((option) => (
              <label
                className="flex min-h-11 items-center gap-3 rounded-md border border-border bg-surface px-3 py-2 text-sm text-primary"
                key={option.value}
              >
                <input
                  defaultChecked={
                    option.value === getExpiryChoiceFromExpiresAt(gallery.expiresAt)
                  }
                  name="expiryChoice"
                  type="radio"
                  value={option.value}
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <input name="expiryChoice" type="hidden" value="none" />
      )}

      <SubmitButton disabled={isArchived} />
    </form>
  );
}
