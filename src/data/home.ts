import type { AssetImage } from "@/types/content";
import type { Stat } from "@/components/ui/Stats";
import type { Testimonial } from "@/components/ui/TestimonialSlider";

// Only add a client logo here once Maplecode has delivered work for that client
// and holds their permission to use the mark.
export const clientLogos: AssetImage[] = [];

const techStack: [string, string][] = [
  ["react-native", "React"],
  ["nodejs", "Node.js"],
  ["python", "Python"],
  ["java", "Java"],
  ["typescript", "TypeScript"],
  ["angular", "Angular"],
  ["nextjs", "Next.js"],
  ["dotNet", ".NET"],
  ["php", "PHP"],
  ["flutter", "Flutter"],
  ["swift", "Swift"],
  ["kotlin", "Kotlin"],
  ["aws", "AWS"],
  ["azure", "Azure"],
  ["googleCloud", "Google Cloud"],
  ["kubernetes", "Kubernetes"],
  ["docker", "Docker"],
  ["mongodb", "MongoDB"],
  ["postgresql", "PostgreSQL"],
  ["tensorflow", "TensorFlow"],
  ["openAi", "OpenAI"],
];

export const techLogos: AssetImage[] = techStack.map(([slug, label]) => ({
  src: `/images/icons/${slug}.svg`,
  alt: label,
}));

// TODO: fill in with Maplecode's own verifiable figures.
export const homeStats: Stat[] = [];

export const governanceMetrics = [
  { value: "92%", label: "Release confidence" },
  { value: "Low", label: "Deployment risk" },
  { value: "Ship", label: "AI recommendation" },
];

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
}

export const homeIndustries: HomeIndustry[] = [
  { name: "Healthcare", href: "/healthcare" },
  { name: "Financial Services", href: "/financial-services" },
];

// These were placeholder quotes from people who do not exist. Replace with real,
// attributable testimonials or leave empty.
export const homeTestimonials: Testimonial[] = [];
