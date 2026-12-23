import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { TrustBar, SectionHeading } from "@/components/sections/shared";
import {
  ServicesOverview,
  WhyMe,
  PriceTeaser,
  IndustriesGrid,
  ProcessBlock,
  WorkHighlights,
  CitiesBlock,
  LatestPosts,
} from "@/components/sections/HomeSections";
import { Testimonials } from "@/components/sections/Testimonials";
import { Container } from "@/components/ui/Container";
import { Faq } from "@/components/ui/Faq";
import { getAllSitePosts } from "@/lib/all-posts";
import type { Faq as FaqItem } from "@/content/types";

export const metadata: Metadata = {
  title: { absolute: "Website Developer in Kanpur & Delhi | Arjun Agnihotri" },
  description:
    "Website, mobile app and software developer in Kanpur. Serving Delhi and all India. Fixed prices from ₹15,000, simple process, direct talk with the developer. Free call.",
  alternates: { canonical: "/" },
};

const homeFaqs: FaqItem[] = [
  {
    question: "How much does a website cost in Kanpur?",
    answer:
      "A simple website starts at ₹15,000. A full business website usually costs ₹30,000 to ₹55,000. Online stores start at ₹50,000. You get one fixed price in writing after a free call.",
  },
  {
    question: "How long does it take to build a website?",
    answer:
      "A one-page landing page takes 3 to 5 days. A starter website takes 1 to 2 weeks. A full business website takes 2 to 3 weeks. Apps and software take longer, and your quote shows the exact date.",
  },
  {
    question: "Do you work with clients in Delhi and other cities?",
    answer:
      "Yes. I am based in Kanpur and work with clients in Delhi, Lucknow and all over India. We talk on video call and WhatsApp, and I send working previews every week.",
  },
  {
    question: "Will my website rank on Google?",
    answer:
      "I build every site with proper SEO: fast speed, good titles, local keywords and Google Business Profile help. Nobody can promise a top rank, but a well-built site gives you a real chance. Results usually start in 3 to 4 months.",
  },
  {
    question: "Can I edit the website myself after launch?",
    answer:
      "Yes. For most business websites I set up a simple way to change text, photos and blog posts yourself. I also show you how, and I stay on WhatsApp for help.",
  },
  {
    question: "Do you build mobile apps too?",
    answer:
      "Yes. I build Android apps, iPhone apps, and one app that works on both. An Android app usually costs ₹60,000 to ₹2,00,000 depending on the features.",
  },
  {
    question: "What do I need to start?",
    answer:
      "Only an idea and a short call. If you have a logo, photos and text, that helps. If not, I can guide you or arrange a logo and design for you.",
  },
  {
    question: "How do I pay?",
    answer:
      "Payment is split into parts, usually a first payment to start, a second after design approval and a last one at launch. The exact plan is written in your quote.",
  },
];

export default async function HomePage() {
  const posts = await getAllSitePosts();
  return (
    <>
      <Hero />
      <Container className="-mt-6 relative z-10 pb-4 pt-0 sm:-mt-8">
        <TrustBar />
      </Container>
      <ServicesOverview />
      <WhyMe />
      <PriceTeaser />
      <IndustriesGrid />
      <ProcessBlock />
      <WorkHighlights />
      <Testimonials />
      <CitiesBlock />
      <LatestPosts posts={posts} />
      <section className="bg-ink py-16 sm:py-24">
        <Container className="max-w-3xl">
          <SectionHeading
            eyebrow="Common questions"
            title="Questions people ask before they start"
          />
          <div className="mt-8">
            <Faq items={homeFaqs} />
          </div>
        </Container>
      </section>
    </>
  );
}
