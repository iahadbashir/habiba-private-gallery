"use client";

import { useActionState } from "react";
import { signInAction, type LoginState } from "@/app/admin/login/actions";
import { Button } from "@/components/ui/button";
import { FormField, inputClasses } from "@/components/ui/form-field";

const initialState: LoginState = {};

export function LoginForm({
  nextPath,
  isConfigured,
}: {
  nextPath: string;
  isConfigured: boolean;
}) {
  const [state, formAction, isPending] = useActionState(
    signInAction,
    initialState,
  );

  return (
    <form action={formAction} className="mt-6 space-y-5">
      <input name="next" type="hidden" value={nextPath} />
      <FormField id="email" label="Email address">
        <input
          aria-describedby={
            state.fieldErrors?.email ? "email-error" : undefined
          }
          aria-invalid={Boolean(state.fieldErrors?.email)}
          autoComplete="email"
          className={inputClasses}
          id="email"
          name="email"
          placeholder="administrator@example.com"
          type="email"
        />
        {state.fieldErrors?.email ? (
          <p className="text-sm text-[color:var(--danger)]" id="email-error">
            {state.fieldErrors.email[0]}
          </p>
        ) : null}
      </FormField>
      <FormField id="password" label="Password">
        <input
          aria-describedby={
            state.fieldErrors?.password ? "password-error" : undefined
          }
          aria-invalid={Boolean(state.fieldErrors?.password)}
          autoComplete="current-password"
          className={inputClasses}
          id="password"
          name="password"
          type="password"
        />
        {state.fieldErrors?.password ? (
          <p className="text-sm text-[color:var(--danger)]" id="password-error">
            {state.fieldErrors.password[0]}
          </p>
        ) : null}
      </FormField>
      {state.message ? (
        <p
          aria-live="polite"
          className="rounded-md border border-[color:var(--danger-border)] bg-[color:var(--danger-surface)] p-3 text-sm leading-6 text-[color:var(--danger)]"
        >
          {state.message}
        </p>
      ) : null}
      <Button disabled={!isConfigured || isPending} type="submit" variant="primary">
        {isPending ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  );
}
