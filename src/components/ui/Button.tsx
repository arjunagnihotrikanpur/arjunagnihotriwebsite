import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonBaseProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

const base =
  "mono-label inline-flex items-center justify-center gap-2 px-6 py-3.5 transition-colors duration-200 whitespace-nowrap";

const variants: Record<NonNullable<ButtonBaseProps["variant"]>, string> = {
  primary: "bg-gold text-ink hover:bg-gold-bright",
  secondary:
    "border border-line-strong text-paper hover:border-gold hover:text-gold",
  ghost: "text-paper hover:text-gold",
};

export function Button({
  children,
  variant = "primary",
  className,
  href,
  ...rest
}: ButtonBaseProps & ({ href: string } & React.ComponentProps<typeof Link>)) {
  return (
    <Link href={href} className={cn(base, variants[variant], className)} {...rest}>
      {children}
    </Link>
  );
}

export function ButtonAsButton({
  children,
  variant = "primary",
  className,
  ...rest
}: ButtonBaseProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(base, variants[variant], className)} {...rest}>
      {children}
    </button>
  );
}
