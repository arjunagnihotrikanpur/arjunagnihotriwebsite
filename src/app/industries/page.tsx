import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { industries } from "@/content/industries";
import { priceFrom } from "@/content/pricing";

export const metadata: Metadata = {
  title: { absolute: "Websites for Schools, Clinics, Traders & More | Arjun Agnihotri" },
  description:
    "Website and app development for schools, hospitals, real estate, restaurants, manufacturers, coaching institutes and more in Kanpur and Delhi. Fixed prices.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Industries", path: "/industries" }]} />
      <PageHeader
        eyebrow="Industries"
        title="Websites made for your kind of business"
        description="A school, a clinic and a factory need very different websites. Pick your business type to see what I build for it."
      />
      <Container className="py-14 sm:py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((i, idx) => (
            <Reveal key={i.slug} delay={Math.min(idx * 0.04, 0.2)}>
              <Link href={`/industries/${i.slug}`} className="card group flex h-full flex-col justify-between p-6">
                <div>
                  <h2 className="font-display text-xl font-bold text-paper">{i.name}</h2>
                  <p className="mt-2 text-[0.97rem] leading-relaxed text-muted">{i.intro.slice(0, 130).trim()}…</p>
                </div>
                <div className="mt-5 flex items-center justify-between text-sm font-semibold">
                  <span className="text-gold">From {priceFrom(i.priceKey)}</span>
                  <ArrowUpRight className="size-4 text-paper group-hover:text-gold" aria-hidden="true" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  );
}
