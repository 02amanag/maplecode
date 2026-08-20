import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Reveal from "@/components/motion/Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  /** Sequence marker. Only pass this where the order carries meaning —
      ledger and branch-rail sections. See docs/BRAND-UI-REVAMP.md §2.4. */
  index?: string;
  title: ReactNode;
  intro?: string;
  align?: "left" | "center";
  className?: string;
  /** Render on the dark ground. */
  invert?: boolean;
}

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
      className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}
    >
      {(eyebrow || index) && (
        <div
          className={cn(
            "mb-6 flex items-baseline gap-3",
            align === "center" && "justify-center"
          )}
        >
          {index && <span className="seq">{index}</span>}
          {eyebrow && <span className="label">{eyebrow}</span>}
        </div>
      )}
      <h2 className="text-[length:var(--text-h2)]">{title}</h2>
      {intro && (
        <p
          className={cn(
            "mt-6 max-w-2xl text-[1.05rem] leading-relaxed",
            invert ? "text-canvas/70" : "text-ink-soft",
            align === "center" && "mx-auto"
          )}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}
