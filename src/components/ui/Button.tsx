import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ArrowRight } from "./icons";

type Variant = "primary" | "accent" | "dark" | "outline" | "ghost" | "light";
type Size = "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
}

const variants: Record<Variant, string> = {
  primary: "bg-accent text-white hover:bg-accent-hover shadow-[0_8px_24px_-8px_rgba(51,123,255,0.5)]",
  accent: "bg-accent text-white hover:bg-accent-hover",
  dark: "bg-ink text-paper hover:bg-ink-soft",
  outline: "border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-paper",
  ghost: "text-ink hover:text-accent",
  light: "bg-white text-ink hover:bg-paper-2",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-[0.95rem]",
};

function classes(variant: Variant, size: Size, className?: string) {
  return cn(
    "group inline-flex items-center justify-center gap-2 rounded-full font-medium font-heading tracking-tight transition-all duration-300",
    variants[variant],
    sizes[size],
    className
  );
}

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  arrow = false,
  className,
  ...rest
}: BaseProps & { href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <Link href={href} className={classes(variant, size, className)} {...rest}>
      {children}
      {arrow && (
        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </Link>
  );
}

export function ButtonAction({
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  className,
  ...rest
}: BaseProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={classes(variant, size, className)} {...rest}>
      {children}
      {arrow && (
        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </button>
  );
}
