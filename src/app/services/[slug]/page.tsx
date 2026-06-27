import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/schema";
import { services } from "@/lib/site-config";
import { serviceDetails } from "@/lib/service-details";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  const detail = serviceDetails[slug];
  if (!service || !detail) return {};
  return {
    // `absolute` bypasses the root layout's "%s | ARJUN AGNIHOTRI" title
    // template so this renders exactly as written, not with the brand
    // name appended a second time.
    title: { absolute: detail.metaTitle },
    description: detail.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  const detail = serviceDetails[slug];

  if (!service || !detail) notFound();

  const related = detail.relatedServices
    .map((relSlug) => services.find((s) => s.slug === relSlug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ]}
      />
      <JsonLd data={faqSchema(detail.faqs)} />

      <PageHeader eyebrow={service.shortName} title={detail.h1} description={detail.heroCopy} />

      {/* Early, low-friction CTA — so getting started doesn't require
          scrolling through the whole page. The sticky header's "Start
          Project" button covers this too, this just reinforces it. */}
      <div className="border-b border-line bg-ink-soft">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-center text-sm font-medium text-paper sm:text-left">{detail.cta}</p>
          <Button href="/inquiry" variant="primary" className="shrink-0">
            Get Started <ArrowRight className="ml-1.5 size-3.5" />
          </Button>
        </Container>
      </div>

      <Container className="py-16 sm:py-20">
        <Reveal>
          <h2 className="font-display text-2xl font-bold text-paper sm:text-3xl">
            How we approach {service.name.toLowerCase()}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {detail.bodyCopy}
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {detail.keyPoints.map((point) => (
              <div key={point} className="flex items-start gap-3 border border-line bg-surface p-4">
                <Check className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={2.5} />
                <span className="text-sm text-paper">{point}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>

      <div className="border-y border-line bg-ink-soft">
        <Container className="py-16 sm:py-20">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-paper sm:text-3xl">
              What’s included
            </h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {detail.features.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 0.06}>
                <div className="h-full border border-line bg-ink p-7">
                  <h3 className="font-display text-xl font-bold text-paper">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{feature.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </div>

      <Container className="py-16 sm:py-20">
        <Reveal>
          <h2 className="font-display text-2xl font-bold text-paper sm:text-3xl">
            Related services
          </h2>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {related.map((relService, index) => (
            <Reveal key={relService.slug} delay={index * 0.06}>
              <Link
                href={`/services/${relService.slug}`}
                className="group flex h-full flex-col justify-between border border-line bg-surface p-6 transition-colors hover:border-gold-dim"
              >
                <div>
                  <h3 className="font-display text-lg font-bold text-paper">
                    {relService.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{relService.summary}</p>
                </div>
                <span className="mono-label mt-5 inline-flex items-center gap-1.5 text-gold opacity-0 transition-opacity group-hover:opacity-100">
                  Learn more <ArrowUpRight className="size-3.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>

      <div className="border-t border-line bg-ink-soft">
        <Container className="py-16 sm:py-20">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-paper sm:text-3xl">
              Common questions about {service.name.toLowerCase()}
            </h2>
          </Reveal>
          <div className="mt-8 max-w-3xl space-y-8">
            {detail.faqs.map((faq) => (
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
            {detail.cta}
          </h2>
          <div className="mt-8 flex justify-center">
            <Button href="/inquiry">Start a Project</Button>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
