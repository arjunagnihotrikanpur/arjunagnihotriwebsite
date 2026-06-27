import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const full: Crumb[] = [{ name: "Home", path: "/" }, ...items];

  return (
    <div className="border-b border-line">
      <JsonLd data={breadcrumbSchema(full)} />
      <Container className="flex items-center gap-2 py-4 text-xs">
        {full.map((crumb, index) => {
          const isLast = index === full.length - 1;
          return (
            <span key={crumb.path} className="flex items-center gap-2">
              {index > 0 && <ChevronRight className="size-3 text-muted-dim" />}
              {isLast ? (
                <span className="mono-label text-gold">{crumb.name}</span>
              ) : (
                <Link
                  href={crumb.path}
                  className="mono-label text-muted hover:text-paper transition-colors"
                >
                  {crumb.name}
                </Link>
              )}
            </span>
          );
        })}
      </Container>
    </div>
  );
}
