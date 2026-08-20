import type { AssetImage } from "@/types/content";
import type { Stat } from "@/components/ui/Stats";

// Only add a client logo here once Maplecode has delivered work for that client
// and holds their permission to use the mark.
export const clientLogos: AssetImage[] = [];

// TODO: fill in with Maplecode's own verifiable figures.
export const homeStats: Stat[] = [];

export type ServiceIconKey =
  | "ai" | "cloud" | "app" | "security" | "data" | "transform" | "quality" | "managed";

export interface HomeService {
  title: string;
  description: string;
  href: string;
  icon: ServiceIconKey;
}

export const homeServices: HomeService[] = [
  {
    title: "AI Engineering",
    description: "Retrieval systems, agent workflows and evaluation harnesses — built to survive production, not just demo well.",
    href: "/ai-engineering",
    icon: "ai",
  },
  {
    title: "Custom Software Development",
    description: "Product engineering in small senior teams, delivered in short cycles, handed over properly.",
    href: "/custom-software-development",
    icon: "app",
  },
  {
    title: "Cloud Modernization",
    description: "Assessment, incremental cutover and the cost engineering that decides whether it was worth doing.",
    href: "/cloud-modernization",
    icon: "cloud",
  },
  {
    title: "Data Platforms & Analytics",
    description: "Pipelines and models people trust, tested like software and owned by the teams that depend on them.",
    href: "/data-platforms",
    icon: "data",
  },
  {
    title: "Quality Engineering",
    description: "Test strategy and automation aimed at the failures that would actually cost you something.",
    href: "/quality-engineering",
    icon: "quality",
  },
  {
    title: "Security Engineering",
    description: "Threat modelling and secure delivery built into how you ship, not audited afterwards.",
    href: "/security-engineering",
    icon: "security",
  },
];

export interface HomeIndustry {
  name: string;
  href: string;
  image?: string;
  /** One line on what the work actually looks like in this sector. */
  note?: string;
}

export const homeIndustries: HomeIndustry[] = [
  {
    name: "Healthcare",
    href: "/healthcare",
    image: "/generated/industries/healthcare.svg",
    note: "Record systems, HL7 and FHIR interfaces, and audit trails that hold up.",
  },
  {
    name: "Financial Services",
    href: "/financial-services",
    image: "/generated/industries/financial-services.svg",
    note: "Ledgers, reconciliation and reporting where the numbers have to tie out.",
  },
  {
    name: "Manufacturing",
    href: "/manufacturing",
    image: "/generated/industries/manufacturing.svg",
    note: "Shop-floor data off old equipment, and the systems that read it.",
  },
  {
    name: "Logistics",
    href: "/logistics",
    image: "/generated/industries/logistics.svg",
    note: "Tracking, routing and the integrations between carriers who disagree.",
  },
  {
    name: "Retail & E-commerce",
    href: "/retail-ecommerce",
    image: "/generated/industries/retail-ecommerce.svg",
    note: "Catalogue, inventory and checkout paths that survive a peak week.",
  },
  {
    name: "Telecom",
    href: "/telecom",
    image: "/generated/industries/telecom.svg",
    note: "Provisioning, billing and the long tail of legacy protocol work.",
  },
  {
    name: "Education",
    href: "/edtech",
    image: "/generated/industries/edtech.svg",
    note: "Learning platforms, rostering, and accessibility done properly.",
  },
  {
    name: "Public Sector",
    href: "/government-public-sector",
    image: "/generated/industries/government-public-sector.svg",
    note: "Procurement-shaped delivery, open standards, and records you can FOI.",
  },
];
