import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { Faq } from "@/components/ui/Faq";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionHeading } from "@/components/sections/shared";
import { priceList, formatINR, type PriceItem } from "@/content/pricing";
import { services } from "@/lib/site-config";
import type { Faq as FaqItem } from "@/content/types";

export const metadata: Metadata = {
  title: { absolute: "Website & App Development Price List (₹) | Arjun Agnihotri" },
  description:
    "Clear prices in rupees: websites from ₹15,000, online stores from ₹50,000, Android apps from ₹60,000, CRM, ERP and maintenance. Fixed quote after a free call.",
  alternates: { canonical: "/pricing" },
};

const faqs: FaqItem[] = [
  {
    question: "Are these prices final?",
    answer:
      "These are typical ranges. After a free call you get one fixed price in writing. That price does not change unless you ask for extra work, and I tell you the cost before I do it.",
  },
  {
    question: "What is not included in the price?",
    answer:
      "Domain name, hosting, paid plugins and third-party fees (for example payment gateway charges or Play Store fees) are paid at actual cost. I tell you each one in the quote so there are no surprises.",
  },
  {
    question: "How do I pay?",
    answer:
      "Payment is split into parts. Usually a first payment to start, a second after design approval and a last one before launch. The exact plan is in your quote.",
  },
  {
    question: "Why is the price a range?",
    answer:
      "Two websites with the same number of pages can need different work. A booking system, payment or custom design adds time. The range shows the low and high end, and your quote shows the exact amount.",
  },
  {
    question: "Do you give discounts?",
    answer:
      "My prices are already kept fair. For larger projects, repeat clients or bundles (for example website plus SEO), we can talk about a package price on the call.",
  },
];

function unitLabel(p: PriceItem) {
  return p.unit === "per month" ? " / month" : p.unit === "per year" ? " / year" : "";
}

const groups: { title: string; keys: string[] }[] = [
  { title: "Websites", keys: ["landing-page", "starter-website", "business-website", "premium-website", "website-redesign", "ecommerce-website", "web-application"] },
  { title: "Mobile apps", keys: ["android-app", "ios-app", "cross-platform-app"] },
  { title: "Software", keys: ["custom-software", "crm", "erp", "ai-automation"] },
  { title: "Growth, support and design", keys: ["seo-monthly", "maintenance", "hosting", "graphic-design"] },
];

export default function PricingPage() {
  const serviceFor = (key: string) => services.find((s) => s.priceKey === key);
  const offers = priceList
    .filter((p) => p.unit === "one-time")
    .map((p) => ({
      "@type": "Offer",
      name: p.name,
      priceCurrency: "INR",
      price: p.from,
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "INR",
        minPrice: p.from,
        maxPrice: p.to,
      },
    }));

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "OfferCatalog", name: "Website and app development prices", itemListElement: offers }} />
      <Breadcrumbs items={[{ name: "Pricing", path: "/pricing" }]} />
      <PageHeader
        eyebrow="Pricing"
        title="Clear prices in rupees. No hidden charges."
        description="Here are the usual price ranges for everything I build. After a free call, you get one fixed price in writing."
        ctaLabel="Get My Exact Price"
      />

      <Container className="space-y-16 py-14 sm:py-20">
        {groups.map((g) => (
          <section key={g.title}>
            <SectionHeading eyebrow={g.title} title={g.title} />
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {g.keys
                .map((k) => priceList.find((p) => p.key === k))
                .filter((p): p is PriceItem => Boolean(p))
                .map((p, i) => {
                  const svc = serviceFor(p.key);
                  return (
                    <Reveal key={p.key} delay={Math.min(i * 0.05, 0.2)}>
                      <div className="card flex h-full flex-col p-6">
                        <h3 className="font-display text-xl font-bold text-paper">{p.name}</h3>
                        <p className="mt-2 font-display text-2xl font-bold text-gold">
                          {formatINR(p.from)} – {formatINR(p.to)}
                          <span className="text-base font-semibold text-muted">{unitLabel(p)}</span>
                        </p>
                        <p className="mt-1 text-sm font-semibold text-muted">Time: {p.time}</p>
                        <ul className="mt-4 flex-1 space-y-2">
                          {p.includes.map((inc) => (
                            <li key={inc} className="flex gap-2.5 text-[0.95rem] text-paper">
                              <Check className="mt-1 size-4 shrink-0 text-data-blue" aria-hidden="true" />
                              {inc}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-6 flex flex-wrap items-center gap-4">
                          <Button href={`/inquiry${svc ? `?service=${svc.slug}` : ""}`} className="!px-5 !py-2.5 text-sm">
                            Get Quote
                          </Button>
                          {svc && (
                            <Link href={`/services/${svc.slug}`} className="text-sm font-semibold text-gold underline underline-offset-4">
                              Details
                            </Link>
                          )}
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
            </div>
          </section>
        ))}

        <section className="card bg-surface-alt p-7">
          <h2 className="font-display text-2xl font-bold text-paper">What is not included</h2>
          <p className="mt-3 max-w-3xl text-[0.97rem] leading-relaxed text-muted">
            Domain, hosting, paid tools and third-party fees (payment gateway charges, Play Store or App Store fees,
            SMS or WhatsApp API charges) are paid at actual cost. I list each one in your quote.
          </p>
        </section>

        <section className="max-w-3xl">
          <SectionHeading eyebrow="Questions" title="Pricing questions" />
          <div className="mt-8">
            <Faq items={faqs} />
          </div>
        </section>
      </Container>
    </>
  );
}
