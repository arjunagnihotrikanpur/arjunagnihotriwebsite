import Link from "next/link";
import {
  Globe,
  Smartphone,
  Boxes,
  Bot,
  TrendingUp,
  Palette,
  ArrowUpRight,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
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

export function ServicesOverview() {
  return (
    <Container className="py-20 sm:py-28">
      <Reveal>
        <Eyebrow>What We Build</Eyebrow>
        <h2 className="text-balance mt-4 max-w-2xl font-display text-3xl font-bold text-paper sm:text-4xl">
          Six disciplines. One engineering standard.
        </h2>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const Icon = icons[service.slug as keyof typeof icons];
          return (
            <Reveal key={service.slug} delay={index * 0.06}>
              <Link
                href={`/services/${service.slug}`}
                className="group flex h-full flex-col justify-between bg-ink p-7 transition-colors hover:bg-surface sm:p-8"
              >
                <div>
                  <Icon className="size-7 text-gold" strokeWidth={1.5} />
                  <h3 className="mt-5 font-display text-xl font-bold text-paper">
                    {service.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {service.summary}
                  </p>
                </div>
                <span className="mono-label mt-6 inline-flex items-center gap-1.5 text-gold opacity-0 transition-opacity group-hover:opacity-100">
                  Learn more <ArrowUpRight className="size-3.5" />
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </Container>
  );
}
