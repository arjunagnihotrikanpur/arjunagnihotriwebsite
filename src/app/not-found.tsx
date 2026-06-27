import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <p className="mono-label border border-line px-3 py-1.5 text-gold">Error 404</p>
      <h1 className="text-balance mt-6 font-display text-4xl font-bold text-paper sm:text-6xl">
        Page Not Found
      </h1>
      <p className="mt-5 max-w-md text-balance text-sm leading-relaxed text-muted sm:text-base">
        The page you’re looking for doesn’t exist or may have moved.
      </p>
      <div className="mt-9 flex flex-col gap-4 sm:flex-row">
        <Button href="/" variant="primary">
          Return Home
        </Button>
        <Button href="/portfolio" variant="secondary">
          View Case Studies
        </Button>
      </div>
    </Container>
  );
}
