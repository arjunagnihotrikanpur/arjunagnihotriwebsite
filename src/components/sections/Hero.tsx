import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { StatCounter } from "@/components/ui/StatCounter";
import { HeroCircuitAnimation } from "@/components/sections/HeroCircuitAnimation";

export function Hero() {
  return (
    <div className="relative overflow-hidden border-b border-line bg-noise">
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] h-[420px] w-[420px] rounded-full opacity-[0.18] blur-3xl"
        style={{ background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)" }}
        aria-hidden="true"
      />
      <HeroCircuitAnimation />
      <Container className="relative pt-20 pb-24 sm:pt-28 sm:pb-32">
        <Reveal>
          <Eyebrow>Kanpur-Based / Web · App · AI Systems</Eyebrow>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="text-balance mt-6 max-w-4xl font-display text-[2.6rem] leading-[1.05] font-bold text-paper sm:text-6xl lg:text-7xl">
            We build systems,
            <br />
            not just websites.
          </h1>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-6 max-w-xl text-balance text-base leading-relaxed text-muted sm:text-lg">
            Web development, app development, and AI automation for businesses in
            Kanpur, Lucknow, and Delhi — engineered to load fast, rank higher, and
            actually move your business forward.
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button href="/inquiry" variant="primary">
              Start a Project
            </Button>
            <Button href="/portfolio" variant="secondary">
              View Our Work
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.32}>
          <div className="mt-20 grid grid-cols-2 gap-8 border-t border-line pt-10 sm:grid-cols-4">
            <StatCounter value={40} suffix="+" label="Systems Shipped" tone="blue" />
            <StatCounter value={12} suffix="+" label="Industries Served" tone="gold" />
            <StatCounter value={99} suffix="%" decimals={1} label="Uptime Delivered" tone="blue" />
            <StatCounter value={3} suffix=" Cities" label="Actively Serving" tone="gold" />
          </div>
        </Reveal>
      </Container>
    </div>
  );
}
