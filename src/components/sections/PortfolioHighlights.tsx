import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { caseStudies } from "@/lib/case-studies";

export function PortfolioHighlights() {
  const featured = caseStudies.slice(0, 2);

  return (
    <Container className="py-20 sm:py-28">
      <Reveal>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>Select Work</Eyebrow>
            <h2 className="text-balance mt-4 max-w-xl font-display text-3xl font-bold text-paper sm:text-4xl">
              Systems built for real operations, not demos.
            </h2>
          </div>
          <Button href="/portfolio" variant="secondary" className="self-start sm:self-auto">
            View All Case Studies
          </Button>
        </div>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {featured.map((study, index) => (
          <Reveal key={study.slug} delay={index * 0.1}>
            <Link
              href={`/portfolio/${study.slug}`}
              className="group block border border-line bg-surface p-8 transition-colors hover:border-gold-dim sm:p-10"
            >
              <p className="mono-label text-data-blue">
                {study.industry} · {study.city}
              </p>
              <h3 className="mt-4 font-display text-2xl font-bold text-paper">
                {study.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{study.summary}</p>
              <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6">
                {study.results.slice(0, 2).map((result) => (
                  <div key={result.label}>
                    <p className="font-display text-2xl font-bold text-gold">
                      {result.value}
                    </p>
                    <p className="mono-label mt-1 text-muted">{result.label}</p>
                  </div>
                ))}
              </div>
              <span className="mono-label mt-7 inline-flex items-center gap-1.5 text-paper opacity-80 transition-opacity group-hover:text-gold group-hover:opacity-100">
                View Case Study <ArrowUpRight className="size-3.5" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </Container>
  );
}
