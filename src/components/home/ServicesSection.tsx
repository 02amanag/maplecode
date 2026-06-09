"use client";

import { SectionHeading, ServiceCard } from "@/components/ui/Components";

const services = [
  {
    title: "AI & Cognitive Technology",
    description: "Enterprise AI consulting, ML model development, NLP, computer vision, generative AI, and agentic AI solutions.",
    href: "/ai-cognitive-technology",
    icon: <BrainIcon />,
  },
  {
    title: "Cloud Modernization",
    description: "Cloud migration, serverless apps, CI/CD, DevOps, platform engineering, and multi-cloud strategies.",
    href: "/cloud-modernization-services",
    icon: <CloudIcon />,
  },
  {
    title: "Enterprise Applications",
    description: "Full-stack web, mobile, iOS, Android, cross-platform, API-first, and microservices development.",
    href: "/application-services",
    icon: <CodeIcon />,
  },
  {
    title: "Cybersecurity",
    description: "AI-based threat detection, CSPM, IAM, penetration testing, zero trust architecture, and compliance.",
    href: "/cyber-security-services",
    icon: <ShieldIcon />,
  },
  {
    title: "Data Analytics & BI",
    description: "Big data, Power BI/Tableau, predictive analytics, data warehousing, and DataOps solutions.",
    href: "/data-analytics-services",
    icon: <ChartIcon />,
  },
  {
    title: "Digital Transformation",
    description: "AI-driven RPA, BPM automation, document intelligence, IoT, and system design & architecture.",
    href: "/digital-transformation-services",
    icon: <TransformIcon />,
  },
  {
    title: "Quality Engineering",
    description: "AI-powered testing, security testing, software QA, and comprehensive quality assurance services.",
    href: "/quality-engineering-services",
    icon: <CheckIcon />,
  },
  {
    title: "Managed IT Services",
    description: "IT support, outsourcing, sustainable IT solutions, and end-to-end infrastructure management.",
    href: "/managed-it-services",
    icon: <ServerIcon />,
  },
];

export default function ServicesSection() {
  return (
    <section className="section-padding bg-midnight relative">
      <div className="absolute inset-0 bg-mesh opacity-30" />
      <div className="relative z-10 container-wide mx-auto px-4">
        <SectionHeading
          tag="What We Do"
          title={<>Services Built for <span className="text-gradient">Enterprise Scale</span></>}
          description="End-to-end engineering capabilities spanning AI, cloud, security, and digital transformation — all under one roof."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <ServiceCard key={service.title} {...service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

// --- Inline SVG icons ---
function BrainIcon() { return <svg className="w-6 h-6 text-violet" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" /></svg>; }
function CloudIcon() { return <svg className="w-6 h-6 text-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" /></svg>; }
function CodeIcon() { return <svg className="w-6 h-6 text-emerald" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" /></svg>; }
function ShieldIcon() { return <svg className="w-6 h-6 text-rose" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>; }
function ChartIcon() { return <svg className="w-6 h-6 text-amber" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" /></svg>; }
function TransformIcon() { return <svg className="w-6 h-6 text-vivid-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" /></svg>; }
function CheckIcon() { return <svg className="w-6 h-6 text-emerald" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" /></svg>; }
function ServerIcon() { return <svg className="w-6 h-6 text-steel" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008zm-3 6h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008z" /></svg>; }
