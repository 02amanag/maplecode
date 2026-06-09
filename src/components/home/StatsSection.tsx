"use client";

import { AnimatedCounter, RevealOnScroll } from "@/components/ui/Components";

const stats = [
  { end: 25, suffix: "+", label: "Years of Experience" },
  { end: 500, suffix: "+", label: "Global Clients" },
  { end: 1200, suffix: "+", label: "Engineers" },
  { end: 50, suffix: "+", label: "Countries Served" },
];

export default function StatsSection() {
  return (
    <section className="py-20 lg:py-28 bg-midnight relative">
      <div className="absolute inset-0 bg-mesh opacity-40" />
      <div className="relative z-10 container-wide mx-auto px-4">
        <RevealOnScroll>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat) => (
              <AnimatedCounter key={stat.label} {...stat} />
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
