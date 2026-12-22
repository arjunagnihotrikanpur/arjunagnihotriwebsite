import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const full: Crumb[] = [{ name: "Home", path: "/" }, ...items];

  return (
    <nav aria-label="Breadcrumb" className="border-b border-line bg-ink-soft/60">
      <JsonLd data={breadcrumbSchema(full)} />
      <Container className="flex flex-wrap items-center gap-x-2 gap-y-1 py-3 text-[0.8rem]">
        {full.map((crumb, index) => {
          const isLast = index === full.length - 1;
          return (
            <span key={crumb.path} className="flex items-center gap-2">
              {index > 0 && <ChevronRight className="size-3 text-muted-dim" aria-hidden="true" />}
              {isLast ? (
                <span aria-current="page" className="font-semibold text-gold">
                  {crumb.name}
                </span>
              ) : (
                <Link href={crumb.path} className="text-muted hover:text-paper transition-colors">
                  {crumb.name}
                </Link>
              )}
            </span>
          );
        })}
      </Container>
    </nav>
  );
}
