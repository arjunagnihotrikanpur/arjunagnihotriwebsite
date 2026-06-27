import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

export function HomeIntro() {
  return (
    <Container className="py-16 sm:py-20">
      <Reveal>
        <Eyebrow>In Simple Words</Eyebrow>
        <h2 className="text-balance mt-4 max-w-2xl font-display text-2xl font-bold text-paper sm:text-3xl">
          What we actually do for your business.
        </h2>
        <div className="mt-6 max-w-2xl space-y-4 text-sm leading-relaxed text-muted sm:text-base">
          <p>
            If you run a shop, factory, clinic, or any local business in Kanpur, Lucknow,
            or Delhi, your customers are searching for you on Google and WhatsApp before
            they ever walk in. If your website is slow, hard to use on a phone, or simply
            doesn&apos;t exist yet, you&apos;re losing those customers to a competitor who
            shows up first.
          </p>
          <p>
            We are a web development and app development company that builds your
            website, your mobile app, and your day-to-day business software — all in one
            place, so everything looks and works the same way. We also handle SEO (so
            people searching &quot;web developer in Kanpur&quot; or similar terms actually
            find your business), AI automation (so repetitive tasks get done without
            extra staff), and graphic design (so your logo, banners, and social media
            posts look professional).
          </p>
          <p>
            No confusing technical jargon, no hidden costs. You tell us what your
            business needs, we give you a clear price and a clear timeline, and we build
            it.
          </p>
        </div>
      </Reveal>
    </Container>
  );
}
