import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import {
  SectionHeading,
  PriceRows,
  ProcessSteps,
} from "@/components/sections/shared";
import { mainServices } from "@/lib/site-config";
import { industries } from "@/content/industries";
import { caseStudies } from "@/content/case-studies";
import { priceFrom } from "@/content/pricing";
import { locationContent } from "@/content/locations";
import type { SitePost } from "@/lib/all-posts";

export function ServicesOverview() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="What I build"
          title="Everything your business needs online, from one developer"
          body="Websites, mobile apps, software and Google ranking. Pick one service or combine them."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {mainServices.map((s, i) => (
            <Reveal key={s.slug} delay={Math.min(i * 0.05, 0.25)}>
              <Link
                href={`/services/${s.slug}`}
                className="card group flex h-full flex-col justify-between p-6"
              >
                <div>
                  <p className="mono-label text-data-blue">{s.shortName}</p>
                  <h3 className="mt-3 font-display text-xl font-bold text-paper">
                    {s.name}
                  </h3>
                  <p className="mt-2 text-[0.97rem] leading-relaxed text-muted">
                    {s.summary}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between text-sm font-semibold">
                  <span className="text-gold">
                    From {priceFrom(s.priceKey)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-paper group-hover:text-gold">
                    Learn more{" "}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-sm">
          <Link
            href="/services"
            className="font-semibold text-gold underline underline-offset-4"
          >
            See all 18 services
          </Link>
        </p>
      </Container>
    </Section>
  );
}

const reasons = [
  {
    title: "Fixed price, written down",
    body: "You get one price before we start. If you change the plan, I tell you the cost first.",
  },
  {
    title: "You talk to the developer",
    body: "No sales team in between. The person on your call is the person who builds your project.",
  },
  {
    title: "Simple words, no jargon",
    body: "I explain everything in plain Hindi or English, so you always understand what you are paying for.",
  },
  {
    title: "Made for phones",
    body: "Most of your customers use a phone, often on slow 4G. Your site will load fast and look right on every screen.",
  },
  {
    title: "Ready for Google",
    body: "Every site gets SEO set up properly: titles, speed, local keywords, Google Business Profile help.",
  },
  {
    title: "Support after launch",
    body: "I train you to edit your site and I stay available on WhatsApp if anything breaks.",
  },
];

export function WhyMe() {
  return (
    <Section variant="surface">
      <Container>
        <SectionHeading
          eyebrow="Why work with me"
          title="A simple, honest way to get your website built"
        />
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={Math.min(i * 0.05, 0.25)}>
              <div className="border-l-2 border-marigold pl-5">
                <h3 className="font-display text-xl font-bold text-paper">
                  {r.title}
                </h3>
                <p className="mt-2 text-[0.97rem] leading-relaxed text-muted">
                  {r.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function PriceTeaser() {
  return (
    <Section>
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Clear prices"
            title="You know the cost before you start"
            body="These are typical price ranges. After a free call you get one fixed price in writing."
          />
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button href="/pricing">See All Prices</Button>
            <Button href="/inquiry" variant="secondary">
              Get My Exact Price
            </Button>
          </div>
        </div>
        <PriceRows
          keys={[
            "landing-page",
            "starter-website",
            "business-website",
            "ecommerce-website",
            "android-app",
          ]}
        />
      </Container>
    </Section>
  );
}

export function IndustriesGrid() {
  return (
    <Section variant="surface">
      <Container>
        <SectionHeading
          eyebrow="Who I work with"
          title="Websites for every kind of local business"
          body="Each business needs different pages and features. I build the right ones for yours."
        />
        <div className="mt-10 flex flex-wrap gap-3">
          {industries.map((i) => (
            <Link
              key={i.slug}
              href={`/industries/${i.slug}`}
              className="rounded-full border border-line-strong bg-surface px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:border-gold hover:text-gold"
            >
              {i.name}
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function ProcessBlock() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title="Four easy steps from idea to launch"
        />
        <div className="mt-10">
          <ProcessSteps />
        </div>
        <p className="mt-6 text-sm">
          <Link
            href="/process"
            className="font-semibold text-gold underline underline-offset-4"
          >
            Read the full process
          </Link>
        </p>
      </Container>
    </Section>
  );
}

export function WorkHighlights() {
  return (
    <Section variant="surface">
      <Container>
        <SectionHeading
          eyebrow="My work"
          title="Websites I have built for real businesses"
          body="News, ecommerce, healthcare, manufacturing, finance and education. Open a project to see what was built."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {caseStudies.map((c) => (
            <Link
              key={c.slug}
              href={`/portfolio/${c.slug}`}
              className="card group flex flex-col p-6"
            >
              <p className="mono-label text-data-blue">
                {c.industry} · {c.city}
              </p>
              <h3 className="mt-3 font-display text-xl font-bold text-paper">
                {c.title}
              </h3>
              <p className="mt-2 text-[0.97rem] leading-relaxed text-muted">
                {c.summary}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold">
                See details{" "}
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function CitiesBlock() {
  const cities = [
    { slug: "kanpur", name: "Kanpur", hi: "कानपुर" },
    { slug: "delhi", name: "Delhi NCR", hi: "दिल्ली" },
  ];
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Where I work"
          title="Based in Kanpur. Serving Delhi and all India."
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {cities.map((c) => {
            const content = locationContent[c.slug];
            return (
              <div key={c.slug} className="card p-7">
                <p className="hindi text-sm font-bold text-gold">{c.hi}</p>
                <h3 className="mt-1 font-display text-2xl font-bold text-paper">
                  <Link
                    href={`/locations/${c.slug}`}
                    className="hover:text-gold"
                  >
                    Website &amp; App Development in {c.name}
                  </Link>
                </h3>
                <p className="mt-3 text-[0.97rem] leading-relaxed text-muted">
                  {content.localTouch}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {content.keywordSlugs.slice(0, 4).map((s) => (
                    <li key={s}>
                      <Link
                        href={`/${s}`}
                        className="inline-block rounded-full bg-surface-alt px-3 py-1.5 text-xs font-semibold text-paper hover:text-gold"
                      >
                        {s
                          .replace(/-/g, " ")
                          .replace(/\b\w/g, (m) => m.toUpperCase())}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

export function LatestPosts({ posts }: { posts: SitePost[] }) {
  if (posts.length === 0) return null;
  return (
    <Section variant="surface">
      <Container>
        <div className="flex items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Free guides"
            title="Useful reading for business owners"
          />
          <Link
            href="/blog"
            className="hidden shrink-0 text-sm font-semibold text-gold underline underline-offset-4 sm:block"
          >
            All articles
          </Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="card flex flex-col p-6"
            >
              <p className="mono-label text-data-blue">{p.category}</p>
              <h3 className="mt-3 font-display text-lg font-bold text-paper">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {p.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
