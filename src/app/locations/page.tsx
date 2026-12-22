import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { serviceAreas } from "@/lib/site-config";

export const metadata: Metadata = {
  title: { absolute: "Website Developer in Kanpur, Delhi & Lucknow | Arjun Agnihotri" },
  description:
    "Website, app and software development in Kanpur, Delhi NCR and Lucknow. Based in Kanpur, working online across India with fixed prices.",
  alternates: { canonical: "/locations" },
};

export default function LocationsPage() {
  const live = serviceAreas.filter((a) => a.live);
  return (
    <>
      <Breadcrumbs items={[{ name: "Locations", path: "/locations" }]} />
      <PageHeader
        eyebrow="Locations"
        title="Based in Kanpur. Working with clients across India."
        description="Most work is done online by video call and WhatsApp, so distance is never a problem. Choose your city to see local details."
      />
      <Container className="py-14 sm:py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {live.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.06}>
              <Link href={`/locations/${a.slug}`} className="card group flex h-full flex-col justify-between p-6">
                <div>
                  <MapPin className="size-5 text-gold" aria-hidden="true" />
                  <h2 className="mt-3 font-display text-2xl font-bold text-paper">{a.city}</h2>
                  <p className="text-sm font-semibold text-muted">{a.state}</p>
                  <p className="mt-3 text-[0.97rem] leading-relaxed text-muted">{a.blurb}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-gold">
                  See services <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-[0.97rem] text-muted">
          Not in these cities? No problem. I also work with clients in Noida, Gurgaon, Bhopal and other cities.{" "}
          <Link href="/inquiry" className="font-semibold text-gold underline underline-offset-4">
            Contact me
          </Link>
          .
        </p>
      </Container>
    </>
  );
}
