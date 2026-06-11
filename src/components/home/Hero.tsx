"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import HeroArt from "./HeroArt";

const ease = [0.22, 1, 0.36, 1] as const;

const heroTech = [
  "react-native", "aws", "python", "openAi", "kubernetes", "azure",
] as const;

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
              <span className="font-mono text-xs text-muted">Est. 1998</span>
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
              An AI-native engineering partner. Twenty-five years, 600+ clients,
              20+ countries — shipping enterprise software with governance built in.
            </motion.p>

            <motion.div {...rise(0.4)} className="mt-9 flex flex-wrap items-center gap-4">
              <Button href="/contact" size="lg" arrow>
                Start a project
              </Button>
              <Button href="/case-study" variant="outline" size="lg">
                View our work
              </Button>
            </motion.div>

            <motion.div
              {...rise(0.52)}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-xs uppercase tracking-[0.14em] text-muted"
            >
              <span>AWS · Microsoft · Google Cloud Partner</span>
              <span>ISO 27001</span>
              <span>CMMI Level 5</span>
            </motion.div>
          </div>

          {/* AI-core illustration + floating cards */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.25, ease }}
            className="relative mx-auto aspect-square w-full max-w-[520px]"
          >
            <HeroArt className="h-full w-full" />

            {/* floating metric card */}
            <div className="glass absolute left-0 top-6 flex items-center gap-3 rounded-2xl p-3.5 sm:top-10">
              <span className="bg-brand-gradient grid h-11 w-11 place-items-center rounded-xl font-heading text-sm font-semibold text-white">
                92%
              </span>
              <div>
                <p className="font-heading text-sm font-medium leading-tight text-ink">Release confidence</p>
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted">AI-governed</p>
              </div>
            </div>

            {/* floating tech cluster */}
            <div className="glass animate-float absolute bottom-4 right-0 rounded-2xl p-4">
              <div className="flex gap-2">
                {heroTech.slice(0, 5).map((t) => (
                  <span key={t} className="relative grid h-8 w-8 place-items-center rounded-lg border border-line bg-white">
                    <Image src={`/images/icons/${t}.svg`} alt={t} width={18} height={18} className="h-4 w-4 object-contain" />
                  </span>
                ))}
              </div>
              <p className="mt-3 font-heading text-xs font-medium text-ink">20+ technologies, one team</p>
            </div>

            {/* floating stat chip */}
            <div className="glass absolute -bottom-2 left-6 hidden items-baseline gap-1.5 rounded-full px-4 py-2 sm:flex">
              <span className="font-heading text-lg font-semibold text-ink">500+</span>
              <span className="text-xs text-muted">employees</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
