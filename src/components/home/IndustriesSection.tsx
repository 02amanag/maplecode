"use client";

import { RevealOnScroll, SectionHeading } from "@/components/ui/Components";
import Link from "next/link";

const industries = [
  { name: "Healthcare", href: "/healthcare-software-development", emoji: "🏥" },
  { name: "BFSI", href: "/bfsi-software-development", emoji: "🏦" },
  { name: "Manufacturing", href: "/manufacturing-software-development", emoji: "🏭" },
  { name: "EdTech", href: "/education-software-development", emoji: "🎓" },
  { name: "Telecom", href: "/telecom-software-development", emoji: "📡" },
  { name: "Retail & E-commerce", href: "/ecommerce-software-development", emoji: "🛒" },
  { name: "Government", href: "/government-public-sector", emoji: "🏛️" },
  { name: "Real Estate", href: "/real-estate-software-solutions", emoji: "🏢" },
  { name: "Fintech", href: "/fintech-software-development", emoji: "💳" },
  { name: "Logistics", href: "/logistics-software-development", emoji: "🚛" },
  { name: "Travel", href: "/travel-hospitality-software-development", emoji: "✈️" },
  { name: "Electric Vehicle", href: "/electric-vehicle-software-development", emoji: "⚡" },
];

export default function IndustriesSection() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-midnight via-deep-slate to-midnight" />
      <div className="relative z-10 container-wide mx-auto px-4">
        <SectionHeading
          tag="Industries"
          title={<>Domain Expertise Across <span className="text-gradient">Key Verticals</span></>}
          description="Deep industry knowledge combined with cutting-edge technology to deliver solutions that understand your business context."
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {industries.map((ind, i) => (
            <RevealOnScroll key={ind.name} delay={i * 0.05}>
              <Link
                href={ind.href}
                className="group flex flex-col items-center gap-3 p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-violet/25 hover:bg-violet/[0.04] transition-all duration-300 text-center"
              >
                <span className="text-3xl group-hover:scale-110 transition-transform duration-300">{ind.emoji}</span>
                <span className="text-silver text-sm font-medium group-hover:text-white transition-colors">{ind.name}</span>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
