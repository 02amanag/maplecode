import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Reveal from "@/components/motion/Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  index?: string;
  title: ReactNode;
  intro?: string;
  align?: "left" | "center";
  className?: string;
  /** Render on a dark section (inverts text colors). */
  invert?: boolean;
}

/** Editorial section header — mono eyebrow + large display title + optional intro. */
export default function SectionHeading({
  eyebrow,
  index,
  title,
  intro,
  align = "left",
  className,
  invert = false,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {(eyebrow || index) && (
        <div
          className={cn(
            "mb-5 flex items-center gap-3",
            align === "center" && "justify-center"
          )}
        >
          {index && (
            <span className={cn("section-index", invert && "text-paper/50")}>{index}</span>
          )}
          {eyebrow && (
            <span className={cn("eyebrow", invert && "text-paper/60")}>{eyebrow}</span>
          )}
        </div>
      )}
      <h2
        className={cn(
          "text-[length:var(--text-h2)] font-medium tracking-tight",
          invert ? "text-paper" : "text-ink"
        )}
      >
        {title}
      </h2>
      <div
        className={cn("mt-4 h-0.5 w-10 rounded-full", align === "center" && "mx-auto")}
        style={{ background: invert ? "rgba(255,255,255,0.2)" : "linear-gradient(90deg, #337bff, #06b6d4)" }}
      />
      {intro && (
        <p
          className={cn(
            "mt-5 text-lg leading-relaxed",
            invert ? "text-paper/70" : "text-ink-soft",
            align === "center" && "mx-auto"
          )}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}
