"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { isAuthorizedAdmin, getSafeRedirectPath } from "@/lib/auth";
import { getSupabaseConfigMessage } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

export type LoginState = {
  fieldErrors?: {
    email?: string[];
    password?: string[];
  };
  message?: string;
};

const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(1, "Enter your password."),
  next: z.string().optional(),
});

export async function signInAction(
  _previousState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    next: formData.get("next") ?? undefined,
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: "Check the highlighted fields and try again.",
    };
  }

  let supabase;

  try {
    supabase = await createClient();
  } catch {
    return {
      message: getSupabaseConfigMessage(),
    };
  }

  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error) {
    return {
      message: "The email or password could not be verified.",
    };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!isAuthorizedAdmin(user)) {
    await supabase.auth.signOut();

    return {
      message: "The email or password could not be verified.",
    };
  }

  redirect(getSafeRedirectPath(parsed.data.next ?? null));
}
