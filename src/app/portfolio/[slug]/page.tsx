import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  SectionHeading,
  CheckList,
  RelatedLinks,
  WithLeadPanel,
} from "@/components/sections/shared";
import { Container } from "@/components/ui/Container";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { getCaseImages } from "@/lib/case-images";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return {
    title: `${study.title} | Our Work`,
    description: study.summary,
    alternates: { canonical: `/portfolio/${slug}` },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const images = getCaseImages(study.imageBase);
  const others = caseStudies
    .filter((c) => c.slug !== slug)
    .map((c) => ({
      label: c.title,
      href: `/portfolio/${c.slug}`,
      note: c.industry,
    }));

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Our Work", path: "/portfolio" },
          { name: study.title, path: `/portfolio/${slug}` },
        ]}
      />
      <PageHeader
        eyebrow={`${study.industry} · ${study.city}`}
        title={study.title}
        description={study.summary}
      />

      {(images.length > 0 || study.url) && (
        <Container className="pt-10">
          {study.url && (
            <a
              href={study.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mb-6 inline-flex items-center gap-1 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-white"
            >
              Visit the live site{" "}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          )}
          {images.length > 0 && (
            <div
              className={`grid gap-4 ${images.length > 1 ? "sm:grid-cols-2" : ""}`}
            >
              {images.map((src, i) => (
                <div
                  key={src}
                  className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface-alt"
                >
                  <Image
                    src={src}
                    alt={`${study.client ?? study.title} screenshot ${i + 1}`}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-contain"
                    priority={i === 0}
                  />
                </div>
              ))}
            </div>
          )}
        </Container>
      )}

      <WithLeadPanel place={`work-${slug}`}>
        <section>
          <SectionHeading eyebrow="The need" title="What the client needed" />
          <p className="mt-4 max-w-3xl text-[1.02rem] leading-relaxed text-paper">
            {study.problem}
          </p>
        </section>

        <section>
          <SectionHeading eyebrow="What I built" title="The solution" />
          <p className="mt-4 max-w-3xl text-[1.02rem] leading-relaxed text-paper">
            {study.solution}
          </p>
        </section>

        <section>
          <SectionHeading
            eyebrow="Features"
            title="What the website includes"
          />
          <div className="mt-6 max-w-3xl">
            <CheckList items={study.highlights} />
          </div>
        </section>

        {study.techStack.length > 0 && (
          <section>
            <SectionHeading eyebrow="Technology" title="Built with" />
            <ul className="mt-4 flex flex-wrap gap-2">
              {study.techStack.map((t) => (
                <li
                  key={t}
                  className="rounded-full bg-surface-alt px-4 py-2 text-sm font-semibold text-paper"
                >
                  {t}
                </li>
              ))}
            </ul>
          </section>
        )}
        {!study.url && (
          <p className="max-w-3xl text-sm leading-relaxed text-muted">
            Client name and live link are shared on a call, with the client’s
            permission.
          </p>
        )}

        <section>
          <RelatedLinks title="More work" links={others} />
        </section>
      </WithLeadPanel>
    </>
  );
}
