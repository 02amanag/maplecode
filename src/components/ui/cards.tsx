import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "./icons";

/** Base hairline card. */
export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("card p-6 lg:p-8", className)}>{children}</div>;
}

/** Linked card with an arrow affordance — for service / related grids. */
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
        "group flex flex-col h-full rounded-2xl border border-accent/10 bg-linear-to-br from-white to-[#f0f5ff] p-6 lg:p-7 shadow-[0_2px_14px_rgba(51,123,255,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-[0_20px_50px_-20px_rgba(51,123,255,0.35)]",
        className
      )}
    >
      {eyebrow && <span className="section-index mb-4">{eyebrow}</span>}
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-xl font-medium text-ink leading-snug tracking-tight transition-colors group-hover:text-accent">
          {title}
        </h3>
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent ring-1 ring-accent/15 transition-all duration-300 group-hover:bg-accent group-hover:text-white group-hover:ring-accent">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      {description && (
        <p className="mt-3 text-sm leading-relaxed text-ink-soft line-clamp-3">
          {description}
        </p>
      )}
    </Link>
  );
}

/** Numbered or icon feature card. */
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
    <div className={cn("card p-6 lg:p-7 h-full", className)}>
      {marker && (
        <div className="mb-5 font-mono text-sm text-accent">{marker}</div>
      )}
      <h3 className="text-lg font-medium text-ink tracking-tight">{title}</h3>
      {description && (
        <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{description}</p>
      )}
    </div>
  );
}
