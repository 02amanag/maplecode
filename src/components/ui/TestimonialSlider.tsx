"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { cn } from "@/lib/utils";
import { ArrowRight } from "./icons";

export interface Testimonial {
  quote: string;
  author: string;
  role?: string;
  company?: string;
}

export default function TestimonialSlider({ items }: { items: Testimonial[] }) {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: "start" });
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (embla) setSelected(embla.selectedScrollSnap());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    embla.on("select", onSelect);
    embla.on("reInit", onSelect);
    return () => {
      embla.off("select", onSelect);
      embla.off("reInit", onSelect);
    };
  }, [embla, onSelect]);

  return (
    <div>
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {items.map((t, i) => (
            <div
              key={i}
              className="min-w-0 flex-[0_0_100%] pr-0 md:flex-[0_0_50%] md:pr-6 lg:flex-[0_0_40%]"
            >
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-8">
                <blockquote className="text-xl font-light leading-relaxed tracking-tight text-ink">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8 border-t border-line pt-5">
                  <p className="font-heading font-medium text-ink">{t.author}</p>
                  {(t.role || t.company) && (
                    <p className="mt-0.5 text-sm text-muted">
                      {[t.role, t.company].filter(Boolean).join(", ")}
                    </p>
                  )}
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <div className="flex gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => embla?.scrollTo(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                selected === i ? "w-8 bg-ink" : "w-1.5 bg-line-strong"
              )}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => embla?.scrollPrev()}
            aria-label="Previous"
            className="grid h-11 w-11 place-items-center rounded-full border border-line-strong text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            <ArrowRight className="h-4 w-4 rotate-180" />
          </button>
          <button
            onClick={() => embla?.scrollNext()}
            aria-label="Next"
            className="grid h-11 w-11 place-items-center rounded-full border border-line-strong text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
