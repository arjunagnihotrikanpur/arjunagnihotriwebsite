import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="hindi text-lg font-bold text-gold">अरे! पेज नहीं मिला</p>
      <h1 className="text-balance mt-3 font-display text-4xl font-bold text-paper sm:text-5xl">
        This page was not found
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
        The link may be old or wrong. Go to the home page, or tell me what you were looking for.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href="/">Go to Home</Button>
        <Button href="/services" variant="secondary">
          See Services
        </Button>
        <Button href="/inquiry" variant="secondary">
          Contact Me
        </Button>
      </div>
    </Container>
  );
}
