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
  const lastUpdated = "June 27, 2026";

  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy Policy" />

      <Container className="max-w-3xl space-y-8 py-16 text-sm leading-7 text-muted sm:py-20">
        <p>Last Updated: {lastUpdated}</p>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Introduction
          </h2>

          <p>
            {siteConfig.brand} ("we", "our", or "us") respects your privacy and
            is committed to protecting your personal information.
          </p>

          <p>
            This Privacy Policy explains what information we collect, how we use
            it, how we protect it, and the choices available to you when using
            this website.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Information We Collect
          </h2>

          <p>
            When you contact us or submit an enquiry through our website, we may
            collect information including:
          </p>

          <ul className="list-disc space-y-1 pl-6">
            <li>Name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Company or organization name (if provided)</li>
            <li>City or location</li>
            <li>Project details and enquiry messages</li>
          </ul>

          <p>
            We only collect personal information that you voluntarily provide to
            us.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            How We Use Your Information
          </h2>

          <p>Your information may be used to:</p>

          <ul className="list-disc space-y-1 pl-6">
            <li>Respond to your enquiries.</li>
            <li>Provide quotations or proposals.</li>
            <li>Discuss potential projects.</li>
            <li>Deliver requested services.</li>
            <li>Improve our website and services.</li>
            <li>Maintain communication with clients.</li>
            <li>Comply with legal obligations.</li>
          </ul>

          <p>We do not sell your personal information to third parties.</p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Data Storage
          </h2>

          <p>
            Information submitted through our website may be securely stored
            using trusted cloud service providers including Google Firebase and
            Google Firestore.
          </p>

          <p>
            We implement reasonable technical and organizational safeguards to
            protect your information against unauthorized access, loss, misuse,
            or disclosure.
          </p>

          <p>
            While we take reasonable security measures, no internet transmission
            or electronic storage system can be guaranteed to be completely
            secure.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Data Retention
          </h2>

          <p>
            We retain personal information only for as long as necessary to:
          </p>

          <ul className="list-disc space-y-1 pl-6">
            <li>Respond to enquiries.</li>
            <li>Provide services.</li>
            <li>Maintain business records.</li>
            <li>Comply with applicable legal obligations.</li>
            <li>Resolve disputes or enforce agreements.</li>
          </ul>

          <p>
            Once information is no longer required, we will delete or securely
            dispose of it where reasonably practicable.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Cookies & Analytics
          </h2>

          <p>
            Our website may use cookies or similar technologies to improve user
            experience, remember preferences, measure website performance, and
            understand how visitors interact with our website.
          </p>

          <p>
            You may disable cookies through your browser settings; however, some
            features of the website may not function correctly.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Third-Party Services
          </h2>

          <p>
            We may use trusted third-party services for website hosting, cloud
            storage, analytics, email communication, spam prevention, or other
            business operations.
          </p>

          <p>
            These providers may process your information only as necessary to
            provide their services and are expected to maintain appropriate
            security measures.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Information Sharing
          </h2>

          <p>We do not sell, rent, or trade your personal information.</p>

          <p>We may disclose information only when:</p>

          <ul className="list-disc space-y-1 pl-6">
            <li>Required by applicable law.</li>
            <li>Required by a court or government authority.</li>
            <li>Necessary to protect our legal rights.</li>
            <li>Necessary to prevent fraud or security threats.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Your Rights
          </h2>

          <p>Subject to applicable law, you may request to:</p>

          <ul className="list-disc space-y-1 pl-6">
            <li>Access your personal information.</li>
            <li>Correct inaccurate information.</li>
            <li>Delete your information.</li>
            <li>Withdraw consent where applicable.</li>
            <li>Request information regarding how your data is used.</li>
          </ul>

          <p>
            To exercise these rights, please contact us using the details below.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Children's Privacy
          </h2>

          <p>
            This website is not intended for individuals under the age of 18. We
            do not knowingly collect personal information from children.
          </p>

          <p>
            If you believe a child has provided us with personal information,
            please contact us so we can remove it.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Changes to This Policy
          </h2>

          <p>
            We may update this Privacy Policy from time to time. Any changes
            become effective immediately upon publication on this page.
          </p>

          <p>
            Your continued use of the website constitutes acceptance of the
            revised Privacy Policy.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Contact
          </h2>

          <p>
            If you have any questions regarding this Privacy Policy or wish to
            exercise your privacy rights, please contact us.
          </p>

          <p>
            <strong>Email:</strong> {siteConfig.email}
            <br />
            <strong>Phone:</strong> {siteConfig.phoneDisplay}
          </p>
        </section>
      </Container>
    </>
  );
}
