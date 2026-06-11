import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Small mono uppercase label with a hairline border. */
export default function Badge({
  children,
  className,
  invert = false,
  accent = false,
}: {
  children: ReactNode;
  className?: string;
  invert?: boolean;
  accent?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.16em]",
        accent
          ? "chip-accent"
          : invert
          ? "border border-paper/20 text-paper/80"
          : "border border-line-strong text-muted",
        className
      )}
    >
      {accent && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
      {children}
    </span>
  );
}
