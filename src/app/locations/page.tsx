import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { serviceAreas } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Locations We Serve",
  description:
    "Web, app, and AI development services in Kanpur, Lucknow, and Delhi, expanding to Noida, Bhopal, and Gurgaon.",
  alternates: { canonical: "/locations" },
};

export default function LocationsPage() {
  const live = serviceAreas.filter((area) => area.live);
  const upcoming = serviceAreas.filter((area) => !area.live);

  return (
    <>
      <Breadcrumbs items={[{ name: "Locations", path: "/locations" }]} />
      <PageHeader
        eyebrow="Where We Work"
        title="Built locally. Engineered to the same standard everywhere."
        description="Currently serving three cities directly, with more on the way as we grow."
      />
      <Container className="py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {live.map((area, index) => (
            <Reveal key={area.slug} delay={index * 0.08}>
              <Link
                href={`/locations/${area.slug}`}
                className="group flex h-full flex-col justify-between border border-line bg-surface p-8 transition-colors hover:border-gold-dim"
              >
                <div>
                  <MapPin className="size-6 text-gold" strokeWidth={1.5} />
                  <h2 className="mt-5 font-display text-2xl font-bold text-paper">
                    {area.city}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{area.blurb}</p>
                </div>
                <span className="mono-label mt-6 inline-flex items-center gap-1.5 text-gold">
                  View City Page <ArrowUpRight className="size-3.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 border-t border-line pt-10">
          <Reveal>
            <p className="mono-label text-muted">Expanding Soon</p>
          </Reveal>
          <div className="mt-6 flex flex-wrap gap-3">
            {upcoming.map((area) => (
              <span
                key={area.slug}
                className="mono-label border border-line px-4 py-2 text-muted"
              >
                {area.city}, {area.state}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </>
  );
}
