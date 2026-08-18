"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { techLogos } from "@/data/tech-logos";
import HeroArt from "./HeroArt";

const ease = [0.22, 1, 0.36, 1] as const;

// Five marks from the stack strip — see scripts/build-tech-logos.mjs.
const heroTech = ["React", "Python", "TypeScript", "Kubernetes", "Docker"];
const heroMarks = heroTech
  .map((name) => techLogos.find((l) => l.name === name))
  .filter((l): l is (typeof techLogos)[number] => Boolean(l?.path));

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease },
  });

  return (
    <section className="bg-mesh relative overflow-hidden pt-28 pb-16 md:pt-32 lg:pb-24">
      {/* floating gradient blobs */}
      <div className="pointer-events-none absolute -left-32 top-10 h-[26rem] w-[26rem] rounded-full bg-accent/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-accent-2/20 blur-[110px]" />

      <div className="container-wide relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          {/* text */}
          <div>
            <motion.div {...rise(0)} className="flex items-center gap-3">
              <span className="eyebrow">Enterprise AI Engineering</span>
            </motion.div>

            <h1 className="mt-7 text-[clamp(2.6rem,1.6rem+4vw,5.2rem)] font-medium leading-[0.98] tracking-[-0.035em] text-ink">
              <motion.span className="block" {...rise(0.06)}>
                We build, modernize,
              </motion.span>
              <motion.span className="block" {...rise(0.13)}>
                and <span className="italic font-light text-gradient-brand">govern</span> the
              </motion.span>
              <motion.span className="block" {...rise(0.2)}>
                software enterprises run on.
              </motion.span>
            </h1>

            <motion.p {...rise(0.3)} className="mt-7 max-w-lg text-lg leading-relaxed text-ink-soft">
              An AI-native engineering partner. Senior teams that take ownership of
              the hard parts — legacy migration, data correctness, release risk — and
              leave you with systems your own engineers can run.
            </motion.p>

            <motion.div {...rise(0.4)} className="mt-9 flex flex-wrap items-center gap-4">
              <Button href="/contact" size="lg" arrow>
                Start a project
              </Button>
              <Button href="/services" variant="outline" size="lg">
                What we do
              </Button>
            </motion.div>

            {/* Trust bar intentionally omitted. Add a claim here only when Maplecode
                itself holds it — no inherited certifications or partner badges. */}
          </div>

          {/* AI-core illustration + floating cards */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.25, ease }}
            className="relative mx-auto aspect-square w-full max-w-[520px]"
          >
            <HeroArt className="h-full w-full" />

            {/* floating capability card. No metric here: a percentage on a
                marketing page reads as a track record, and Maplecode has no
                published figure to stand behind yet. */}
            <div className="glass absolute left-0 top-6 flex items-center gap-3 rounded-2xl p-3.5 sm:top-10">
              <span className="bg-brand-gradient grid h-11 w-11 place-items-center rounded-xl font-heading text-lg font-semibold text-white">
                ↺
              </span>
              <div>
                <p className="font-heading text-sm font-medium leading-tight text-ink">Reversible releases</p>
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted">Roll back in minutes</p>
              </div>
            </div>

            {/* floating tech cluster */}
            <div className="glass animate-float absolute bottom-4 right-0 rounded-2xl p-4">
              <div className="flex gap-2">
                {heroMarks.map((logo) => (
                  <span
                    key={logo.name}
                    title={logo.name}
                    className="relative grid h-8 w-8 place-items-center rounded-lg border border-line bg-white"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      aria-label={logo.name}
                      role="img"
                      className="h-4 w-4"
                      style={{ fill: logo.hex ?? "currentColor" }}
                    >
                      <path d={logo.path ?? ""} />
                    </svg>
                  </span>
                ))}
              </div>
              <p className="mt-3 font-heading text-xs font-medium text-ink">20+ technologies, one team</p>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
