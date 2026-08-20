"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/types/content";

/** Editorial FAQ accordion with hairline dividers. */
export default function Accordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="border-t border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className="border-b border-line">
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-6 py-6 text-left"
              aria-expanded={isOpen}
            >
              <span
                className={cn(
                  "font-display text-lg tracking-tight transition-colors",
                  isOpen ? "text-ink" : "text-ink-soft"
                )}
              >
                {item.q}
              </span>
              <span
                className={cn(
                  "relative grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-colors",
                  isOpen ? "border-ink bg-ground-800 text-canvas" : "border-line-strong text-ink"
                )}
              >
                <span className="absolute h-[1.5px] w-3 bg-current" />
                <span
                  className={cn(
                    "absolute h-3 w-[1.5px] bg-current transition-transform duration-300",
                    isOpen && "scale-y-0"
                  )}
                />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-6 text-[0.97rem] leading-relaxed text-ink-soft">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
