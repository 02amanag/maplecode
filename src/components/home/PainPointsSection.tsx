"use client";

import { RevealOnScroll, SectionHeading } from "@/components/ui/Components";

const painPoints = [
  {
    icon: "⏱️",
    title: "3-Month Ramp-Up?",
    description: "Most teams spend months onboarding. Our pre-trained AI pods deploy production-ready engineers in days, not quarters.",
  },
  {
    icon: "🔄",
    title: "Vendor-Switching Tax?",
    description: "Context loss kills momentum. Our embedded engineering model ensures continuity, accountability, and zero tribal-knowledge gaps.",
  },
  {
    icon: "🎯",
    title: "AI Ambition, Zero Structure?",
    description: "Everyone wants AI. Few know how to operationalize it. We bring governed AI frameworks that scale from POC to production.",
  },
];

export default function PainPointsSection() {
  return (
    <section className="section-padding bg-midnight relative">
      <div className="container-wide mx-auto px-4">
        <SectionHeading
          tag="Enterprise delivery challenges"
          title="Sound Familiar?"
          description="These aren't edge cases — they're the norm. Here's how we solve them."
        />

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {painPoints.map((point, i) => (
            <RevealOnScroll key={point.title} delay={i * 0.1}>
              <div className="card-elevated p-8 h-full text-center group">
                <div className="text-4xl mb-5">{point.icon}</div>
                <h3 className="text-white font-heading font-bold text-xl mb-3">{point.title}</h3>
                <p className="text-steel text-sm leading-relaxed">{point.description}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
