import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

const stages = [
  {
    number: "01",
    phase: "Discovery",
    title: "Audit & Blueprint",
    body: "We map your current process end to end — no generic questionnaires. The result is a written scope and a fixed quote before any code is written.",
  },
  {
    number: "02",
    phase: "Execution",
    title: "Build & Review",
    body: "Weekly check-ins with working previews, not just status updates. You see the system taking shape and can flag changes early, when they're cheap.",
  },
  {
    number: "03",
    phase: "Delivery",
    title: "Launch & Support",
    body: "Go-live includes performance testing and a short training session for your team, plus a support window to catch anything that comes up post-launch.",
  },
];

export function ProcessSection() {
  return (
    <Container className="py-20 sm:py-28">
      <Reveal>
        <Eyebrow>How We Work</Eyebrow>
        <h2 className="text-balance mt-4 max-w-xl font-display text-3xl font-bold text-paper sm:text-4xl">
          A fixed process. No moving goalposts.
        </h2>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {stages.map((stage, index) => (
          <Reveal key={stage.number} delay={index * 0.1}>
            <div className="h-full border border-line bg-surface p-8">
              <p className="mono-label text-gold">{`${stage.number} // ${stage.phase}`}</p>
              <h3 className="mt-5 font-display text-2xl font-bold text-paper">
                {stage.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{stage.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Container>
  );
}
