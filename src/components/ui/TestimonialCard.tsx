import { cn } from "@/lib/utils";
import { Star } from "./icons";
import type { Testimonial } from "@/data/testimonials";

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function QuoteGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 66 50" fill="currentColor" className={className} aria-hidden>
      <path d="M31 0.4 29 10.9c-5.4.5-9.6 2.3-12.4 5.5-2.9 3.2-4.3 7.5-4.3 13H24.5v20H0.4V33.6c0-7.7 1.5-14 4.4-18.7 2.9-4.8 6.7-8.3 11.3-10.6C20.8 2 25.8.7 31 .4Zm34.4 0L63.5 10.9c-5.4.5-9.6 2.3-12.4 5.5-2.8 3.2-4.3 7.5-4.3 13H59v20H34.8V33.6c0-7.7 1.5-14 4.4-18.7 2.9-4.8 6.7-8.3 11.3-10.6C55.2 2 60.2.7 65.4.4Z" />
    </svg>
  );
}

export default function TestimonialCard({
  t,
  className,
}: {
  t: Testimonial;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-2xl border border-line p-6 transition-shadow hover:shadow-[0_24px_50px_-28px_rgba(14,14,16,0.25)] md:p-7",
        className
      )}
      style={{
        background:
          "linear-gradient(91deg, rgba(238,244,255,0.7) 18%, rgba(253,248,233,0.6) 150%)",
      }}
    >
      <QuoteGlyph className="h-9 w-12 text-accent/25" />
      <h3 className="mt-4 font-heading text-xl font-medium tracking-tight text-ink">
        Trusted by {t.company}
      </h3>
      <p className="mt-3 flex-1 leading-relaxed text-ink-soft">
        {t.project && <span className="font-medium text-ink">{t.project}. </span>}
        {t.quote}
      </p>
      <figcaption className="mt-6 flex items-end justify-between gap-3 border-t border-line/70 pt-5">
        <div className="flex items-center gap-3">
          {t.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={t.avatar} alt={t.name} className="h-11 w-11 shrink-0 rounded-full object-cover" />
          ) : (
            <span className="bg-brand-gradient grid h-11 w-11 shrink-0 place-items-center rounded-full text-sm font-semibold text-white">
              {initials(t.name)}
            </span>
          )}
          <div>
            <div className="font-heading font-medium text-ink">{t.name}</div>
            {t.role && <div className="text-sm text-muted">{t.role}</div>}
          </div>
        </div>
        <div className="shrink-0 text-right">
          <div className="font-mono text-xs text-muted">5.0 / 5</div>
          <div className="mt-1 flex gap-0.5 text-amber-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5" />
            ))}
          </div>
        </div>
      </figcaption>
    </figure>
  );
}
