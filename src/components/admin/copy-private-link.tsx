"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { inputClasses } from "@/components/ui/form-field";

export function CopyPrivateLink({ privateUrl }: { privateUrl: string }) {
  const [message, setMessage] = useState("Copy link");

  async function copyLink() {
    const absoluteUrl = new URL(privateUrl, window.location.origin).toString();

    try {
      await navigator.clipboard.writeText(absoluteUrl);
      setMessage("Copied");
    } catch {
      setMessage("Copy failed");
    }
  }

  return (
    <div className="space-y-3 rounded-md border border-[color:var(--warning-border)] bg-[color:var(--warning-surface)] p-4">
      <p className="text-sm font-medium text-[color:var(--warning)]">
        Copy this private link now. The original link cannot be recovered later.
      </p>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input className={inputClasses} readOnly value={privateUrl} />
        <Button type="button" variant="primary" onClick={copyLink}>
          {message}
        </Button>
      </div>
    </div>
  );
}
