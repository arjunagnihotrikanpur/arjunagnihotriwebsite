import { Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/lib/testimonials";

export function Testimonials() {
  return (
    <div className="border-y border-line bg-ink-soft">
      <Container className="py-20 sm:py-28">
        <Reveal>
          <Eyebrow>From Clients</Eyebrow>
          <h2 className="text-balance mt-4 max-w-xl font-display text-3xl font-bold text-paper sm:text-4xl">
            What businesses say after launch.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2">
          {testimonials.map((t, index) => (
            <Reveal key={t.name} delay={index * 0.06}>
              <figure className="h-full bg-ink-soft p-7 sm:p-8">
                <div className="flex gap-0.5 text-gold" aria-hidden="true">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="size-3.5 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-paper">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mono-label mt-5 text-muted">
                  {t.name} — {t.role}, {t.business} ({t.city})
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </div>
  );
}
