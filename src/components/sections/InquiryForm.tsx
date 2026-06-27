"use client";

import { useActionState, useEffect } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { submitInquiry, type InquiryFormState } from "@/app/actions/inquiry";
import { services, serviceAreas } from "@/lib/site-config";
import { pushDataLayerEvent } from "@/lib/analytics";

const budgetTiers = ["Under ₹50,000", "₹50,000 – ₹1,50,000", "₹1,50,000 – ₹5,00,000", "₹5,00,000+"];

const initialState: InquiryFormState = { status: "idle" };

export function InquiryForm() {
  const [state, formAction, isPending] = useActionState(submitInquiry, initialState);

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
      <div className="border border-gold-dim bg-surface p-10 text-center">
        <p className="font-display text-2xl font-bold text-paper">Got it.</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-7">
      {state.status === "error" && state.message && (
        <p className="border border-gold-dim bg-surface px-4 py-3 text-sm text-gold">
          {state.message}
        </p>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field label="Full Name" htmlFor="name" error={state.fieldErrors?.name}>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Your name"
            className={inputClass}
          />
        </Field>
        <Field label="Email" htmlFor="email" error={state.fieldErrors?.email}>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@business.com"
            className={inputClass}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field label="Phone (optional)" htmlFor="phone" error={state.fieldErrors?.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="98765 43210"
            className={inputClass}
          />
        </Field>
        <Field label="City" htmlFor="city" error={state.fieldErrors?.city}>
          <select id="city" name="city" defaultValue="" className={inputClass}>
            <option value="" disabled>
              Select your city
            </option>
            {serviceAreas.map((area) => (
              <option key={area.slug} value={area.city}>
                {area.city}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
        </Field>
      </div>

      <Field label="What do you need built?" htmlFor="service" error={state.fieldErrors?.service}>
        <select id="service" name="service" defaultValue="" className={inputClass}>
          <option value="" disabled>
            Select a service
          </option>
          {services.map((service) => (
            <option key={service.slug} value={service.name}>
              {service.name}
            </option>
          ))}
        </select>
      </Field>

      <fieldset>
        <legend className="mono-label text-muted">Project Budget</legend>
        {state.fieldErrors?.budget && (
          <p className="mt-1 text-xs text-gold">{state.fieldErrors.budget}</p>
        )}
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {budgetTiers.map((tier) => (
            <label key={tier} className="cursor-pointer">
              <input
                type="radio"
                name="budget"
                value={tier}
                className="peer sr-only"
                required
              />
              <span className="mono-label flex h-full items-center justify-center border border-line px-3 py-3.5 text-center text-paper transition-colors peer-checked:border-gold peer-checked:text-gold peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-gold">
                {tier}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field
        label="Project Details"
        htmlFor="details"
        error={state.fieldErrors?.details}
      >
        <textarea
          id="details"
          name="details"
          rows={5}
          placeholder="Briefly describe what you're trying to build and any deadlines you're working with..."
          className={inputClass}
        />
      </Field>

      <button
        type="submit"
        disabled={isPending}
        className="mono-label inline-flex w-full items-center justify-center gap-2 bg-gold px-6 py-4 text-ink transition-colors hover:bg-gold-bright disabled:opacity-60 sm:w-auto"
      >
        {isPending ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Sending
          </>
        ) : (
          <>
            Submit Inquiry <ArrowRight className="size-4" />
          </>
        )}
      </button>
    </form>
  );
}

const inputClass =
  "w-full border border-line bg-ink px-4 py-3.5 text-sm text-paper placeholder:text-muted-dim focus:border-gold focus:outline-none";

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
      <label htmlFor={htmlFor} className="mono-label text-muted">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error && <p className="mt-1.5 text-xs text-gold">{error}</p>}
    </div>
  );
}
