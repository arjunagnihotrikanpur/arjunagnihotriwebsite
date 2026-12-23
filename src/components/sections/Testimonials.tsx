import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/sections/shared";
import { testimonials } from "@/content/testimonials";

export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <Section>
      <Container>
        <SectionHeading eyebrow="Client words" title="What my clients say" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <Reveal key={t.name + t.quote.slice(0, 12)}>
              <figure className="card flex h-full flex-col p-6">
                <blockquote className="text-[0.98rem] leading-relaxed text-paper">“{t.quote}”</blockquote>
                <figcaption className="mt-4 text-sm">
                  <span className="font-semibold text-paper">{t.name}</span>
                  <span className="text-muted"> · {t.role}</span>
                  {t.source && <span className="mono-label mt-1 block text-data-blue">{t.source}</span>}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
