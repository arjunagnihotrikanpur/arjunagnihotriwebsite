"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Container } from "@/components/ui/Container";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setIsPending(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        setError(body.error ?? "Sign-in failed.");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Something went wrong. Check your connection and try again.");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <Container className="flex min-h-[60vh] items-center justify-center py-20">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm border border-line bg-surface p-8"
      >
        <p className="mono-label text-gold">Admin Access</p>
        <h1 className="mt-3 font-display text-2xl font-bold text-paper">Sign In</h1>

        {error && (
          <p className="mt-4 border border-gold-dim px-3 py-2 text-sm text-gold">{error}</p>
        )}

        <div className="mt-6">
          <label htmlFor="password" className="mono-label text-muted">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            autoFocus
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 w-full border border-line bg-ink px-4 py-3 text-sm text-paper focus:border-gold focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="mono-label mt-7 inline-flex w-full items-center justify-center gap-2 bg-gold px-6 py-3.5 text-ink transition-colors hover:bg-gold-bright disabled:opacity-60"
        >
          {isPending ? <Loader2 className="size-4 animate-spin" /> : "Sign In"}
        </button>
      </form>
    </Container>
  );
}
