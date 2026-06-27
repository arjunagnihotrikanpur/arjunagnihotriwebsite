import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  robots: { index: false, follow: true },
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy Policy" />
      <Container className="max-w-2xl space-y-6 py-16 text-sm leading-relaxed text-muted sm:py-20">
        <p className="border border-gold-dim bg-surface p-4 text-xs text-gold">
          Placeholder content — have this reviewed by a lawyer familiar with India&apos;s
          Digital Personal Data Protection Act, 2023 before publishing, since this site
          collects names, emails, and phone numbers via the inquiry form.
        </p>

        <p>Last updated: {new Date().toLocaleDateString("en-IN")}</p>

        <h2 className="font-display text-xl font-bold text-paper">Information We Collect</h2>
        <p>
          When you submit the inquiry form on this site, we collect the information you
          provide, including your name, email address, phone number, city, and project
          details. We do not collect this information through any other means.
        </p>

        <h2 className="font-display text-xl font-bold text-paper">How We Use It</h2>
        <p>
          Information submitted through the inquiry form is used solely to respond to
          your inquiry and discuss a potential project. We do not sell or share your
          information with third parties for marketing purposes.
        </p>

        <h2 className="font-display text-xl font-bold text-paper">Data Storage</h2>
        <p>
          Inquiry submissions are stored securely using Google Firebase / Firestore.
          Data is retained only as long as needed to respond to and follow up on your
          inquiry.
        </p>

        <h2 className="font-display text-xl font-bold text-paper">Your Rights</h2>
        <p>
          You may request access to, correction of, or deletion of your personal
          information at any time by contacting us at {siteConfig.email}.
        </p>

        <h2 className="font-display text-xl font-bold text-paper">Contact</h2>
        <p>
          For questions about this policy, contact {siteConfig.email} or{" "}
          {siteConfig.phoneDisplay}.
        </p>
      </Container>
    </>
  );
}
