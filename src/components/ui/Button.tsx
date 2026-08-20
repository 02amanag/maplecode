import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ArrowRight } from "./icons";

type Variant = "primary" | "dark" | "outline" | "ghost" | "light";
type Size = "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
}

// The accent red is a hairline and a text colour, not a fill. A red button at
// this saturation reads as an alert, so the primary action is ink instead and the
// red is carried by the rail, the labels and the link underlines.
// docs/BRAND-UI-REVAMP.md §2.1. Square-ish corners, no shadow stack, no gradient.
const variants: Record<Variant, string> = {
  primary: "bg-ink text-canvas hover:bg-ground-800",
  dark: "bg-ground-800 text-canvas hover:bg-ground-700",
  outline: "border border-line-strong text-ink hover:border-ink",
  ghost: "text-ink hover:text-accent-ink",
  light: "border border-canvas/30 text-canvas hover:border-canvas hover:bg-canvas hover:text-ink",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-[0.85rem]",
  lg: "px-7 py-3.5 text-[0.92rem]",
};

function classes(variant: Variant, size: Size, className?: string) {
  return cn(
    "group inline-flex items-center justify-center gap-2 rounded-[3px] font-body font-semibold",
    "tracking-[0.01em] transition-colors duration-300",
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
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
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
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </button>
  );
}
