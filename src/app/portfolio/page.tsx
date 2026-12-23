import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import Image from "next/image";
import { caseStudies } from "@/content/case-studies";
import { getCaseImages } from "@/lib/case-images";

export const metadata: Metadata = {
  title: {
    absolute:
      "Our Work: Websites & Apps for Real Businesses in Kanpur and Delhi",
  },
  description:
    "Real projects by Arjun Agnihotri: a news channel website and app, an online watch store, a healthcare site and a manufacturer site, in Kanpur and Delhi. 20+ websites delivered.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Our Work", path: "/portfolio" }]} />
      <PageHeader
        eyebrow="Our work"
        title="Websites I have built for real businesses"
        description="Over 20 websites and apps for healthcare, news, ecommerce, manufacturing, finance and education. Open any project to see what was built, or visit the live site."
      />
      <Container className="py-14 sm:py-20">
        <div className="grid gap-6 md:grid-cols-2">
          {caseStudies.map((c, i) => (
            <Reveal key={c.slug} delay={Math.min(i * 0.06, 0.2)}>
              <Link
                href={`/portfolio/${c.slug}`}
                className="card group flex h-full flex-col overflow-hidden p-0"
              >
                {getCaseImages(c.imageBase)[0] && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt">
                    <Image
                      src={getCaseImages(c.imageBase)[0]}
                      alt={`${c.client ?? c.title} website screenshot`}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-7">
                  <p className="mono-label text-data-blue">
                    {c.industry} · {c.city}
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-bold text-paper">
                    {c.title}
                  </h2>
                  <p className="mt-3 text-[0.97rem] leading-relaxed text-muted">
                    {c.summary}
                  </p>
                  {c.techStack.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {c.techStack.map((t) => (
                        <li
                          key={t}
                          className="rounded-full bg-surface-alt px-3 py-1 text-xs font-semibold text-paper"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-gold">
                    See details{" "}
                    <ArrowRight
                      className="size-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  );
}
