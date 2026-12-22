import { Plus } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/schema";
import type { Faq as FaqItem } from "@/content/types";

// FAQ accordion using plain <details> (works without JavaScript, and every
// answer is in the HTML for Google). Also emits FAQPage structured data so
// the questions can appear as rich results.
export function Faq({ items, schema = true }: { items: FaqItem[]; schema?: boolean }) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-surface">
      {schema && <JsonLd data={faqSchema(items)} />}
      {items.map((item) => (
        <details key={item.question} className="faq group px-5 py-1 sm:px-7">
          <summary className="flex items-center justify-between gap-4 py-5 text-left">
            <h3 className="text-base font-semibold text-paper sm:text-lg">{item.question}</h3>
            <Plus
              className="faq-plus size-5 shrink-0 text-gold transition-transform duration-200"
              aria-hidden="true"
            />
          </summary>
          <p className="pb-5 pr-8 text-[0.97rem] leading-relaxed text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
