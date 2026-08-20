import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { ArrowUpRight } from "@/components/ui/icons";
import { homeIndustries } from "@/data/home";

/**
 * Ledger archetype (docs/BRAND-UI-REVAMP.md §2.4) — the sectors are a flat set,
 * so they read as a typed index rather than as eight identical image cards.
 * The old version stacked stock-art tiles, which said nothing.
 */
export default function Industries() {
  return (
    <section className="section wash-left relative">
      <div className="container-wide">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl">
            <span className="label">Sectors</span>
            <h2 className="mt-6 text-[length:var(--text-h2)]">
              Where we have actually done the work.
            </h2>
          </Reveal>
          <Reveal>
            <Link
              href="/industries"
              className="link-underline font-mono text-[0.8rem] uppercase tracking-[0.14em] text-ink"
            >
              Every sector
            </Link>
          </Reveal>
        </div>

        <Stagger className="mt-14 border-t border-line-strong">
          {homeIndustries.map((ind) => (
            <StaggerItem key={ind.name}>
              <Link
                href={ind.href}
                className="group grid grid-cols-1 items-baseline gap-2 border-b border-line py-6 transition-colors duration-300 hover:bg-surface md:grid-cols-[minmax(0,16rem)_1fr_auto] md:gap-8 md:px-4"
              >
                <span className="font-display text-[1.35rem] leading-tight text-ink">
                  {ind.name}
                </span>
                <span className="text-[0.95rem] leading-relaxed text-ink-soft">
                  {ind.note}
                </span>
                <ArrowUpRight className="hidden h-4 w-4 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-accent-ink md:block" />
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
