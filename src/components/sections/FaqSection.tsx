"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/schema";

const faqs = [
  {
    question: "How much does a website cost in Kanpur?",
    answer:
      "Most small-business websites we build in Kanpur fall between ₹25,000 and ₹1,50,000 depending on the number of pages, whether you need a custom design, and whether the site needs e-commerce or booking features. You'll get a fixed quote after a short discovery call — never an open-ended estimate.",
  },
  {
    question: "Do you build apps for both Android and iOS?",
    answer:
      "Yes. Depending on your budget and timeline, we either build cross-platform with React Native (one codebase, both stores) or go fully native with Swift and Kotlin when performance demands it.",
  },
  {
    question: "What does 'AI automation' actually mean for a small business?",
    answer:
      "In practice, it usually means removing repetitive manual work — automatically sorting incoming WhatsApp or email inquiries, generating reports from your existing data, or building a simple internal chatbot trained on your own documents. We scope this around a specific task you're currently doing by hand.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "A standard business website takes 2–4 weeks. Custom software or apps with more moving parts typically run 6–12 weeks. You'll get a specific timeline as part of your fixed quote, not a vague range.",
  },
  {
    question: "Do you provide support after the site or app goes live?",
    answer:
      "Yes. Every project includes a post-launch support window, and ongoing maintenance plans are available if you want continued updates, monitoring, and small changes handled without re-negotiating scope each time.",
  },
  {
    question: "Will I get a proper bill or GST invoice for payment?",
    answer:
      "Yes — every payment comes with a proper invoice you can use for your business accounts. No cash-only or informal arrangements.",
  },
  {
    question: "Can I pay in parts instead of all at once?",
    answer:
      "Yes, most projects are split into milestones — for example, a part at the start, a part midway, and the rest on delivery — so you're never paying the full amount upfront before seeing any work.",
  },
  {
    question: "I'm not very comfortable with English — can we talk in Hindi?",
    answer:
      "Of course. Calls and WhatsApp conversations are fine in Hindi or English, whichever is easier for you. Project documents are usually in English since that's the technical standard, but we'll walk you through anything you need explained.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Container className="py-20 sm:py-28">
      <JsonLd data={faqSchema(faqs)} />
      <Reveal>
        <Eyebrow>Frequently Asked</Eyebrow>
        <h2 className="text-balance mt-4 max-w-xl font-display text-3xl font-bold text-paper sm:text-4xl">
          Questions we get before a project starts.
        </h2>
      </Reveal>

      <div className="mt-12 max-w-3xl border-t border-line">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={faq.question} className="border-b border-line">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 py-6 text-left"
              >
                <span className="font-display text-lg font-bold text-paper sm:text-xl">
                  {faq.question}
                </span>
                <Plus
                  className={`size-5 shrink-0 text-gold transition-transform duration-200 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-sm leading-relaxed text-muted">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </Container>
  );
}
