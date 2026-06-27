import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { caseStudies } from "@/lib/case-studies";

export const metadata: Metadata = {
  title: "Portfolio — Case Studies",
  description:
    "Real-world systems built for businesses in Kanpur, Lucknow, and Delhi — manufacturing, retail, and logistics case studies with measurable results.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Portfolio", path: "/portfolio" }]} />
      <PageHeader
        eyebrow="Case Studies"
        title="Systems built for real operations."
        description="A look at the problems we've solved, the systems we built, and the measurable results that followed."
      />
      <Container className="py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-6">
          {caseStudies.map((study, index) => (
            <Reveal key={study.slug} delay={index * 0.06}>
              <Link
                href={`/portfolio/${study.slug}`}
                className="group grid grid-cols-1 gap-6 border border-line bg-surface p-8 transition-colors hover:border-gold-dim sm:grid-cols-3 sm:p-10"
              >
                <div className="sm:col-span-2">
                  <p className="mono-label text-data-blue">
                    {study.industry} · {study.city}
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-bold text-paper">
                    {study.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {study.summary}
                  </p>
                  <span className="mono-label mt-6 inline-flex items-center gap-1.5 text-gold">
                    View Case Study <ArrowUpRight className="size-3.5" />
                  </span>
                </div>
                <div className="flex flex-col justify-center gap-5 border-t border-line pt-6 sm:border-t-0 sm:border-l sm:pl-6 sm:pt-0">
                  {study.results.map((result) => (
                    <div key={result.label}>
                      <p className="font-display text-2xl font-bold text-gold">
                        {result.value}
                      </p>
                      <p className="mono-label mt-1 text-muted">{result.label}</p>
                    </div>
                  ))}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>

      <div className="border-t border-line bg-ink-soft">
        <Container className="py-16 text-center sm:py-20">
          <Reveal>
            <h2 className="text-balance mx-auto max-w-2xl font-display text-3xl font-bold text-paper sm:text-4xl">
              Want to be our next case study?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-balance text-sm text-muted sm:text-base">
              Tell us what you’re building and we’ll scope it with the same rigor as the
              work above.
            </p>
            <div className="mt-8 flex justify-center">
              <Button href="/inquiry">Start a Project</Button>
            </div>
          </Reveal>
        </Container>
      </div>
    </>
  );
}
