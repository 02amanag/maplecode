import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "./icons";

/** Base hairline card. */
export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("card p-6 lg:p-8", className)}>{children}</div>;
}

/**
 * Linked card. Flat surface, hairline border, one accent rule that grows on
 * hover. The previous version stacked a blue gradient fill, a blue ring and two
 * blue shadows — that was the inherited palette (docs/BRAND-UI-REVAMP.md §1).
 */
export function LinkCard({
  href,
  title,
  description,
  eyebrow,
  className,
}: {
  href: string;
  title: string;
  description?: string;
  eyebrow?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex h-full flex-col rounded-[3px] border border-line bg-surface p-6 transition-colors duration-300 hover:border-line-strong lg:p-7",
        className
      )}
    >
      {eyebrow && <span className="seq mb-4 block">{eyebrow}</span>}
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-display text-[1.2rem] leading-snug text-ink">{title}</h3>
        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-accent-ink" />
      </div>
      {description && (
        <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-ink-soft">
          {description}
        </p>
      )}
      <span className="mt-6 h-px w-8 bg-line-strong transition-all duration-300 group-hover:w-14 group-hover:bg-accent-ink" />
    </Link>
  );
}

/** Feature card with an optional marker. */
export function FeatureCard({
  marker,
  title,
  description,
  className,
}: {
  marker?: ReactNode;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("card h-full p-6 lg:p-7", className)}>
      {marker && <div className="mb-5 font-mono text-sm text-accent-ink">{marker}</div>}
      <h3 className="font-display text-[1.15rem] leading-snug text-ink">{title}</h3>
      {description && (
        <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-soft">{description}</p>
      )}
    </div>
  );
}
