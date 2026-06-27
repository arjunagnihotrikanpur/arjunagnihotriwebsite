import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="border-b border-line bg-noise">
      <Container className="py-16 sm:py-20">
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="text-balance mt-5 max-w-3xl font-display text-4xl font-bold text-paper sm:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-xl text-balance text-sm leading-relaxed text-muted sm:text-base">
              {description}
            </p>
          )}
        </Reveal>
      </Container>
    </div>
  );
}
