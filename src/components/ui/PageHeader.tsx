import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { ContactLinks } from "@/components/ui/ContactLinks";

// Top-of-page header used on every inner page. Includes a CTA at the TOP
// (as the GOAL plan asks), so visitors never need to scroll to contact.
export function PageHeader({
  eyebrow,
  title,
  description,
  cta = true,
  ctaLabel = "Get a Free Quote",
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  cta?: boolean;
  ctaLabel?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="relative overflow-hidden border-b border-line bg-noise">
      <div className="bg-jali pointer-events-none absolute -right-16 -top-16 hidden size-80 rotate-12 rounded-full [mask-image:radial-gradient(circle,black,transparent_70%)] sm:block" aria-hidden="true" />
      <Container className="relative py-12 sm:py-16">
        <div className="rise">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="text-balance mt-4 max-w-3xl font-display text-[2rem] font-bold leading-[1.12] text-paper sm:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {description}
            </p>
          )}
          {cta && (
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="/inquiry">{ctaLabel}</Button>
              <ContactLinks />
            </div>
          )}
          {children}
        </div>
      </Container>
    </div>
  );
}
