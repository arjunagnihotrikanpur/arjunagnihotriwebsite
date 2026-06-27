import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { JaliDivider } from "@/components/ui/JaliDivider";
import { localBusinessSchemaForCity, faqSchema } from "@/lib/schema";
import { serviceAreas, services } from "@/lib/site-config";
import { locationContent } from "@/lib/location-content";

export function generateStaticParams() {
  return serviceAreas.filter((area) => area.live).map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = serviceAreas.find((a) => a.slug === slug && a.live);
  const content = locationContent[slug];
  if (!area || !content) return {};
  return {
    title: content.headline,
    description: content.intro,
    alternates: { canonical: `/locations/${area.slug}` },
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = serviceAreas.find((a) => a.slug === slug && a.live);
  const content = locationContent[slug];

  if (!area || !content) notFound();

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Locations", path: "/locations" },
          { name: area.city, path: `/locations/${area.slug}` },
        ]}
      />
      <JsonLd data={localBusinessSchemaForCity(area.city)} />

      <div className="border-b border-line bg-noise">
        <Container className="py-16 sm:py-20">
          <Reveal>
            <Eyebrow>{`${area.city} // ${area.state}`}</Eyebrow>
            <h1 className="text-balance mt-5 max-w-3xl font-display text-4xl font-bold text-paper sm:text-5xl">
              {content.headline}
            </h1>
            <p className="mt-5 max-w-xl text-balance text-sm leading-relaxed text-muted sm:text-base">
              {content.intro}
            </p>
            <div className="mt-8">
              <Button href="/inquiry">Start Your {area.city} Project</Button>
            </div>
          </Reveal>
        </Container>
        <JaliDivider className="mt-2" />
      </div>

      <Container className="py-10 sm:py-12">
        <Reveal>
          <p className="text-balance max-w-2xl border-l-2 border-gold pl-5 font-display text-lg italic text-paper sm:text-xl">
            {content.localTouch}
          </p>
        </Reveal>
      </Container>

      <Container className="py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="mono-label text-gold">01 // The Problem</p>
            <h2 className="text-balance mt-4 font-display text-2xl font-bold text-paper sm:text-3xl">
              {content.problemTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">{content.problemBody}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mono-label text-gold">02 // The Solution</p>
            <h2 className="text-balance mt-4 font-display text-2xl font-bold text-paper sm:text-3xl">
              Systems that move {area.city} businesses forward.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">{content.solutionBody}</p>
          </Reveal>
        </div>
      </Container>

      <div className="border-y border-line bg-ink-soft">
        <Container className="py-16 sm:py-20">
          <Reveal>
            <p className="mono-label text-muted">Results From {area.city} Clients</p>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {content.localResults.map((result, index) => (
              <Reveal key={result.label} delay={index * 0.08}>
                <p className="font-display text-4xl font-bold text-gold">{result.value}</p>
                <p className="mono-label mt-2 text-muted">{result.label}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </div>

      <Container className="py-16 sm:py-20">
        <Reveal>
          <p className="mono-label text-muted">What We Build in {area.city}</p>
        </Reveal>
        <div className="mt-6 flex flex-wrap gap-3">
          {services.map((service) => (
            <span key={service.slug} className="border border-line px-4 py-2 text-sm text-paper">
              {service.name}
            </span>
          ))}
        </div>
      </Container>

      <div className="border-t border-line bg-ink-soft">
        <Container className="py-16 sm:py-20">
          <JsonLd data={faqSchema(content.localFaqs)} />
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-paper sm:text-3xl">
              Common questions from {area.city} businesses
            </h2>
          </Reveal>
          <div className="mt-8 max-w-3xl space-y-8">
            {content.localFaqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="font-display text-lg font-bold text-paper">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{faq.answer}</p>
              </div>
            ))}
          </div>
        </Container>
      </div>

      <Container className="py-16 text-center sm:py-20">
        <Reveal>
          <h2 className="text-balance mx-auto max-w-2xl font-display text-3xl font-bold text-paper sm:text-4xl">
            Ready to build in {area.city}?
          </h2>
          <div className="mt-8 flex justify-center">
            <Button href="/inquiry">Start a Project</Button>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
