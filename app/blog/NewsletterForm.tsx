"use client";

import { useState } from "react";
import { Button } from "@/components/ui";

interface NewsletterFormProps {
  placeholder: string;
  ctaLabel: string;
  disclaimer: string;
}

export function NewsletterForm({ placeholder, ctaLabel, disclaimer }: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.includes("@")) return;
    setStatus("submitting");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p className="text-[var(--color-gold)] font-medium text-sm">
        You&apos;re subscribed! Check your inbox to confirm.
      </p>
    );
  }

  return (
    <div className="w-full max-w-sm">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={placeholder}
          required
          aria-label="Email address"
          className="flex-1 h-11 px-4 rounded-[var(--radius-button)] bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] text-[var(--color-text-body)] placeholder:text-[var(--color-text-muted)] text-sm focus:outline-none focus:border-[var(--color-gold)]/60 transition-colors"
        />
        <Button
          type="submit"
          variant="primary"
          size="md"
          loading={status === "submitting"}
        >
          {ctaLabel}
        </Button>
      </form>
      {status === "error" && (
        <p className="mt-2 text-xs text-red-400">Something went wrong. Please try again.</p>
      )}
      <p className="mt-3 text-xs text-[var(--color-text-muted)]">{disclaimer}</p>
    </div>
  );
}
