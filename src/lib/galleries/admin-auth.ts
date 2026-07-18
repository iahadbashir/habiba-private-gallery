import { redirect } from "next/navigation";
import { isAuthorizedAdmin } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export async function requireAdminUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!isAuthorizedAdmin(user)) {
    redirect("/admin/login");
  }

  return user;
}
