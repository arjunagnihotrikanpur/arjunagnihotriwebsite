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
    tone === "gold"
      ? "text-gold"
      : tone === "blue"
        ? "text-data-blue"
        : "text-muted";

  return (
    <span className={cn("mono-label inline-flex items-center gap-2", toneClass, className)}>
      <span className="h-px w-4 bg-current opacity-70" aria-hidden="true" />
      {children}
    </span>
  );
}
