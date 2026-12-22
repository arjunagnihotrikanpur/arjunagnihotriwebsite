import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { ContactLinks } from "@/components/ui/ContactLinks";
import { InquiryForm } from "@/components/sections/InquiryForm";
import { QuickContactForm } from "@/components/sections/QuickContactForm";
import { siteConfig, services } from "@/lib/site-config";

export const metadata: Metadata = {
  title: { absolute: "Get a Free Quote for Your Website or App | Arjun Agnihotri" },
  description:
    "Tell me about your website, app or software project. Get a fixed price in writing, usually within one business day. Kanpur, Delhi and all India.",
  alternates: { canonical: "/inquiry" },
};

export default async function InquiryPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  // ?service=android-app-development pre-selects that service in the form.
  const defaultService = services.find((s) => s.slug === service)?.name ?? "";

  return (
    <>
      <Breadcrumbs items={[{ name: "Contact", path: "/inquiry" }]} />
      <PageHeader
        eyebrow="Contact"
        title="Tell me about your project"
        description="Fill the form below. I will call or message you within one business day with next steps and a fixed price."
        cta={false}
      />

      <Container className="grid grid-cols-1 gap-12 py-14 sm:py-20 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Reveal>
            <InquiryForm defaultService={defaultService} />
          </Reveal>
        </div>

        <div className="space-y-6 lg:col-span-1">
          <Reveal delay={0.05}>
            <div className="card border-gold-dim p-6">
              <p className="font-display text-xl font-bold text-paper">Prefer a quick callback?</p>
              <p className="mb-4 mt-2 text-sm leading-relaxed text-muted">
                Leave only your name and number. No long form.
              </p>
              <QuickContactForm place="inquiry-page" />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card p-6">
              <p className="font-display text-xl font-bold text-paper">What happens next?</p>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-gold">
                <li>I reply within one business day.</li>
                <li>We have a free 20 to 30 minute call.</li>
                <li>You get a fixed price in writing. No pressure.</li>
              </ol>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="card p-6">
              <p className="font-display text-xl font-bold text-paper">Talk to me directly</p>
              <ContactLinks place="inquiry-direct" className="mt-4 flex-col !items-start" />
              <a href={`mailto:${siteConfig.email}`} className="mt-3 block break-all text-sm font-semibold text-paper hover:text-gold">
                {siteConfig.email}
              </a>
              <p className="mt-3 text-sm text-muted">
                {siteConfig.address.locality}, {siteConfig.address.region}. Hindi and English.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </>
  );
}
