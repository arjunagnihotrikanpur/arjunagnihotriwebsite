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
import { serviceAreas, mainServices } from "@/lib/site-config";
import { locationContent } from "@/content/locations";
import { getCityService, getArea } from "@/content";
import { localBusinessSchemaForCity } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceAreas.filter((a) => a.live).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const content = locationContent[slug];
  if (!content) return {};
  return {
    title: { absolute: content.metaTitle },
    description: content.metaDescription,
    alternates: { canonical: `/locations/${slug}` },
  };
}

export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const area = serviceAreas.find((a) => a.slug === slug && a.live);
  const content = locationContent[slug];
  if (!area || !content) notFound();

  const keywordLinks = content.keywordSlugs
    .map((s) => getCityService(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((p) => ({ label: p.keyword, href: `/${p.slug}` }));
  const areaLinks = content.areaSlugs
    .map((s) => getArea(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a))
    .map((a) => ({ label: `${a.area}, ${area.city}`, href: `/areas/${a.slug}` }));
  const serviceLinks = mainServices.map((s) => ({ label: `${s.name} in ${area.city}`, href: `/services/${s.slug}` }));

  return (
    <>
      <JsonLd data={localBusinessSchemaForCity(area.city)} />
      <Breadcrumbs
        items={[
          { name: "Locations", path: "/locations" },
          { name: area.city, path: `/locations/${slug}` },
        ]}
      />
      <PageHeader eyebrow={`${area.city}, ${area.state}`} title={content.headline} description={content.intro} />

      <WithLeadPanel place={`location-${slug}`}>
        <section>
          <SectionHeading eyebrow="Why it matters" title={`Why businesses in ${area.city} need a good website`} />
          <div className="mt-8">
            <FeatureGrid items={content.problems} cols={3} />
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold text-paper">Who I work with in {area.city}</h2>
            <div className="mt-4">
              <CheckList items={content.businessTypes} />
            </div>
          </div>
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold text-paper">How I work</h2>
            <p className="mt-3 text-[0.97rem] leading-relaxed text-muted">{content.howIWork}</p>
            <p className="mt-4 text-[0.97rem] leading-relaxed text-muted">{content.localTouch}</p>
          </div>
        </section>

        <section>
          <SectionHeading eyebrow="Price" title={`Website prices in ${area.city}`} body="Typical ranges. You get one fixed price in writing after a free call." />
          <div className="mt-6">
            <PriceRows keys={["landing-page", "starter-website", "business-website", "ecommerce-website", "android-app"]} />
          </div>
        </section>

        <section>
          <SectionHeading eyebrow="How it works" title="From first call to launch" />
          <div className="mt-8">
            <ProcessSteps />
          </div>
        </section>

        <section>
          <SectionHeading eyebrow="Questions" title={`Questions from ${area.city} clients`} />
          <div className="mt-8">
            <Faq items={content.faqs} />
          </div>
        </section>

        <section className="space-y-10">
          <RelatedLinks title={`Services in ${area.city}`} links={keywordLinks.length ? keywordLinks : serviceLinks} />
          <RelatedLinks title={`Areas in ${area.city}`} links={areaLinks} />
          {keywordLinks.length > 0 && <RelatedLinks title="All services" links={serviceLinks} />}
        </section>
      </WithLeadPanel>
    </>
  );
}
