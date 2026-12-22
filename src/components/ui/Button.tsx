import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonBaseProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "whatsapp";
  className?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[0.95rem] font-semibold transition-all duration-200 whitespace-nowrap";

const variants: Record<NonNullable<ButtonBaseProps["variant"]>, string> = {
  primary: "bg-gold text-on-gold hover:bg-gold-bright shadow-sm hover:shadow-md",
  secondary: "border border-line-strong text-paper hover:border-gold hover:text-gold",
  ghost: "text-paper hover:text-gold",
  whatsapp: "bg-[#128C4A] text-white hover:bg-[#0f7a40]",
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
