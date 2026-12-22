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
import { cityServices, getCityService, cityNames, allServiceDetails, areas } from "@/content";
import { services } from "@/lib/site-config";
import { getPrice } from "@/content/pricing";
import { serviceSchema, localBusinessSchemaForCity } from "@/lib/schema";

// City keyword pages, e.g. /website-developer-kanpur, /web-development-company-delhi.
// Only slugs defined in src/content/city-services-*.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return cityServices.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getCityService(slug);
  if (!page) return {};
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: `/${slug}` },
  };
}

export default async function CityServicePageView({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getCityService(slug);
  if (!page) notFound();

  const city = cityNames[page.citySlug];
  const service = services.find((s) => s.slug === page.serviceSlug);
  const detail = allServiceDetails[page.serviceSlug];
  const price = service ? getPrice(service.priceKey) : undefined;

  const priceKeys = Array.from(new Set([service?.priceKey ?? "business-website", "starter-website", "business-website"])).slice(0, 3);
  const related = page.relatedSlugs
    .map((s) => getCityService(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((p) => ({ label: p.keyword, href: `/${p.slug}` }));
  const areaLinks = areas
    .filter((a) => a.citySlug === page.citySlug)
    .slice(0, 9)
    .map((a) => ({ label: `${a.area}, ${city}`, href: `/areas/${a.slug}` }));

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: page.keyword,
            description: page.metaDescription,
            path: `/${slug}`,
            city,
            priceFrom: price?.from,
            priceTo: price?.to,
          }),
          localBusinessSchemaForCity(city),
        ]}
      />
      <Breadcrumbs
        items={[
          { name: "Locations", path: "/locations" },
          { name: city, path: `/locations/${page.citySlug}` },
          { name: page.keyword, path: `/${slug}` },
        ]}
      />
      <PageHeader eyebrow={`${city} · ${service?.shortName ?? "Services"}`} title={page.h1} description={page.intro[0]} />

      <WithLeadPanel place={`city-${slug}`}>
        <section>
          <p className="max-w-3xl text-lg leading-relaxed text-paper">{page.intro[1]}</p>
        </section>

        <section>
          <SectionHeading eyebrow="Why choose me" title={`Why businesses in ${city} choose this`} />
          <div className="mt-8">
            <FeatureGrid items={page.why} />
          </div>
        </section>

        <section className="card p-7">
          <p className="mono-label text-gold">Made for {city}</p>
          <p className="mt-3 text-[1.02rem] leading-relaxed text-paper">{page.localNote}</p>
        </section>

        {detail && (
          <section>
            <SectionHeading eyebrow="What is included" title="What you get in this service" />
            <div className="mt-6 max-w-3xl">
              <CheckList items={detail.keyPoints} />
            </div>
          </section>
        )}

        <section>
          <SectionHeading
            eyebrow="Price"
            title={`${page.keyword}: price`}
            body="Typical price ranges. You get one fixed price in writing after a free call."
          />
          <div className="mt-6">
            <PriceRows keys={priceKeys} />
          </div>
        </section>

        <section>
          <SectionHeading eyebrow="How it works" title="From first call to launch" />
          <div className="mt-8">
            <ProcessSteps />
          </div>
        </section>

        <section>
          <SectionHeading eyebrow="Questions" title={`Questions about ${page.keyword.toLowerCase()}`} />
          <div className="mt-8">
            <Faq items={page.faqs} />
          </div>
        </section>

        <section className="space-y-10">
          {service && (
            <RelatedLinks
              title="Full service details"
              links={[{ label: service.name, href: `/services/${service.slug}`, note: service.summary }]}
            />
          )}
          <RelatedLinks title={`More services in ${city}`} links={related} />
          <RelatedLinks title={`Areas in ${city} I work with`} links={areaLinks} />
        </section>
      </WithLeadPanel>
    </>
  );
}
