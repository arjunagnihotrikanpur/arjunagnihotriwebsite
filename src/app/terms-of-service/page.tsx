import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Service",
  robots: { index: false, follow: true },
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsOfServicePage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms of Service" />
      <Container className="max-w-2xl space-y-6 py-16 text-sm leading-relaxed text-muted sm:py-20">
        <p className="border border-gold-dim bg-surface p-4 text-xs text-gold">
          Placeholder content — have this reviewed by a lawyer before publishing, and
          replace it with terms that reflect your actual contracts, payment terms, and
          deliverable scope once you’re taking on paid client work through this site.
        </p>

        <p>Last updated: {new Date().toLocaleDateString("en-IN")}</p>

        <h2 className="font-display text-xl font-bold text-paper">Services</h2>
        <p>
          {siteConfig.brand} provides web development, app development, custom
          software, AI automation, and SEO services. Specific project scope, timeline,
          and pricing are agreed upon separately for each engagement before work begins.
        </p>

        <h2 className="font-display text-xl font-bold text-paper">Website Use</h2>
        <p>
          This website is provided for informational purposes. While we aim to keep
          information accurate and current, we make no warranties about completeness
          or accuracy of content on this site.
        </p>

        <h2 className="font-display text-xl font-bold text-paper">Intellectual Property</h2>
        <p>
          All content on this website, including text, graphics, and code, is the
          property of {siteConfig.brand} unless otherwise noted, and may not be
          reproduced without permission.
        </p>

        <h2 className="font-display text-xl font-bold text-paper">Limitation of Liability</h2>
        <p>
          {siteConfig.brand} is not liable for any indirect or consequential damages
          arising from use of this website. Liability for delivered project work is
          governed separately by the agreement signed for that engagement.
        </p>

        <h2 className="font-display text-xl font-bold text-paper">Contact</h2>
        <p>
          For questions about these terms, contact {siteConfig.email} or{" "}
          {siteConfig.phoneDisplay}.
        </p>
      </Container>
    </>
  );
}
