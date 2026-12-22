import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageHeader } from "@/components/ui/PageHeader";
import { Faq } from "@/components/ui/Faq";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  SectionHeading,
  FeatureGrid,
  CheckList,
  PriceRows,
  ProcessSteps,
  RelatedLinks,
  WithLeadPanel,
} from "@/components/sections/shared";
import { services, serviceGroups } from "@/lib/site-config";
import { allServiceDetails, cityServices, industries } from "@/content";
import { getPrice } from "@/content/pricing";
import { serviceSchema } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const detail = allServiceDetails[slug];
  if (!detail) return {};
  return {
    title: { absolute: detail.metaTitle },
    description: detail.metaDescription,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  const detail = allServiceDetails[slug];
  if (!service || !detail) notFound();

  const price = getPrice(service.priceKey);
  const groupLabel = serviceGroups.find((g) => g.id === service.group)?.label ?? "Services";

  const cityLinks = cityServices
    .filter((c) => c.serviceSlug === slug)
    .map((c) => ({ label: c.keyword, href: `/${c.slug}` }));
  const industryLinks = industries
    .filter((i) => i.relatedServices.includes(slug))
    .slice(0, 6)
    .map((i) => ({ label: `For ${i.name}`, href: `/industries/${i.slug}` }));
  const related = detail.relatedServices
    .map((s) => services.find((x) => x.slug === s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s))
    .map((s) => ({ label: s.name, href: `/services/${s.slug}`, note: s.summary }));

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: service.name,
          description: detail.metaDescription,
          path: `/services/${slug}`,
          priceFrom: price?.from,
          priceTo: price?.to,
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${slug}` },
        ]}
      />
      <PageHeader eyebrow={groupLabel} title={detail.h1} description={detail.heroCopy} ctaLabel={detail.cta.length < 32 ? detail.cta : "Get a Free Quote"} />

      <WithLeadPanel place={`service-${slug}`}>
        <section>
          <p className="max-w-3xl text-lg leading-relaxed text-paper">{detail.bodyCopy}</p>
          <div className="mt-8 max-w-3xl">
            <CheckList items={detail.keyPoints} />
          </div>
        </section>

        <section>
          <SectionHeading eyebrow="Why it works" title="What makes this service different" />
          <div className="mt-8">
            <FeatureGrid items={detail.features} />
          </div>
        </section>

        {(detail.whoIsItFor || detail.youGet) && (
          <section className="grid gap-6 md:grid-cols-2">
            {detail.whoIsItFor && (
              <div className="card p-6">
                <h2 className="font-display text-xl font-bold text-paper">Who is this for?</h2>
                <div className="mt-4">
                  <CheckList items={detail.whoIsItFor} />
                </div>
              </div>
            )}
            {detail.youGet && (
              <div className="card p-6">
                <h2 className="font-display text-xl font-bold text-paper">What you get</h2>
                <div className="mt-4">
                  <CheckList items={detail.youGet} />
                </div>
              </div>
            )}
          </section>
        )}

        <section>
          <SectionHeading
            eyebrow="Price and time"
            title={`How much does ${service.shortName === service.name ? service.name.toLowerCase() : service.name.toLowerCase()} cost?`}
            body="This is the usual price range. Your fixed price depends on pages, features and design. You get it in writing after a free call."
          />
          <div className="mt-6">
            <PriceRows keys={[service.priceKey]} />
          </div>
          {(detail.timeline || detail.techUsed) && (
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {detail.timeline && (
                <div className="card p-5">
                  <p className="mono-label text-gold">Time needed</p>
                  <p className="mt-2 text-[0.97rem] text-paper">{detail.timeline}</p>
                </div>
              )}
              {detail.techUsed && (
                <div className="card p-5">
                  <p className="mono-label text-gold">Technology</p>
                  <p className="mt-2 text-[0.97rem] text-paper">{detail.techUsed.join(" · ")}</p>
                </div>
              )}
            </div>
          )}
        </section>

        <section>
          <SectionHeading eyebrow="How it works" title="From first call to launch" />
          <div className="mt-8">
            <ProcessSteps />
          </div>
        </section>

        <section>
          <SectionHeading eyebrow="Questions" title="Common questions" />
          <div className="mt-8">
            <Faq items={detail.faqs} />
          </div>
        </section>

        <section className="space-y-10">
          <RelatedLinks title="Related services" links={related} />
          <RelatedLinks title="Find this service in your city" links={cityLinks} />
          <RelatedLinks title="Made for your business type" links={industryLinks} />
        </section>
      </WithLeadPanel>
    </>
  );
}
