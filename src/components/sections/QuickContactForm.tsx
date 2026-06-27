"use client";

import { useActionState, useEffect } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { submitQuickContact, type QuickContactState } from "@/app/actions/inquiry";
import { pushDataLayerEvent } from "@/lib/analytics";

const initialState: QuickContactState = { status: "idle" };

export function QuickContactForm() {
  const [state, formAction, isPending] = useActionState(submitQuickContact, initialState);

  useEffect(() => {
    if (state.status === "success") {
      pushDataLayerEvent("generate_lead", { lead_type: "quick_contact" });
    }
  }, [state.status]);

  if (state.status === "success") {
    return (
      <div className="border border-gold-dim bg-surface p-6 text-center">
        <p className="font-display text-lg font-bold text-paper">Got it.</p>
        <p className="mt-2 text-sm text-muted">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-3">
      {state.status === "error" && state.message && (
        <p className="border border-gold-dim bg-ink px-3 py-2 text-xs text-gold">
          {state.message}
        </p>
      )}
      <div>
        <input
          name="name"
          type="text"
          placeholder="Your name"
          aria-label="Your name"
          className="w-full border border-line bg-ink px-3.5 py-3 text-sm text-paper placeholder:text-muted-dim focus:border-gold focus:outline-none"
        />
        {state.fieldErrors?.name && (
          <p className="mt-1 text-xs text-gold">{state.fieldErrors.name}</p>
        )}
      </div>
      <div>
        <input
          name="phone"
          type="tel"
          placeholder="Phone number"
          aria-label="Phone number"
          className="w-full border border-line bg-ink px-3.5 py-3 text-sm text-paper placeholder:text-muted-dim focus:border-gold focus:outline-none"
        />
        {state.fieldErrors?.phone && (
          <p className="mt-1 text-xs text-gold">{state.fieldErrors.phone}</p>
        )}
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="mono-label inline-flex w-full items-center justify-center gap-2 bg-gold px-5 py-3 text-ink transition-colors hover:bg-gold-bright disabled:opacity-60"
      >
        {isPending ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <>
            Request a Callback <ArrowRight className="size-3.5" />
          </>
        )}
      </button>
    </form>
  );
}
