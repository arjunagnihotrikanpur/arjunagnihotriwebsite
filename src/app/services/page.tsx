import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Globe,
  Smartphone,
  Boxes,
  Bot,
  TrendingUp,
  Palette,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/lib/site-config";

const icons = {
  "web-development": Globe,
  "app-development": Smartphone,
  "custom-software-solutions": Boxes,
  "ai-automation": Bot,
  "seo-brand-boost": TrendingUp,
  "graphic-design": Palette,
};

export const metadata: Metadata = {
  title: "Services — Web, App, Software & AI Development",
  description:
    "Web development, app development, custom software, AI automation, and SEO services for businesses in Kanpur, Lucknow, and Delhi.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Services", path: "/services" }]} />
      <PageHeader
        eyebrow="Capabilities"
        title="Engineered systems, across Six disciplines."
        description="Each service is built on the same standard: custom architecture, fixed scope, and a fixed price — no generic templates."
      />
      <Container className="py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {services.map((service, index) => {
            const Icon = icons[service.slug as keyof typeof icons];
            return (
              <Reveal key={service.slug} delay={index * 0.06}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col justify-between border border-line bg-surface p-8 transition-colors hover:border-gold-dim"
                >
                  <div>
                    <Icon className="size-7 text-gold" strokeWidth={1.5} />
                    <h2 className="mt-5 font-display text-2xl font-bold text-paper">
                      {service.name}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {service.summary}
                    </p>
                  </div>
                  <span className="mono-label mt-6 inline-flex items-center gap-1.5 text-gold">
                    Explore <ArrowUpRight className="size-3.5" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </>
  );
}
