import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Faq } from "@/components/ui/Faq";
import { ContactLinks } from "@/components/ui/ContactLinks";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { QuickContactForm } from "@/components/sections/QuickContactForm";
import { PriceRows, ProcessSteps, SectionHeading, TrustBar } from "@/components/sections/shared";
import { landingPages, getLandingPage } from "@/content/landing-pages";
import { siteConfig } from "@/lib/site-config";

// Google Ads landing pages. Hidden from Google Search (noindex) on purpose.
// The page links to Privacy and Terms (Google Ads asks for this).
export const dynamicParams = false;

export function generateStaticParams() {
  return landingPages.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getLandingPage(slug);
  if (!page) return {};
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    robots: { index: false, follow: true },
    alternates: { canonical: `/lp/${slug}` },
  };
}

export default async function LandingPageView({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getLandingPage(slug);
  if (!page) notFound();

  const wa = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(page.whatsappMessage)}`;
  const place = `lp-${slug}`;

  return (
    <div className="pb-20 sm:pb-0">
      {/* Simple top bar: logo, call and WhatsApp only. No menu, so visitors stay on the offer. */}
      <header className="border-b border-line bg-ink">
        <Container className="flex h-16 items-center justify-between">
          <span className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-full bg-gold font-display text-lg font-bold text-on-gold">A</span>
            <span className="font-display text-base font-bold text-paper">{siteConfig.displayName}</span>
          </span>
          <div className="hidden items-center gap-3 sm:flex">
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm font-semibold text-paper hover:border-gold"
            >
              <Phone className="size-4 text-gold" aria-hidden="true" /> {siteConfig.phoneDisplay}
            </a>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#128C4A] px-4 py-2 text-sm font-semibold text-white"
            >
              <WhatsAppIcon className="size-4" /> WhatsApp
            </a>
          </div>
        </Container>
      </header>

      <section className="relative overflow-hidden border-b border-line bg-noise">
        <Container className="grid gap-10 py-10 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="rise">
            <p className="mono-label text-gold">{page.kicker}</p>
            <h1 className="text-balance mt-3 font-display text-[2rem] font-bold leading-[1.12] text-paper sm:text-5xl">
              {page.headline}
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{page.subhead}</p>
            <ul className="mt-6 space-y-2.5">
              {page.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-[1rem] text-paper">
                  <Check className="mt-1 size-4 shrink-0 text-data-blue" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
            <ContactLinks place={place} className="mt-6" message={page.whatsappMessage} />
          </div>

          <div id="quote" className="rise rounded-3xl border border-line bg-surface p-6 shadow-lg sm:p-8" style={{ animationDelay: "0.1s" }}>
            <p className="hindi text-sm font-bold text-gold">मुफ़्त कॉल</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-paper">Get your free quote</h2>
            <p className="mb-5 mt-2 text-sm text-muted">Leave your number. I will call you back with a fixed price.</p>
            <QuickContactForm place={place} buttonLabel="Get My Free Quote" />
          </div>
        </Container>
      </section>

      <Container className="py-10">
        <TrustBar />
      </Container>

      <Container className="py-10 sm:py-14">
        <div className="grid gap-5 md:grid-cols-3">
          {page.benefits.map((b) => (
            <div key={b.title} className="card p-6">
              <span className="mb-3 block size-2.5 rotate-45 bg-marigold" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold text-paper">{b.title}</h3>
              <p className="mt-2 text-[0.97rem] leading-relaxed text-muted">{b.body}</p>
            </div>
          ))}
        </div>
      </Container>

      <Container className="py-10 sm:py-14">
        <SectionHeading eyebrow="Prices" title="Clear prices in rupees" body="Typical ranges. You get one fixed price in writing after a free call." />
        <div className="mt-6 max-w-3xl">
          <PriceRows keys={page.priceKeys} />
        </div>
      </Container>

      <Container className="py-10 sm:py-14">
        <SectionHeading eyebrow="How it works" title="Four easy steps" />
        <div className="mt-8">
          <ProcessSteps />
        </div>
      </Container>

      <Container className="max-w-3xl py-10 sm:py-14">
        <SectionHeading eyebrow="Questions" title="Quick answers" />
        <div className="mt-6">
          <Faq items={page.faqs} />
        </div>
      </Container>

      <section className="bg-paper text-ink">
        <Container className="grid gap-8 py-12 sm:py-16 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-balance font-display text-3xl font-bold leading-tight">Ready to start? Talk to me today.</h2>
            <p className="mt-3 opacity-80">Free call. Fixed price. Hindi or English.</p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${siteConfig.phone}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-semibold text-on-gold"
              >
                <Phone className="size-4" aria-hidden="true" /> Call {siteConfig.phoneDisplay}
              </a>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#128C4A] px-6 py-3.5 font-semibold text-white"
              >
                <WhatsAppIcon className="size-4" /> WhatsApp me
              </a>
            </div>
          </div>
          <div className="rounded-3xl bg-ink p-6 text-paper">
            <QuickContactForm place={`${place}-bottom`} buttonLabel="Call Me Back" />
          </div>
        </Container>
      </section>

      <footer className="border-t border-line bg-ink-soft">
        <Container className="flex flex-col gap-2 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name} · Kanpur, Uttar Pradesh
          </p>
          <nav className="flex gap-5" aria-label="Legal">
            <Link href="/privacy-policy" className="hover:text-gold">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-gold">Terms</Link>
            <Link href="/" className="hover:text-gold">Main website</Link>
          </nav>
        </Container>
      </footer>
    </div>
  );
}
