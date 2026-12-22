import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Faq } from "@/components/ui/Faq";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading, CheckList } from "@/components/sections/shared";
import type { Faq as FaqItem } from "@/content/types";

export const metadata: Metadata = {
  title: { absolute: "How I Build Your Website: Simple 6-Step Process | Arjun Agnihotri" },
  description:
    "See how a website or app project works: free call, fixed quote, design, build, launch and support. Weekly previews and plain language, from start to finish.",
  alternates: { canonical: "/process" },
};

const steps = [
  {
    title: "Free call",
    time: "Day 1",
    body: "We talk for 20 to 30 minutes about your business, your customers and what you want from the website or app. I ask simple questions. You do not need to know any technical words.",
    youDo: ["Tell me about your business", "Share websites you like", "Tell me your budget range"],
  },
  {
    title: "Fixed quote",
    time: "Within 1 to 2 days",
    body: "I send a written quote with the price, the pages or features, the delivery date and how payment is split. If you change the plan later, I tell you the cost first.",
    youDo: ["Read the quote and ask questions", "Pay the first part to begin"],
  },
  {
    title: "Content and plan",
    time: "Week 1",
    body: "We decide the pages, the words and the photos. If you do not have text or photos, I guide you or help write simple content.",
    youDo: ["Send logo, photos and basic details", "Approve the page list"],
  },
  {
    title: "Design and build",
    time: "Weeks 1 to 3 (depends on project)",
    body: "I design the look first, you approve it, then I build it. Every week you get a working preview link, so you can see real progress and ask for changes early.",
    youDo: ["Check the weekly preview", "Tell me what to change"],
  },
  {
    title: "Testing and launch",
    time: "Final days",
    body: "I test on many phones and browsers, check the speed, set up Google tools and then launch your site on your own domain.",
    youDo: ["Final check and approval", "Pay the last part"],
  },
  {
    title: "Training and support",
    time: "After launch",
    body: "I show you how to update your website. I also fix any problem found after launch. You can stay on a monthly maintenance plan, or contact me only when needed.",
    youDo: ["Learn to edit your content", "Tell me if anything looks wrong"],
  },
];

const faqs: FaqItem[] = [
  {
    question: "Do I need to know technical things?",
    answer:
      "No. I explain everything in simple words, in Hindi or English. You only need to tell me about your business. I take care of the technical work.",
  },
  {
    question: "What if I want changes after the design is approved?",
    answer:
      "Small changes are fine and free. If a change means a big new feature or a different plan, I tell you the extra cost first, and I only start after you say yes.",
  },
  {
    question: "Who owns the website after it is built?",
    answer:
      "You do. After the final payment, the website, domain and content belong to you. I hand over all logins so you are never stuck.",
  },
  {
    question: "What if I am busy and cannot reply quickly?",
    answer:
      "That is common. I keep the work moving and wait only for the things I need from you, like photos or approvals. A short WhatsApp message is enough.",
  },
];

export default function ProcessPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "How I Work", path: "/process" }]} />
      <PageHeader
        eyebrow="How I work"
        title="A simple process, from first call to launch"
        description="You always know what is happening, what it costs and what comes next."
      />
      <Container className="max-w-4xl space-y-6 py-14 sm:py-20">
        {steps.map((s, i) => (
          <Reveal key={s.title}>
            <div className="card grid gap-6 p-6 sm:grid-cols-[auto_1fr] sm:p-8">
              <span className="flex size-12 items-center justify-center rounded-full bg-gold font-display text-xl font-bold text-on-gold">
                {i + 1}
              </span>
              <div>
                <div className="flex flex-wrap items-baseline gap-x-4">
                  <h2 className="font-display text-2xl font-bold text-paper">{s.title}</h2>
                  <span className="mono-label text-data-blue">{s.time}</span>
                </div>
                <p className="mt-3 text-[1rem] leading-relaxed text-muted">{s.body}</p>
                <p className="mono-label mt-5 text-gold">What you do</p>
                <div className="mt-2">
                  <CheckList items={s.youDo} />
                </div>
              </div>
            </div>
          </Reveal>
        ))}

        <div className="pt-8">
          <SectionHeading eyebrow="Questions" title="About the process" />
          <div className="mt-8">
            <Faq items={faqs} />
          </div>
        </div>
      </Container>
    </>
  );
}
