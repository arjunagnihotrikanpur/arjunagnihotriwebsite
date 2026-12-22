import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionHeading, CheckList, TrustBar } from "@/components/sections/shared";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: { absolute: "About Arjun Agnihotri | Website & App Developer in Kanpur" },
  description:
    "Meet Arjun Agnihotri, a freelance website and app developer from Kanpur. 20+ websites built for clinics, a news channel, a stock broker and a college. Direct, honest, fixed price.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: siteConfig.founder,
          jobTitle: "Website and Mobile App Developer",
          url: `${siteConfig.url}/about`,
          image: `${siteConfig.url}/images/arjun-agnihotri.jpg`,
          address: { "@type": "PostalAddress", addressLocality: "Kanpur", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
          sameAs: Object.values(siteConfig.social),
        }}
      />
      <Breadcrumbs items={[{ name: "About", path: "/about" }]} />
      <PageHeader
        eyebrow="About me"
        title="Hi, I am Arjun. I build websites and apps for businesses like yours."
        description="I am a freelance developer from Kanpur. I work directly with business owners, in simple language, with a fixed price."
      />

      <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <Reveal>
          <div className="relative mx-auto w-[75%] max-w-sm lg:w-full">
            <div className="arch absolute inset-0 translate-x-3 translate-y-3 border-2 border-marigold" aria-hidden="true" />
            <div className="arch relative aspect-[4/5] overflow-hidden bg-surface-alt">
              <Image
                src="/images/arjun-agnihotri.jpg"
                alt="Arjun Agnihotri, website and app developer in Kanpur"
                fill
                sizes="(min-width: 1024px) 400px, 70vw"
                className="object-cover object-[50%_20%]"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="space-y-5 text-[1.02rem] leading-relaxed text-paper">
            <p>
              I build websites, mobile apps and business software. In the last few years I have built{" "}
              <strong>{siteConfig.stats.websitesBuilt} websites</strong> for real businesses, including healthcare, a
              news channel, a stock-market broker and a college.
            </p>
            <p>
              Almost all my clients came to me by word of mouth, and most of them came back for more work. I
              think that is the best proof of good work.
            </p>
            <p>
              Most of my work is done online by video call and WhatsApp. This makes it easy for clients in
              Kanpur, Delhi and other cities to work with me, and it keeps my prices fair.
            </p>
            <p className="hindi text-base font-semibold text-gold">आप हिंदी में बात कर सकते हैं। मैं आसान भाषा में समझाता हूँ।</p>
          </div>
        </Reveal>
      </Container>

      <Container className="pb-6">
        <TrustBar />
      </Container>

      <Container className="py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="How I work" title="My promise to every client" />
            <div className="mt-6">
              <CheckList
                items={[
                  "A fixed price in writing before we start",
                  "You always talk directly to me, the developer",
                  "Weekly previews, so you see real progress",
                  "Simple words, no technical jargon",
                  "You own your website, domain and content",
                  "Help on WhatsApp after the launch",
                ]}
              />
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="What I build with" title="Modern, fast technology" />
            <p className="mt-6 text-[1.02rem] leading-relaxed text-muted">
              I use tools like Next.js, React, Node.js, Firebase and Tailwind CSS to build websites that load
              fast, work well on phones and are easy for Google to read. For mobile apps I use React Native and
              native Android and iOS when needed. You do not need to know any of this. I choose what is best for
              your business and explain it in simple words.
            </p>
          </div>
        </div>
      </Container>
    </>
  );
}
