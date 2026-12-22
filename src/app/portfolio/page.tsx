import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { caseStudies } from "@/content/case-studies";

export const metadata: Metadata = {
  title: { absolute: "Our Work: Websites for Clinics, News, Finance & Colleges" },
  description:
    "Websites built by Arjun Agnihotri for healthcare, a news channel, a stock-market broker and a college. 20+ websites delivered. See what was built and how.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Our Work", path: "/portfolio" }]} />
      <PageHeader
        eyebrow="Our work"
        title="Websites I have built for real businesses"
        description="Over 20 websites for healthcare, news, finance and education. Client names are private, so ask me on a call and I will share live links and references."
      />
      <Container className="py-14 sm:py-20">
        <div className="grid gap-6 md:grid-cols-2">
          {caseStudies.map((c, i) => (
            <Reveal key={c.slug} delay={Math.min(i * 0.06, 0.2)}>
              <Link href={`/portfolio/${c.slug}`} className="card group flex h-full flex-col p-7">
                <p className="mono-label text-data-blue">{c.industry}</p>
                <h2 className="mt-3 font-display text-2xl font-bold text-paper">{c.title}</h2>
                <p className="mt-3 text-[0.97rem] leading-relaxed text-muted">{c.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {c.techStack.map((t) => (
                    <li key={t} className="rounded-full bg-surface-alt px-3 py-1 text-xs font-semibold text-paper">
                      {t}
                    </li>
                  ))}
                </ul>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-gold">
                  See details <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  );
}
