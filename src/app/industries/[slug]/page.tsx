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
import { industries, getIndustry } from "@/content";
import { services } from "@/lib/site-config";
import { serviceSchema } from "@/lib/schema";
import { getPrice } from "@/content/pricing";

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getIndustry(slug);
  if (!page) return {};
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: `/industries/${slug}` },
  };
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getIndustry(slug);
  if (!page) notFound();

  const price = getPrice(page.priceKey);
  const related = page.relatedServices
    .map((s) => services.find((x) => x.slug === s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s))
    .map((s) => ({ label: s.name, href: `/services/${s.slug}`, note: s.summary }));
  const others = industries
    .filter((i) => i.slug !== slug)
    .slice(0, 6)
    .map((i) => ({ label: i.name, href: `/industries/${i.slug}` }));

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: `Website and app development for ${page.name}`,
          description: page.metaDescription,
          path: `/industries/${slug}`,
          priceFrom: price?.from,
          priceTo: price?.to,
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Industries", path: "/industries" },
          { name: page.name, path: `/industries/${slug}` },
        ]}
      />
      <PageHeader eyebrow={page.name} title={page.h1} description={page.intro} />

      <WithLeadPanel place={`industry-${slug}`}>
        <section>
          <SectionHeading eyebrow="The problem" title={`Common online problems for ${page.name.toLowerCase()}`} />
          <div className="mt-8">
            <FeatureGrid items={page.problems} cols={3} />
          </div>
        </section>

        <section>
          <SectionHeading eyebrow="What I build" title="Features made for your business" />
          <div className="mt-8">
            <FeatureGrid items={page.features} />
          </div>
        </section>

        <section>
          <SectionHeading eyebrow="Your website" title="Pages your website should have" />
          <div className="mt-6 max-w-3xl">
            <CheckList items={page.pages} />
          </div>
        </section>

        <section>
          <SectionHeading eyebrow="Price" title="What it costs" body="Typical range. You get a fixed price in writing after a free call." />
          <div className="mt-6">
            <PriceRows keys={[page.priceKey, "starter-website", "business-website"].filter((k, i, a) => a.indexOf(k) === i)} />
          </div>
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
            <Faq items={page.faqs} />
          </div>
        </section>

        <section className="space-y-10">
          <RelatedLinks title="Related services" links={related} />
          <RelatedLinks title="Other industries" links={others} />
        </section>
      </WithLeadPanel>
    </>
  );
}
