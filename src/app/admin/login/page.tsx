import { ActionLink, Button } from "@/components/ui/button";
import { FormField, inputClasses } from "@/components/ui/form-field";
import { PrototypeForm } from "@/components/admin/prototype-form";

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-dvh items-center bg-page px-5 py-12 text-primary">
      <section className="mx-auto w-full max-w-md rounded-lg border border-border bg-surface p-6 shadow-sm sm:p-8">
        <p className="text-sm font-medium text-accent">Habiba Private Gallery</p>
        <h1 className="mt-5 text-3xl font-semibold tracking-normal">
          Private administration
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          Authorized administration area for preparing and managing private
          client galleries.
        </p>
        <div className="mt-6 rounded-md border border-border bg-muted-surface p-4 text-sm text-muted">
          Authentication will be connected in a later sprint.
        </div>
        <PrototypeForm>
          <div className="mt-6 space-y-5">
            <FormField id="email" label="Email address">
              <input
                autoComplete="email"
                className={inputClasses}
                id="email"
                name="email"
                placeholder="administrator@example.com"
                type="email"
              />
            </FormField>
            <FormField id="password" label="Password">
              <input
                autoComplete="current-password"
                className={inputClasses}
                id="password"
                name="password"
                type="password"
              />
            </FormField>
            <Button type="submit" variant="primary">
              Sign in
            </Button>
          </div>
        </PrototypeForm>
        <p className="mt-6 text-sm leading-6 text-muted">
          This area is for authorized administration only. No credentials are
          checked in this static prototype.
        </p>
        <div className="mt-5">
          <ActionLink href="/" variant="quiet">
            Return to project status
          </ActionLink>
        </div>
      </section>
    </main>
  );
}
