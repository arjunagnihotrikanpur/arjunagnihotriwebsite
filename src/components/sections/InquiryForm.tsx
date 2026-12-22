"use client";

import { useActionState, useEffect, useState } from "react";
import { ArrowRight, Loader2, CheckCircle2 } from "lucide-react";
import { submitInquiry, type InquiryFormState } from "@/app/actions/inquiry";
import { services, serviceAreas } from "@/lib/site-config";
import { pushDataLayerEvent, getLeadSource } from "@/lib/analytics";
import { ContactLinks } from "@/components/ui/ContactLinks";

const budgetTiers = ["Under ₹50,000", "₹50,000 – ₹1,50,000", "₹1,50,000 – ₹5,00,000", "₹5,00,000+"];

const initialState: InquiryFormState = { status: "idle" };

export function InquiryForm({ defaultService = "" }: { defaultService?: string }) {
  const [state, formAction, isPending] = useActionState(submitInquiry, initialState);
  const [source, setSource] = useState("");

  useEffect(() => {
    // Reads the page address (client-only) once on mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSource(getLeadSource());
  }, []);

  useEffect(() => {
    if (state.status === "success") {
      // Non-identifying event only — no name/email/phone in the dataLayer.
      // Point a Google Ads conversion tag and the Meta Pixel "Lead" tag at
      // this event in GTM (see README.md).
      pushDataLayerEvent("generate_lead", { lead_type: "full_form" });
    }
  }, [state.status]);

  if (state.status === "success") {
    return (
      <div className="rounded-2xl border border-data-blue/40 bg-surface p-10 text-center">
        <CheckCircle2 className="mx-auto size-10 text-data-blue" aria-hidden="true" />
        <p className="mt-4 font-display text-2xl font-bold text-paper">Thank you!</p>
        <p className="mt-3 text-base leading-relaxed text-muted">{state.message}</p>
        <p className="mt-5 text-sm text-muted">In a hurry? Talk to me now:</p>
        <ContactLinks place="inquiry-thanks" className="mt-2 justify-center" />
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-7" noValidate>
      <input type="hidden" name="source" value={source} />
      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-xl border border-gold bg-surface px-4 py-3 text-sm text-gold">
          {state.message}
        </p>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field label="Your name" htmlFor="name" error={state.fieldErrors?.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Full name"
            className={inputClass}
          />
        </Field>
        <Field label="Email" htmlFor="email" error={state.fieldErrors?.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@business.com"
            className={inputClass}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field label="Mobile number (optional)" htmlFor="phone" error={state.fieldErrors?.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="98765 43210"
            className={inputClass}
          />
        </Field>
        <Field label="Your city" htmlFor="city" error={state.fieldErrors?.city}>
          <select id="city" name="city" defaultValue="" className={inputClass}>
            <option value="" disabled>
              Select your city
            </option>
            {serviceAreas.map((area) => (
              <option key={area.slug} value={area.city}>
                {area.city}
              </option>
            ))}
            <option value="Other">Other city</option>
          </select>
        </Field>
      </div>

      <Field label="What do you need?" htmlFor="service" error={state.fieldErrors?.service}>
        <select id="service" name="service" defaultValue={defaultService} className={inputClass}>
          <option value="" disabled>
            Select a service
          </option>
          {services.map((service) => (
            <option key={service.slug} value={service.name}>
              {service.name}
            </option>
          ))}
          <option value="Not sure yet">Not sure yet — please guide me</option>
        </select>
      </Field>

      <fieldset>
        <legend className="text-sm font-semibold text-paper">Your budget</legend>
        {state.fieldErrors?.budget && (
          <p className="mt-1 text-xs text-gold">{state.fieldErrors.budget}</p>
        )}
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {budgetTiers.map((tier) => (
            <label key={tier} className="cursor-pointer">
              <input type="radio" name="budget" value={tier} className="peer sr-only" required />
              <span className="flex h-full items-center justify-center rounded-xl border border-line-strong bg-surface px-3 py-3.5 text-center text-sm font-semibold text-paper transition-colors peer-checked:border-gold peer-checked:bg-gold peer-checked:text-on-gold peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-gold">
                {tier}
              </span>
            </label>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted">Not sure? Pick the closest one. I will give you a fixed quote.</p>
      </fieldset>

      <Field label="Tell me about your project" htmlFor="details" error={state.fieldErrors?.details}>
        <textarea
          id="details"
          name="details"
          rows={5}
          placeholder="Example: I run a clinic in Kanpur. I need a website with appointment form..."
          className={inputClass}
        />
      </Field>

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 text-base font-semibold text-on-gold transition-colors hover:bg-gold-bright disabled:opacity-60 sm:w-auto"
      >
        {isPending ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Sending...
          </>
        ) : (
          <>
            Send My Enquiry <ArrowRight className="size-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}

const inputClass =
  "w-full rounded-xl border border-line-strong bg-surface px-4 py-3.5 text-base text-paper placeholder:text-muted-dim focus:border-gold focus:outline-none";

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="text-sm font-semibold text-paper">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error && <p className="mt-1.5 text-xs text-gold">{error}</p>}
    </div>
  );
}
