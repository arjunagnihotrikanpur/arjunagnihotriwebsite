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
  RelatedLinks,
  WithLeadPanel,
} from "@/components/sections/shared";
import { areas, getArea, cityNames, cityServices } from "@/content";
import { localBusinessSchemaForCity, serviceSchema } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) return {};
  return {
    title: { absolute: area.metaTitle },
    description: area.metaDescription,
    alternates: { canonical: `/areas/${slug}` },
  };
}

export default async function AreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();

  const city = cityNames[area.citySlug];
  const nearby = area.nearby
    .map((s) => getArea(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a))
    .map((a) => ({ label: `Website developer in ${a.area}, ${city}`, href: `/areas/${a.slug}` }));
  const cityLinks = cityServices
    .filter((c) => c.citySlug === area.citySlug)
    .slice(0, 6)
    .map((c) => ({ label: c.keyword, href: `/${c.slug}` }));

  return (
    <>
      <JsonLd
        data={[
          localBusinessSchemaForCity(city),
          serviceSchema({
            name: `Website and app development in ${area.area}, ${city}`,
            description: area.metaDescription,
            path: `/areas/${slug}`,
            city,
            priceFrom: 15000,
          }),
        ]}
      />
      <Breadcrumbs
        items={[
          { name: "Locations", path: "/locations" },
          { name: city, path: `/locations/${area.citySlug}` },
          { name: area.area, path: `/areas/${slug}` },
        ]}
      />
      <PageHeader eyebrow={`${area.area} · ${city}`} title={area.h1} description={area.intro} />

      <WithLeadPanel place={`area-${slug}`}>
        <section>
          <SectionHeading eyebrow="Businesses here" title={`Who I help in ${area.area}`} />
          <div className="mt-6 max-w-3xl">
            <CheckList items={area.businessTypes} />
          </div>
        </section>

        <section>
          <SectionHeading eyebrow="What you need" title={`What businesses in ${area.area} need online`} />
          <div className="mt-8">
            <FeatureGrid items={area.needs} cols={3} />
          </div>
        </section>

        <section>
          <SectionHeading eyebrow="Price" title="Simple, fixed prices" body="After a free call you get one price in writing." />
          <div className="mt-6">
            <PriceRows keys={["starter-website", "business-website", "ecommerce-website"]} />
          </div>
        </section>

        <section>
          <SectionHeading eyebrow="Questions" title={`Questions from ${area.area}`} />
          <div className="mt-8">
            <Faq items={area.faqs} />
          </div>
        </section>

        <section className="space-y-10">
          <RelatedLinks title={`Services in ${city}`} links={cityLinks} />
          <RelatedLinks title="Nearby areas" links={nearby} />
        </section>
      </WithLeadPanel>
    </>
  );
}
