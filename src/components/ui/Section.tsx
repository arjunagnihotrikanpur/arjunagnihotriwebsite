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
    variant === "surface" ? "bg-ink-soft" : variant === "gold" ? "bg-gold text-on-gold" : "bg-ink";

  return (
    <section id={id} className={cn("py-16 sm:py-24", bg, className)}>
      {children}
    </section>
  );
}
