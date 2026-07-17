import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FormField, inputClasses } from "@/components/ui/form-field";
import { SectionCard } from "@/components/ui/section-card";
import { PrototypeForm } from "@/components/admin/prototype-form";

const expiryOptions = [
  "7 days",
  "30 days",
  "90 days",
  "No automatic expiry",
];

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
          Static form preview for creating a private client gallery. No data is
          saved in this sprint.
        </p>
      </div>

      <SectionCard
        description="The private link will be generated after creation in a later sprint."
        title="Gallery details"
      >
        <PrototypeForm>
          <FormField id="title" label="Gallery title">
            <input
              className={inputClasses}
              id="title"
              name="title"
              placeholder="Sample Bridal Gallery"
              type="text"
            />
          </FormField>
          <FormField
            helper="Use labels such as Client 01 during development. Do not enter real client information."
            id="client-label"
            label="Client label (optional)"
          >
            <input
              className={inputClasses}
              id="client-label"
              name="client-label"
              placeholder="Client 01"
              type="text"
            />
          </FormField>
          <FormField id="event-type" label="Event type">
            <input
              className={inputClasses}
              id="event-type"
              name="event-type"
              placeholder="Bridal"
              type="text"
            />
          </FormField>
          <FormField id="event-date" label="Event date (optional)">
            <input
              className={inputClasses}
              id="event-date"
              name="event-date"
              type="date"
            />
          </FormField>
          <FormField id="introduction" label="Introduction message (optional)">
            <textarea
              className={`${inputClasses} min-h-28 resize-y`}
              id="introduction"
              name="introduction"
              placeholder="A short private note for the gallery opening."
            />
          </FormField>
          <fieldset className="space-y-3">
            <legend className="text-sm font-medium text-primary">Expiry choice</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {expiryOptions.map((option) => (
                <label
                  className="flex min-h-11 items-center gap-3 rounded-md border border-border bg-surface px-3 py-2 text-sm text-primary"
                  key={option}
                >
                  <input name="expiry" type="radio" value={option} />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="rounded-md border border-border bg-muted-surface p-4">
            <h2 className="text-sm font-semibold text-primary">
              Access mode: one approved device
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              The first approved device will receive access in a later sprint.
              This MVP access mode is fixed, not configurable.
            </p>
          </div>
          <div className="rounded-md border border-border bg-muted-surface p-4 text-sm leading-6 text-muted">
            Create draft keeps the gallery unpublished. Publishing, private-link
            generation, and device approval are not connected yet. Screenshots
            cannot be completely prevented.
          </div>
          <div className="flex flex-wrap gap-3">
            <Button type="submit" variant="primary">
              Create draft
            </Button>
            <Link
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-border px-4 py-2 text-sm font-medium text-primary hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              href="/admin"
            >
              Cancel
            </Link>
          </div>
          <p className="text-sm text-muted">
            Static prototype only: this form prevents real submission and does
            not save data.
          </p>
        </PrototypeForm>
      </SectionCard>
    </div>
  );
}
