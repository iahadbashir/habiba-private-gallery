import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

export function AdminShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-page text-primary">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Link
              className="text-base font-semibold tracking-normal text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
              href="/admin"
            >
              Habiba Private Gallery
            </Link>
            <p className="mt-1 text-sm text-muted">Static admin prototype</p>
          </div>
          <nav aria-label="Admin navigation" className="flex flex-wrap gap-2">
            <Link
              className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-medium text-primary hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              href="/admin"
            >
              Galleries
            </Link>
            <span className="min-h-11 rounded-md border border-border px-4 py-2 text-sm text-muted">
              Administrator
            </span>
            <Button disabled>Sign out unavailable</Button>
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-5 py-6 sm:px-6 lg:py-8">
        {children}
      </main>
    </div>
  );
}
