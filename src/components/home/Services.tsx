import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { ArrowRight } from "@/components/ui/icons";
import { homeServices } from "@/data/home";

/**
 * Split-sticky archetype (docs/BRAND-UI-REVAMP.md §2.4). The heading holds
 * position while the practices scroll past it — the practices are a list, not
 * a sequence, so they carry no numbers.
 */
export default function Services() {
  return (
    <section id="services" className="section wash-top relative">
      <div className="container-wide">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <span className="label">What we do</span>
              <h2 className="mt-6 text-[length:var(--text-h2)]">
                Nine practices, and the honesty to tell you which two you need.
              </h2>
              <p className="mt-6 text-ink-soft">
                Six of them are below. Most engagements need two, and we will say
                which in the first conversation rather than the third.
              </p>
              <Link
                href="/services"
                className="link-underline mt-8 inline-block font-mono text-[0.8rem] uppercase tracking-[0.14em] text-ink"
              >
                Every practice
              </Link>
            </Reveal>
          </div>

          <Stagger className="border-t border-line">
            {homeServices.map((s) => (
              <StaggerItem key={s.title}>
                <Link
                  href={s.href}
                  className="group flex items-start gap-6 border-b border-line py-8 transition-colors duration-300 hover:bg-surface md:gap-10 md:px-4"
                >
                  <span className="mt-3 h-px w-6 shrink-0 bg-line-strong transition-all duration-300 group-hover:w-12 group-hover:bg-accent md:w-10" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[length:var(--text-h3)] leading-tight text-ink">
                      {s.title}
                    </span>
                    <span className="mt-3 block max-w-xl text-[0.98rem] leading-relaxed text-ink-soft">
                      {s.description}
                    </span>
                  </span>
                  <ArrowRight className="mt-3 h-4 w-4 shrink-0 text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent-ink" />
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
