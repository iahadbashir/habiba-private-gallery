import { redirect } from "next/navigation";
import { ActionLink } from "@/components/ui/button";
import { LoginForm } from "@/components/admin/login-form";
import { getSafeRedirectPath, isAuthorizedAdmin } from "@/lib/auth";
import { getSupabaseConfigMessage, getSupabasePublicConfig } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const nextPath = getSafeRedirectPath(next ?? null);
  const isConfigured = Boolean(getSupabasePublicConfig());

  if (isConfigured) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (isAuthorizedAdmin(user)) {
      redirect("/admin");
    }
  }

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
        {!isConfigured ? (
          <div className="mt-6 rounded-md border border-[color:var(--warning-border)] bg-[color:var(--warning-surface)] p-4 text-sm leading-6 text-[color:var(--warning)]">
            {getSupabaseConfigMessage()}
          </div>
        ) : null}
        <LoginForm isConfigured={isConfigured} nextPath={nextPath} />
        <p className="mt-6 text-sm leading-6 text-muted">
          This area is for authorized administration only. There is no public
          signup, social login, or password recovery in this sprint.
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
