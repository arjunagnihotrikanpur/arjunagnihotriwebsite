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
  const lastUpdated = "June 27, 2026";

  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms of Service" />

      <Container className="max-w-3xl space-y-8 py-16 text-sm leading-7 text-muted sm:py-20">
        <p>Last Updated: {lastUpdated}</p>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Acceptance of Terms
          </h2>
          <p>
            By accessing or using this website, you agree to be bound by these
            Terms of Service. If you do not agree with any part of these Terms,
            you should discontinue use of this website.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Website Purpose
          </h2>
          <p>
            This website is operated by <strong>{siteConfig.brand}</strong> to
            provide information about our services, showcase our work, publish
            educational content, and allow potential clients to contact us.
          </p>

          <p>
            Information published on this website is provided for general
            informational purposes only and should not be considered legal,
            financial, or professional advice.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Services
          </h2>

          <p>Our services may include, but are not limited to:</p>

          <ul className="list-disc space-y-1 pl-6">
            <li>Website Development</li>
            <li>Mobile App Development</li>
            <li>Custom Software Development</li>
            <li>AI Automation</li>
            <li>Search Engine Optimization (SEO)</li>
            <li>UI / UX Design</li>
            <li>Technical Consulting</li>
          </ul>

          <p>
            Every project is governed by a separate written proposal, quotation,
            invoice, statement of work, or service agreement. These Terms of
            Service do not replace any signed agreement between you and{" "}
            {siteConfig.brand}.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Enquiries & Contact Forms
          </h2>

          <p>
            Contacting us through this website, requesting a quotation,
            scheduling a consultation, or sending an enquiry does not establish
            a client relationship.
          </p>

          <p>
            We reserve the right to accept or decline any project at our sole
            discretion.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Quotes & Estimates
          </h2>

          <p>
            Any pricing, project timelines, or estimates provided through this
            website, email, phone, or consultation are non-binding unless
            confirmed in writing.
          </p>

          <p>
            Project costs and delivery timelines may change depending on final
            requirements, revisions, integrations, or scope changes.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Intellectual Property
          </h2>

          <p>
            Unless otherwise stated, all content available on this website,
            including but not limited to:
          </p>

          <ul className="list-disc space-y-1 pl-6">
            <li>Text</li>
            <li>Graphics</li>
            <li>Images</li>
            <li>Videos</li>
            <li>Logos</li>
            <li>Icons</li>
            <li>Code</li>
            <li>Designs</li>
            <li>Animations</li>
            <li>Blog Articles</li>
            <li>Brand Assets</li>
          </ul>

          <p>
            are owned by {siteConfig.brand} or their respective owners and are
            protected under applicable intellectual property laws.
          </p>

          <p>
            You may not reproduce, copy, modify, distribute, republish,
            reverse-engineer, scrape, or commercially exploit any website
            content without prior written permission.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Portfolio & Client Work
          </h2>

          <p>
            Unless otherwise agreed in writing, we may display completed client
            projects, screenshots, branding, or case studies within our
            portfolio.
          </p>

          <p>
            All client trademarks, logos, and intellectual property remain the
            property of their respective owners.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Acceptable Use
          </h2>

          <p>You agree not to:</p>

          <ul className="list-disc space-y-1 pl-6">
            <li>Attempt unauthorized access to this website.</li>
            <li>Disrupt website functionality.</li>
            <li>Upload malicious software or harmful code.</li>
            <li>Scrape or harvest website data.</li>
            <li>Use the website for unlawful purposes.</li>
            <li>Impersonate another person or business.</li>
            <li>Violate applicable laws while using this website.</li>
          </ul>

          <p>
            We reserve the right to block access or pursue legal remedies where
            appropriate.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Third-Party Links
          </h2>

          <p>
            This website may contain links to third-party websites or services.
            We do not control or endorse these websites and are not responsible
            for their content, privacy practices, availability, or security.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Disclaimer
          </h2>

          <p>
            This website is provided on an "as is" and "as available" basis.
          </p>

          <p>
            While we strive to keep information accurate and current, we make no
            warranties regarding:
          </p>

          <ul className="list-disc space-y-1 pl-6">
            <li>Accuracy</li>
            <li>Completeness</li>
            <li>Reliability</li>
            <li>Availability</li>
            <li>Fitness for a particular purpose</li>
            <li>Uninterrupted or error-free operation</li>
          </ul>

          <p>
            We reserve the right to modify, suspend, or discontinue any part of
            this website at any time without notice.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Limitation of Liability
          </h2>

          <p>
            To the fullest extent permitted by law, {siteConfig.brand}, its
            owner, employees, contractors, affiliates, and partners shall not be
            liable for any indirect, incidental, special, consequential, or
            punitive damages arising from:
          </p>

          <ul className="list-disc space-y-1 pl-6">
            <li>Your use of this website.</li>
            <li>Your inability to access this website.</li>
            <li>Website downtime.</li>
            <li>Technical failures.</li>
            <li>Loss of profits.</li>
            <li>Loss of business opportunities.</li>
            <li>Loss of data.</li>
            <li>Business interruption.</li>
            <li>Reliance upon information published on this website.</li>
          </ul>

          <p>
            Any liability arising from paid client work shall be governed solely
            by the applicable written agreement between the parties.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            No Warranty
          </h2>

          <p>
            We do not warrant that this website will always be secure,
            uninterrupted, error-free, or free from viruses or harmful
            components.
          </p>

          <p>
            Users are responsible for implementing their own security measures
            while accessing this website.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Indemnification
          </h2>

          <p>
            You agree to defend, indemnify, and hold harmless {siteConfig.brand}
            , its owner, employees, contractors, and affiliates from any claims,
            liabilities, damages, costs, expenses, or legal fees arising from:
          </p>

          <ul className="list-disc space-y-1 pl-6">
            <li>Your misuse of this website.</li>
            <li>Your violation of these Terms.</li>
            <li>Your infringement of any third-party rights.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Privacy
          </h2>

          <p>
            Your use of this website is also governed by our Privacy Policy. By
            using this website, you acknowledge that you have read and
            understood that policy.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Changes to These Terms
          </h2>

          <p>
            We may update these Terms of Service at any time without prior
            notice. Changes become effective immediately upon publication on
            this page. Continued use of the website constitutes acceptance of
            the updated Terms.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Governing Law
          </h2>

          <p>
            These Terms shall be governed by and interpreted in accordance with
            the laws of India.
          </p>

          <p>
            Any disputes relating to these Terms or this website shall be
            subject to the exclusive jurisdiction of the courts located in
            Kanpur, Uttar Pradesh, India.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-bold text-paper">
            Contact
          </h2>

          <p>
            If you have any questions regarding these Terms of Service, you may
            contact us using the details below.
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
