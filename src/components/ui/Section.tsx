import { cn } from "@/lib/utils";

export function Section({
  children,
  className,
  variant = "ink",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "ink" | "surface" | "gold";
  id?: string;
}) {
  const bg =
    variant === "surface" ? "bg-ink-soft" : variant === "gold" ? "bg-gold" : "bg-ink";

  return (
    <section id={id} className={cn("py-20 sm:py-28", bg, className)}>
      {children}
    </section>
  );
}
