import type { User } from "@supabase/supabase-js";
import { getConfiguredAdminEmail } from "@/lib/env";

export function isAuthorizedAdmin(user: User | null): boolean {
  if (!user) {
    return false;
  }

  const adminEmail = getConfiguredAdminEmail();

  if (!adminEmail) {
    return true;
  }

  return user.email?.trim().toLowerCase() === adminEmail;
}

export function getSafeRedirectPath(value: FormDataEntryValue | string | null): string {
  if (typeof value !== "string" || !value.startsWith("/")) {
    return "/admin";
  }

  if (value.startsWith("//")) {
    return "/admin";
  }

  try {
    const parsed = new URL(value, "http://internal.local");

    if (parsed.origin !== "http://internal.local") {
      return "/admin";
    }

    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return "/admin";
  }
}
