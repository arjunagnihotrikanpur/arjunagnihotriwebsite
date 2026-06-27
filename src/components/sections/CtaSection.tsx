import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function CtaSection() {
  return (
    <div className="border-t border-line bg-ink-soft bg-noise">
      <Container className="py-24 text-center sm:py-32">
        <Reveal>
          <h2 className="text-balance mx-auto max-w-3xl font-display text-3xl font-bold text-paper sm:text-5xl">
            Ready to build something that actually scales?
          </h2>
          <p className="mx-auto mt-5 max-w-md text-balance text-sm text-muted sm:text-base">
            We take on a limited number of projects each quarter to keep delivery
            quality high. Tell us what you’re building.
          </p>
          <div className="mt-9 flex justify-center">
            <Button href="/inquiry" variant="primary">
              Start Your Project
            </Button>
          </div>
        </Reveal>
      </Container>
    </div>
  );
}
