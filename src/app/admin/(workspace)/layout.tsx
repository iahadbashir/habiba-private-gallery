import { AdminShell } from "@/components/admin/admin-shell";
import { isAuthorizedAdmin } from "@/lib/auth";
import { getSupabasePublicConfig } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

export default async function AdminWorkspaceLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let administratorEmail: string | null = null;

  if (getSupabasePublicConfig()) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (isAuthorizedAdmin(user)) {
      administratorEmail = user?.email ?? null;
    }
  }

  return <AdminShell administratorEmail={administratorEmail}>{children}</AdminShell>;
}
