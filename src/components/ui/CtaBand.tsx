import { Container } from "@/components/ui/Container";
import { QuickContactForm } from "@/components/sections/QuickContactForm";
import { ContactLinks } from "@/components/ui/ContactLinks";

// Bottom-of-page call to action. Rendered once in the root layout so that
// EVERY page ends with a way to contact (as the GOAL plan requires).
export function CtaBand() {
  return (
    <section aria-labelledby="cta-band-title" className="relative overflow-hidden border-t border-line bg-paper text-ink">
      <div className="toran opacity-80" aria-hidden="true" />
      <Container className="grid gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="hindi text-base font-semibold text-marigold">बात करते हैं?</p>
          <h2 id="cta-band-title" className="mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl text-balance">
            Tell me about your project. I will call you back with a fixed price.
          </h2>
          <p className="mt-4 max-w-lg text-base opacity-80">
            Free first call. No pressure. You talk directly to the developer who will build your website or app.
          </p>
          <div className="mt-6 [&_a]:!text-ink [&_a:hover]:!text-marigold [&_svg]:!text-marigold">
            <ContactLinks place="cta-band" />
          </div>
        </div>
        <div className="rounded-3xl bg-ink p-6 text-paper shadow-xl sm:p-8">
          <p className="font-display text-xl font-bold">Get a call back</p>
          <p className="mb-4 mt-1 text-sm text-muted">Leave your number. I usually reply within a few hours.</p>
          <QuickContactForm place="cta-band" />
        </div>
      </Container>
    </section>
  );
}
