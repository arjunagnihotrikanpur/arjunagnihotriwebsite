import Image from "next/image";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ContactLinks } from "@/components/ui/ContactLinks";
import { siteConfig } from "@/lib/site-config";

// Home page hero. Plain CSS animation only (no animation library) so the
// main text paints immediately — good for Google speed scores and ad quality.
export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-noise">
      <div
        className="bg-jali pointer-events-none absolute -left-24 top-10 hidden size-[28rem] rounded-full [mask-image:radial-gradient(circle,black,transparent_68%)] lg:block"
        aria-hidden="true"
      />
      <Container className="relative grid items-center gap-12 py-12 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
        <div className="rise">
          <p className="hindi text-lg font-bold text-gold">नमस्ते 🙏</p>
          <h1 className="text-balance mt-3 font-display text-[2.15rem] font-bold leading-[1.1] text-paper sm:text-5xl lg:text-[3.4rem]">
            Website &amp; App Developer in <span className="text-gold">Kanpur</span> and{" "}
            <span className="text-gold">Delhi</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            I build fast, simple websites and mobile apps that bring you customers. Fixed price. No hidden
            charges. You talk directly to the developer.
          </p>

          <ul className="mt-6 space-y-2.5 text-[0.97rem] text-paper">
            {[
              "Websites from ₹15,000, ready in 1 to 2 weeks",
              "Built to show on Google and work on every phone",
              "Free first call, in Hindi or English",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2.5">
                <Check className="mt-1 size-4 shrink-0 text-data-blue" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/inquiry">Get a Free Quote</Button>
            <Button href="/pricing" variant="secondary">
              See Prices
            </Button>
          </div>
          <ContactLinks place="hero" className="mt-5" />
        </div>

        <div className="rise relative mx-auto w-full max-w-sm lg:max-w-none" style={{ animationDelay: "0.12s" }}>
          <div className="relative mx-auto w-[82%] sm:w-[72%] lg:w-[84%]">
            {/* Arch frame (jharokha) with a thin offset outline */}
            <div className="arch absolute inset-0 translate-x-3 translate-y-3 border-2 border-marigold" aria-hidden="true" />
            <div className="arch relative aspect-[4/5] overflow-hidden bg-surface-alt">
              <Image
                src="/images/arjun-agnihotri.jpg"
                alt={`${siteConfig.displayName}, website and app developer in Kanpur`}
                fill
                priority
                sizes="(min-width: 1024px) 380px, 70vw"
                className="object-cover object-[50%_20%]"
              />
            </div>
            <div className="absolute -left-3 bottom-8 rounded-2xl border border-line bg-surface px-4 py-3 shadow-lg sm:-left-8">
              <p className="font-display text-2xl font-bold text-gold">{siteConfig.stats.websitesBuilt}</p>
              <p className="text-xs font-semibold text-muted">websites built</p>
            </div>
            <div className="absolute -right-2 top-10 rounded-2xl border border-line bg-surface px-4 py-3 shadow-lg sm:-right-8">
              <p className="text-sm font-bold text-paper">Kanpur · Delhi</p>
              <p className="text-xs font-semibold text-muted">and all India</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
