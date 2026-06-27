import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { InquiryForm } from "@/components/sections/InquiryForm";
import { QuickContactForm } from "@/components/sections/QuickContactForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Start a Project — Get a Quote",
  description:
    "Tell us about your web, app, or AI project. Get a fixed-scope quote from Arjun Agnihotri, serving Kanpur, Lucknow, and Delhi.",
  alternates: { canonical: "/inquiry" },
};

export default function InquiryPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Inquiry", path: "/inquiry" }]} />
      <PageHeader
        eyebrow="Start a Project"
        title="Tell us what you're building."
        description="Share a few details below and you'll hear back within one business day with next steps and a realistic timeline."
      />

      <Container className="grid grid-cols-1 gap-12 py-16 sm:py-20 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Reveal>
            <InquiryForm />
          </Reveal>
        </div>

        <div className="space-y-6 lg:col-span-1">
          <Reveal delay={0.05}>
            <div className="border border-gold-dim bg-surface p-7">
              <p className="mono-label text-gold">Prefer a Quick Callback?</p>
              <p className="mt-3 mb-4 text-sm leading-relaxed text-muted">
                Leave your name and number — no need to fill out the full form.
              </p>
              <QuickContactForm />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border border-line bg-surface p-7">
              <p className="mono-label text-gold">How It Works</p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                We reply to every inquiry within one business day. If it’s a fit,
                we’ll set up a short call to scope the project before sending a
                fixed quote — no pressure, no obligation.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="border border-line bg-surface p-7">
              <p className="mono-label text-gold">Direct Contact</p>
              <div className="mt-4 space-y-3 text-sm">
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="block text-paper hover:text-gold transition-colors"
                >
                  {siteConfig.phoneDisplay}
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="block break-all text-paper hover:text-gold transition-colors"
                >
                  {siteConfig.email}
                </a>
                <p className="text-muted">
                  {siteConfig.address.locality}, {siteConfig.address.region}, India
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </>
  );
}
