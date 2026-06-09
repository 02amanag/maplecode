"use client";

import { useState } from "react";
import { SectionHeading, TestimonialCard, RevealOnScroll } from "@/components/ui/Components";

const testimonials = [
  {
    quote: "Seasia's AI team transformed our customer service operations. The chatbot solution they built handles 78% of queries automatically, reducing response time by 90%.",
    author: "Michael Chen",
    role: "CTO",
    company: "FinanceFlow Inc.",
  },
  {
    quote: "Working with Seasia on our cloud migration was seamless. They moved our entire infrastructure to AWS with zero downtime. Truly impressive engineering.",
    author: "Sarah Johnson",
    role: "VP Engineering",
    company: "MedTech Solutions",
  },
  {
    quote: "The mobile app Seasia developed for us exceeded all expectations. The UI/UX is stunning, and the performance is flawless across all devices.",
    author: "Rajesh Patel",
    role: "Product Director",
    company: "RetailEdge",
  },
  {
    quote: "Seasia's cybersecurity team identified critical vulnerabilities we didn't even know existed. Their proactive approach to security gives us peace of mind.",
    author: "Amanda Torres",
    role: "CISO",
    company: "DataVault Corp",
  },
  {
    quote: "From concept to deployment in just 4 months. Seasia's agile methodology and dedicated team delivered our enterprise platform ahead of schedule.",
    author: "James Wilson",
    role: "CEO",
    company: "LogiTrack Systems",
  },
  {
    quote: "The data analytics dashboard Seasia built gives us real-time insights we never had before. It's become the backbone of our decision-making process.",
    author: "Lisa Park",
    role: "Head of Analytics",
    company: "InsureRight",
  },
];

export default function TestimonialsSection() {
  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(testimonials.length / perPage);
  const visible = testimonials.slice(page * perPage, page * perPage + perPage);

  return (
    <section className="section-padding bg-deep-slate relative overflow-hidden">
      <div className="absolute inset-0 bg-mesh opacity-30" />
      <div className="relative z-10 container-wide mx-auto px-4">
        <SectionHeading
          tag="Testimonials"
          title={<>What Our <span className="text-gradient">Clients Say</span></>}
          description="Trusted by industry leaders and innovators across the globe."
        />
        <div className="grid md:grid-cols-3 gap-6">
          {visible.map((t, i) => (
            <RevealOnScroll key={t.author} delay={i * 0.1}>
              <TestimonialCard {...t} />
            </RevealOnScroll>
          ))}
        </div>

        {/* Pagination dots */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-10">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === page ? "bg-violet w-8" : "bg-white/20 hover:bg-white/40"
                }`}
                aria-label={`Page ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
