import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/sections/shared";
import { services, serviceGroups } from "@/lib/site-config";
import { priceFrom } from "@/content/pricing";

export const metadata: Metadata = {
  title: { absolute: "Website, App & Software Services in Kanpur | Arjun Agnihotri" },
  description:
    "All services: business websites, online stores, Android and iOS apps, CRM, ERP, custom software, SEO and design. Fixed prices from ₹15,000 for Kanpur, Delhi and all India.",
  alternates: { canonical: "/services" },
};

export default function ServicesIndexPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Services", path: "/services" }]} />
      <PageHeader
        eyebrow="Services"
        title="Websites, apps and software for your business"
        description="Choose what you need. Every service has a clear starting price, a delivery time and a fixed quote after a free call."
      />
      <Container className="space-y-16 py-14 sm:py-20">
        {serviceGroups.map((group) => {
          const items = services.filter((s) => s.group === group.id);
          if (items.length === 0) return null;
          return (
            <div key={group.id}>
              <SectionHeading eyebrow={group.label} title={`${group.label} services`} />
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((s, i) => (
                  <Reveal key={s.slug} delay={Math.min(i * 0.05, 0.2)}>
                    <Link href={`/services/${s.slug}`} className="card group flex h-full flex-col justify-between p-6">
                      <div>
                        <h3 className="font-display text-xl font-bold text-paper">{s.name}</h3>
                        <p className="mt-2 text-[0.97rem] leading-relaxed text-muted">{s.summary}</p>
                      </div>
                      <div className="mt-5 flex items-center justify-between text-sm font-semibold">
                        <span className="text-gold">From {priceFrom(s.priceKey)}</span>
                        <ArrowUpRight className="size-4 text-paper group-hover:text-gold" aria-hidden="true" />
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          );
        })}
      </Container>
    </>
  );
}
