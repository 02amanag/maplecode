"use client";

import { useRef, useEffect, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";

/* ============================================
   SECTION HEADING
   ============================================ */
export function SectionHeading({
  tag,
  title,
  description,
  align = "center",
  light = false,
}: {
  tag?: string;
  title: string | ReactNode;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div className={`mb-12 lg:mb-16 ${align === "center" ? "text-center max-w-3xl mx-auto" : ""}`}>
      {tag && (
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-violet mb-4 font-mono">
          <span className="w-8 h-px bg-violet" />
          {tag}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-5xl font-heading font-bold leading-tight ${
          light ? "text-midnight" : "text-white"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base lg:text-lg leading-relaxed max-w-2xl ${
            align === "center" ? "mx-auto" : ""
          } ${light ? "text-steel" : "text-silver"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

/* ============================================
   ANIMATED COUNTER
   ============================================ */
export function AnimatedCounter({
  end,
  suffix = "",
  prefix = "",
  label,
  duration = 2000,
}: {
  end: number;
  suffix?: string;
  prefix?: string;
  label: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end, duration]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-gradient mb-2">
        {prefix}
        {count}
        {suffix}
      </div>
      <p className="text-silver text-sm font-medium uppercase tracking-wider">{label}</p>
    </div>
  );
}

/* ============================================
   SCROLL REVEAL WRAPPER
   ============================================ */
export function RevealOnScroll({
  children,
  delay = 0,
  className = "",
  direction = "up",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "left" | "right" | "none";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const variants = {
    hidden: {
      opacity: 0,
      y: direction === "up" ? 30 : 0,
      x: direction === "left" ? -30 : direction === "right" ? 30 : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
    },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={variants}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ============================================
   SERVICE CARD
   ============================================ */
export function ServiceCard({
  icon,
  title,
  description,
  href,
  index = 0,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  href: string;
  index?: number;
}) {
  return (
    <RevealOnScroll delay={index * 0.08}>
      <a href={href} className="block card-elevated p-6 lg:p-8 h-full group">
        <div className="w-12 h-12 rounded-xl bg-violet/10 border border-violet/20 flex items-center justify-center mb-5 group-hover:bg-violet/20 group-hover:border-violet/40 transition-all duration-300">
          {icon}
        </div>
        <h3 className="text-white font-heading font-semibold text-lg mb-2 group-hover:text-gradient transition-all duration-300">
          {title}
        </h3>
        <p className="text-steel text-sm leading-relaxed">{description}</p>
        <div className="mt-4 flex items-center gap-1.5 text-violet text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Learn more
          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </a>
    </RevealOnScroll>
  );
}

/* ============================================
   CTA BANNER
   ============================================ */
export function CTABanner({
  title = "Ready to Transform Your Business?",
  description = "Let's discuss how our AI-native engineering can accelerate your digital transformation.",
  buttonText = "Talk to an Expert",
  buttonHref = "/contact",
}: {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
}) {
  return (
    <section className="section-padding">
      <div className="container-wide mx-auto px-4">
        <RevealOnScroll>
          <div className="relative overflow-hidden rounded-3xl bg-cta-gradient p-10 lg:p-16 text-center">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white mb-4">
                {title}
              </h2>
              <p className="text-white/70 text-lg max-w-2xl mx-auto mb-8">{description}</p>
              <a
                href={buttonHref}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-midnight font-heading font-bold rounded-xl hover:bg-snow hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
              >
                {buttonText}
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

/* ============================================
   PARTNERS MARQUEE
   ============================================ */
export function PartnersMarquee({ partners }: { partners: string[] }) {
  return (
    <div className="overflow-hidden relative">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-midnight to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-midnight to-transparent z-10" />
      <div className="flex animate-marquee">
        {[...partners, ...partners].map((name, i) => (
          <div
            key={`${name}-${i}`}
            className="flex-shrink-0 mx-8 flex items-center justify-center h-16 px-6 rounded-xl bg-surface border border-white/[0.04] text-steel font-heading font-semibold text-sm hover:text-white hover:border-violet/20 transition-all duration-300"
          >
            {name}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================
   TESTIMONIAL CARD
   ============================================ */
export function TestimonialCard({
  quote,
  author,
  role,
  company,
}: {
  quote: string;
  author: string;
  role: string;
  company: string;
}) {
  return (
    <div className="card-elevated p-8 h-full flex flex-col">
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <svg key={i} className="w-4 h-4 text-amber" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>

      <blockquote className="text-silver text-sm leading-relaxed flex-1 mb-6">
        &ldquo;{quote}&rdquo;
      </blockquote>

      <div>
        <p className="text-white font-heading font-semibold text-sm">{author}</p>
        <p className="text-steel text-xs">
          {role}, {company}
        </p>
      </div>
    </div>
  );
}
