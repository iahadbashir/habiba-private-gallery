"use client";

import type { FormEvent, ReactNode } from "react";

export function PrototypeForm({ children }: { children: ReactNode }) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      {children}
    </form>
  );
}
