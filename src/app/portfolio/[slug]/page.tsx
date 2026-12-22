import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  SectionHeading,
  CheckList,
  RelatedLinks,
  WithLeadPanel,
} from "@/components/sections/shared";
import { caseStudies, getCaseStudy } from "@/content/case-studies";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return {
    title: `${study.title} | Our Work`,
    description: study.summary,
    alternates: { canonical: `/portfolio/${slug}` },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const others = caseStudies
    .filter((c) => c.slug !== slug)
    .map((c) => ({ label: c.title, href: `/portfolio/${c.slug}`, note: c.industry }));

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Our Work", path: "/portfolio" },
          { name: study.title, path: `/portfolio/${slug}` },
        ]}
      />
      <PageHeader eyebrow={study.industry} title={study.title} description={study.summary} />

      <WithLeadPanel place={`work-${slug}`}>
        <section>
          <SectionHeading eyebrow="The need" title="What the client needed" />
          <p className="mt-4 max-w-3xl text-[1.02rem] leading-relaxed text-paper">{study.problem}</p>
        </section>

        <section>
          <SectionHeading eyebrow="What I built" title="The solution" />
          <p className="mt-4 max-w-3xl text-[1.02rem] leading-relaxed text-paper">{study.solution}</p>
        </section>

        <section>
          <SectionHeading eyebrow="Features" title="What the website includes" />
          <div className="mt-6 max-w-3xl">
            <CheckList items={study.highlights} />
          </div>
        </section>

        <section>
          <SectionHeading eyebrow="Technology" title="Built with" />
          <ul className="mt-4 flex flex-wrap gap-2">
            {study.techStack.map((t) => (
              <li key={t} className="rounded-full bg-surface-alt px-4 py-2 text-sm font-semibold text-paper">
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted">
            Client name and live link are shared on a call, with the client’s permission.
          </p>
        </section>

        <section>
          <RelatedLinks title="More work" links={others} />
        </section>
      </WithLeadPanel>
    </>
  );
}
