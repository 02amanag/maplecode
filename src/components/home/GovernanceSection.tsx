"use client";

import { RevealOnScroll } from "@/components/ui/Components";

const metrics = [
  { value: "92%", label: "Release Confidence" },
  { value: "Low", label: "Deployment Risk" },
  { value: "Ship", label: "Recommendation" },
];

export default function GovernanceSection() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Dark gradient bg */}
      <div className="absolute inset-0 bg-gradient-to-br from-deep-slate via-midnight to-charcoal" />
      <div className="absolute inset-0 bg-mesh opacity-60" />

      {/* Accent glow */}
      <div className="absolute top-0 right-1/4 w-72 h-72 bg-violet/6 rounded-full blur-[100px]" />

      <div className="relative z-10 container-wide mx-auto px-4">
        <RevealOnScroll>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cyan mb-4 font-mono">
              <span className="w-8 h-px bg-cyan" />
              Release Governance
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white leading-tight">
              We Don&apos;t Just Deploy Software.{" "}
              <span className="text-gradient">We Govern How It Releases.</span>
            </h2>
            <p className="mt-4 text-silver text-lg leading-relaxed max-w-2xl mx-auto">
              25+ years, we have shipped enterprise software across every layer of the stack.
              Now, that depth powers AI-native delivery with full governance.
            </p>
          </div>
        </RevealOnScroll>

        {/* Metrics */}
        <div className="grid sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
          {metrics.map((m, i) => (
            <RevealOnScroll key={m.label} delay={i * 0.12}>
              <div className="text-center p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-violet/20 transition-all duration-300">
                <div className="text-3xl sm:text-4xl font-heading font-extrabold text-gradient mb-2">
                  {m.value}
                </div>
                <p className="text-steel text-sm uppercase tracking-wider font-medium">{m.label}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
