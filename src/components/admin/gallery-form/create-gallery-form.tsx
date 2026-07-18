"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { createGalleryAction, type GalleryActionState } from "@/actions/galleries";
import { ActionFeedback } from "@/components/admin/action-feedback";
import { Button } from "@/components/ui/button";
import { FormField, inputClasses } from "@/components/ui/form-field";

const initialState: GalleryActionState = {};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button disabled={pending} type="submit" variant="primary">
      {pending ? "Creating..." : "Create draft"}
    </Button>
  );
}

function FieldError({ errors }: { errors?: string[] }) {
  return errors?.length ? (
    <p className="text-sm text-[color:var(--danger)]">{errors[0]}</p>
  ) : null;
}

export function CreateGalleryForm() {
  const [state, formAction] = useActionState(createGalleryAction, initialState);

  return (
    <form action={formAction} className="space-y-5">
      <ActionFeedback state={state} />
      <FormField id="title" label="Gallery title">
        <input
          className={inputClasses}
          id="title"
          name="title"
          placeholder="Client preview gallery"
          type="text"
        />
        <FieldError errors={state.fieldErrors?.title} />
      </FormField>
      <FormField
        helper="Use labels such as Client 01 during development. Do not enter real client information."
        id="client-label"
        label="Client label (optional)"
      >
        <input
          className={inputClasses}
          id="client-label"
          name="clientLabel"
          placeholder="Client 01"
          type="text"
        />
        <FieldError errors={state.fieldErrors?.clientLabel} />
      </FormField>
      <FormField id="event-type" label="Event type">
        <input
          className={inputClasses}
          id="event-type"
          name="eventType"
          placeholder="Bridal"
          type="text"
        />
        <FieldError errors={state.fieldErrors?.eventType} />
      </FormField>
      <FormField id="event-date" label="Event date (optional)">
        <input className={inputClasses} id="event-date" name="eventDate" type="date" />
        <FieldError errors={state.fieldErrors?.eventDate} />
      </FormField>
      <FormField id="introduction" label="Introduction message (optional)">
        <textarea
          className={`${inputClasses} min-h-28 resize-y`}
          id="introduction"
          name="introMessage"
          placeholder="A short private note for the gallery opening."
        />
        <FieldError errors={state.fieldErrors?.introMessage} />
      </FormField>
      <input name="expiryChoice" type="hidden" value="none" />
      <div className="rounded-md border border-border bg-muted-surface p-4 text-sm leading-6 text-muted">
        This creates an unpublished draft. Choose expiry when publishing from the
        editor. Screenshots cannot be completely prevented.
      </div>
      <div className="flex flex-wrap gap-3">
        <SubmitButton />
        <Link
          className="inline-flex min-h-11 items-center justify-center rounded-md border border-border px-4 py-2 text-sm font-medium text-primary hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          href="/admin"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
