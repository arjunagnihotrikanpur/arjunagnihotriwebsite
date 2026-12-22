import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  className,
  tone = "gold",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "gold" | "muted" | "blue";
}) {
  const toneClass =
    tone === "gold" ? "text-gold" : tone === "blue" ? "text-data-blue" : "text-muted";

  return (
    <span className={cn("mono-label inline-flex items-center gap-2", toneClass, className)}>
      <span className="size-1.5 rotate-45 bg-marigold" aria-hidden="true" />
      {children}
    </span>
  );
}
