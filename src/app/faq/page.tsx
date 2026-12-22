import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Faq } from "@/components/ui/Faq";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionHeading } from "@/components/sections/shared";
import { faqSchema } from "@/lib/schema";
import type { Faq as FaqItem } from "@/content/types";

export const metadata: Metadata = {
  title: { absolute: "Website & App Development FAQ: Cost, Time, SEO | Arjun Agnihotri" },
  description:
    "Answers to common questions about website cost, delivery time, SEO, apps, hosting, payment and support. Plain language for business owners in Kanpur and Delhi.",
  alternates: { canonical: "/faq" },
};

const sections: { title: string; items: FaqItem[] }[] = [
  {
    title: "Cost and payment",
    items: [
      { question: "How much does a website cost?", answer: "A one-page landing page costs ₹8,000 to ₹15,000. A starter website of up to 5 pages costs ₹15,000 to ₹25,000. A business website of up to 10 pages costs ₹30,000 to ₹55,000. You get one fixed price in writing after a free call." },
      { question: "How much does a mobile app cost?", answer: "An Android app usually costs ₹60,000 to ₹2,00,000. An iPhone app costs ₹80,000 to ₹2,50,000. One app for both costs ₹90,000 to ₹3,00,000. The price depends on the features you need." },
      { question: "Are there any hidden charges?", answer: "No. Your quote lists everything. Domain, hosting and third-party fees such as payment gateway charges are paid at actual cost, and I tell you each one before we start." },
      { question: "How does payment work?", answer: "Payment is split into parts, usually a first payment to start, a second after design approval and a last one before launch. The plan is written in your quote." },
    ],
  },
  {
    title: "Time and process",
    items: [
      { question: "How long does it take to build a website?", answer: "A landing page takes 3 to 5 days. A starter website takes 1 to 2 weeks. A business website takes 2 to 3 weeks. An online store takes 3 to 6 weeks. Apps and software take longer." },
      { question: "What do you need from me to start?", answer: "Only a short call and some basic details about your business. A logo, photos and text help, but if you do not have them I can guide you or arrange them." },
      { question: "Can I see progress while you build?", answer: "Yes. You get a working preview link every week, so you can see real progress and ask for changes early." },
      { question: "Can I talk to you in Hindi?", answer: "Yes. We can talk in Hindi or English, on a call or on WhatsApp, whichever you like." },
    ],
  },
  {
    title: "Google, SEO and ads",
    items: [
      { question: "Will my website rank on Google?", answer: "I build every site with proper SEO, but nobody can promise a number one rank. A well-built site with good content gives you a real chance. Results usually start in 3 to 4 months, and more competitive cities like Delhi can take longer." },
      { question: "Can you make a page for Google Ads?", answer: "Yes. I build fast landing pages made for Google Ads, with a clear offer, a short form, call and WhatsApp buttons and conversion tracking, so you do not waste money on ad clicks." },
      { question: "What is local SEO?", answer: "Local SEO helps people near you find you on Google and Google Maps when they search for things like website developer in Kanpur. It includes local keywords, a Google Business Profile and reviews." },
    ],
  },
  {
    title: "After launch",
    items: [
      { question: "Can I edit the website myself?", answer: "Yes. For most business sites I set up a simple way to change text, photos and blog posts yourself, and I show you how." },
      { question: "Who owns the website?", answer: "You do. After the final payment the website, domain and content are yours, and I hand over all logins." },
      { question: "What if something breaks later?", answer: "Problems found soon after launch are fixed for free. After that you can choose a monthly maintenance plan from ₹1,500 per month, or contact me when needed." },
      { question: "Do you provide hosting?", answer: "Yes. I can set up fast hosting, a domain and a business email for ₹3,000 to ₹8,000 per year at actual cost, or work with the hosting you already have." },
    ],
  },
];

const allItems = sections.flatMap((s) => s.items);

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema(allItems)} />
      <Breadcrumbs items={[{ name: "FAQ", path: "/faq" }]} />
      <PageHeader
        eyebrow="FAQ"
        title="Your questions, answered in simple words"
        description="Cost, time, Google ranking, apps and support. If your question is not here, call or WhatsApp me."
      />
      <Container className="max-w-3xl space-y-14 py-14 sm:py-20">
        {sections.map((s) => (
          <section key={s.title}>
            <SectionHeading eyebrow={s.title} title={s.title} />
            <div className="mt-6">
              <Faq items={s.items} schema={false} />
            </div>
          </section>
        ))}
      </Container>
    </>
  );
}
