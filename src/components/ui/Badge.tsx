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
        "inline-flex items-center gap-2 rounded-[2px] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.16em]",
        accent
          ? "border border-accent/40 bg-accent-soft text-accent-ink"
          : invert
          ? "border border-canvas/20 text-canvas/75"
          : "border border-line-strong text-muted",
        className
      )}
    >
      {children}
    </span>
  );
}
