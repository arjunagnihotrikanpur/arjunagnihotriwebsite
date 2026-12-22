"use client";

import { useActionState, useEffect, useState } from "react";
import { ArrowRight, Loader2, CheckCircle2 } from "lucide-react";
import { submitQuickContact, type QuickContactState } from "@/app/actions/inquiry";
import { pushDataLayerEvent, getLeadSource } from "@/lib/analytics";
import { ContactLinks } from "@/components/ui/ContactLinks";

const initialState: QuickContactState = { status: "idle" };

const input =
  "w-full rounded-xl border border-line-strong bg-surface px-4 py-3.5 text-base text-paper placeholder:text-muted-dim focus:border-gold focus:outline-none";

// Tiny 2-field form (name + phone). Used in page tops, landing pages and the
// bottom CTA band. `place` tells Google Tag Manager where it was submitted.
export function QuickContactForm({
  place = "page",
  buttonLabel = "Call Me Back",
}: {
  place?: string;
  buttonLabel?: string;
}) {
  const [state, formAction, isPending] = useActionState(submitQuickContact, initialState);
  const [source, setSource] = useState("");

  useEffect(() => {
    // Reads the page address (client-only) once on mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSource(getLeadSource());
  }, []);

  useEffect(() => {
    if (state.status === "success") {
      pushDataLayerEvent("generate_lead", { lead_type: "quick_contact", place });
    }
  }, [state.status, place]);

  if (state.status === "success") {
    return (
      <div className="rounded-2xl border border-data-blue/40 bg-surface p-6 text-center">
        <CheckCircle2 className="mx-auto size-8 text-data-blue" aria-hidden="true" />
        <p className="mt-3 font-display text-xl font-bold text-paper">Thank you!</p>
        <p className="mt-2 text-sm text-muted">{state.message}</p>
        <ContactLinks place={`${place}-thanks`} className="mt-4 justify-center" />
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-3" noValidate>
      <input type="hidden" name="source" value={source} />
      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-xl border border-gold bg-surface px-4 py-3 text-sm text-gold">
          {state.message}
        </p>
      )}
      <div>
        <label htmlFor={`qc-name-${place}`} className="sr-only">
          Your name
        </label>
        <input
          id={`qc-name-${place}`}
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          className={input}
        />
        {state.fieldErrors?.name && <p className="mt-1 text-xs text-gold">{state.fieldErrors.name}</p>}
      </div>
      <div>
        <label htmlFor={`qc-phone-${place}`} className="sr-only">
          Mobile number
        </label>
        <input
          id={`qc-phone-${place}`}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="Mobile number"
          className={input}
        />
        {state.fieldErrors?.phone && <p className="mt-1 text-xs text-gold">{state.fieldErrors.phone}</p>}
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-base font-semibold text-on-gold transition-colors hover:bg-gold-bright disabled:opacity-60"
      >
        {isPending ? (
          <Loader2 className="size-4 animate-spin" aria-label="Sending" />
        ) : (
          <>
            {buttonLabel} <ArrowRight className="size-4" aria-hidden="true" />
          </>
        )}
      </button>
      <p className="text-center text-xs text-muted">Free call. No spam. Hindi or English.</p>
    </form>
  );
}
