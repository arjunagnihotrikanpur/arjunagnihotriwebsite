import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { CircuitDivider } from "@/components/ui/CircuitDivider";
import { caseStudies } from "@/lib/case-studies";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: `/portfolio/${study.slug}` },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);

  if (!study) notFound();

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Portfolio", path: "/portfolio" },
          { name: study.title, path: `/portfolio/${study.slug}` },
        ]}
      />

      <div className="border-b border-line bg-noise">
        <Container className="py-16 sm:py-20">
          <Reveal>
            <Eyebrow>
              {study.industry} · {study.city}
            </Eyebrow>
            <h1 className="text-balance mt-5 max-w-3xl font-display text-3xl font-bold text-paper sm:text-5xl">
              {study.title}
            </h1>
            <p className="mt-5 max-w-xl text-balance text-sm leading-relaxed text-muted sm:text-base">
              {study.summary}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-3">
              {study.results.map((result) => (
                <div key={result.label}>
                  <p className="font-display text-3xl font-bold text-gold sm:text-4xl">
                    {result.value}
                  </p>
                  <p className="mono-label mt-2 text-muted">{result.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </div>

      <Container className="py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <Reveal className="lg:col-span-1">
            <p className="mono-label text-gold">01 / The Problem</p>
            <p className="mt-4 text-sm leading-relaxed text-paper">{study.problem}</p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-1">
            <p className="mono-label text-gold">02 / The System</p>
            <p className="mt-4 text-sm leading-relaxed text-paper">{study.solution}</p>
          </Reveal>

          <Reveal delay={0.16} className="lg:col-span-1">
            <p className="mono-label text-gold">03 / Tech Stack</p>
            <ul className="mt-4 space-y-2">
              {study.techStack.map((tech) => (
                <li key={tech} className="text-sm text-paper">
                  {tech}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <CircuitDivider className="mt-16" />

        <div className="mt-16 text-center">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-paper sm:text-3xl">
              Have a similar problem to solve?
            </h2>
            <div className="mt-7 flex justify-center">
              <Button href="/inquiry">Start a Project</Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </>
  );
}
