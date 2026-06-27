import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { StatCounter } from "@/components/ui/StatCounter";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Arjun Agnihotri",
  description:
    "Meet Arjun Agnihotri — a Kanpur-based engineer building web, app, and AI systems for local businesses, working directly with every client.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "Direct access, no relay",
    body: "You work with the person actually writing your code — not a salesperson who hands your project to whoever's free that week.",
  },
  {
    title: "Architecture first, templates never",
    body: "Every system starts from how your business actually operates, not a pre-built theme bent to fit.",
  },
  {
    title: "Fixed scope, fixed price",
    body: "A clear quote before work starts, and a clear answer if scope changes — no surprise line items at delivery.",
  },
];

export default function AboutPage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.founder,
    jobTitle: "Founder & Engineer",
    url: `${siteConfig.url}/about`,
    image: `${siteConfig.url}/images/arjun-agnihotri.jpg`,
    worksFor: { "@type": "Organization", name: siteConfig.brand },
    sameAs: Object.values(siteConfig.social),
  };

  return (
    <>
      <Breadcrumbs items={[{ name: "About", path: "/about" }]} />
      <JsonLd data={personSchema} />

      <PageHeader
        eyebrow="About"
        title="The engineer behind Arjun Agnihotri"
        description="One person, end to end — from the first call to the system you actually run your business on."
      />

      <Container className="py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <div className="inline-block border border-gold-dim p-1.5">
                <Image
                  src="/images/arjun-agnihotri.jpg"
                  alt="Arjun Agnihotri"
                  width={720}
                  height={720}
                  className="size-full object-cover sm:size-72"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="font-display text-2xl font-bold text-paper sm:text-3xl">
                Why this exists
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
                <p>
                  ARJUN AGNIHOTRI is a solo engineering practice based in Kanpur, building
                  websites, apps, and business software for companies across Kanpur,
                  Lucknow, and Delhi — manufacturing, retail, and logistics businesses
                  among them.
                </p>
                <p>
                  {/* PLACEHOLDER — replace with your actual background: where you
                      studied or trained, what you worked on before this, how many
                      years you've been building software, anything that shows real
                      track record. This is the one paragraph on the whole site that
                      should be written by you, not generated — it's the part Google
                      and real visitors weigh most when deciding whether to trust a
                      one-person business. */}
                  [Add 2–3 sentences here about your background — education, prior
                  roles, years of experience, or what led you to start building
                  systems for local businesses. This paragraph carries more trust
                  weight than almost anything else on the site, so it’s worth writing
                  yourself rather than leaving as a placeholder.]
                </p>
                <p>
                  The approach is the same on every project: understand how the
                  business actually runs first, then build the system around that —
                  not the other way around.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 grid grid-cols-2 gap-8 border-t border-line pt-8 sm:grid-cols-4">
                <StatCounter value={40} suffix="+" label="Systems Shipped" tone="blue" />
                <StatCounter value={12} suffix="+" label="Industries Served" tone="gold" />
                <StatCounter value={3} suffix=" Cities" label="Actively Serving" tone="blue" />
                <StatCounter value={1} label="Engineer, Always" tone="gold" />
              </div>
            </Reveal>
          </div>
        </div>
      </Container>

      <div className="border-t border-line bg-ink-soft">
        <Container className="py-16 sm:py-20">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-paper sm:text-3xl">
              How every project actually runs
            </h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {principles.map((principle, index) => (
              <Reveal key={principle.title} delay={index * 0.08}>
                <div className="h-full border border-line bg-ink p-7">
                  <h3 className="font-display text-lg font-bold text-paper">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{principle.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </div>

      <Container className="py-16 text-center sm:py-20">
        <Reveal>
          <h2 className="text-balance mx-auto max-w-2xl font-display text-3xl font-bold text-paper sm:text-4xl">
            Want to talk through what you’re building?
          </h2>
          <div className="mt-8 flex justify-center">
            <Button href="/inquiry">Start a Project</Button>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
