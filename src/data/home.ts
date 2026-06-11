import type { AssetImage } from "@/types/content";
import type { Stat } from "@/components/ui/Stats";
import type { Testimonial } from "@/components/ui/TestimonialSlider";

const clientSlugs = [
  "adani", "cisco", "drdo", "flipkart", "google", "harley", "itochu",
  "mahindra", "microsoft", "orange", "samsung", "assurant", "drfirst",
  "koodo", "vi", "swaraj", "target", "facebook", "galetti", "legalink",
];

export const clientLogos: AssetImage[] = clientSlugs.map((s) => ({
  src: `/images/globaltrust/${s}.svg`,
  alt: s.charAt(0).toUpperCase() + s.slice(1),
}));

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

export const homeStats: Stat[] = [
  { value: 25, suffix: "+", label: "Years of experience" },
  { value: 600, suffix: "+", label: "Global clients" },
  { value: 500, suffix: "+", label: "Employees" },
  { value: 20, suffix: "+", label: "Countries served" },
];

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
    title: "AI & Cognitive Technology",
    description: "AI consulting, ML, NLP, computer vision, generative & agentic AI — operationalized with governance.",
    href: "/ai-cognitive-technology",
    icon: "ai",
  },
  {
    title: "Cloud Modernization",
    description: "Migration, cloud-native apps, DevOps, platform engineering and multi-cloud strategy.",
    href: "/cloud-modernization-services",
    icon: "cloud",
  },
  {
    title: "Enterprise Applications",
    description: "Web, mobile, iOS, Android, cross-platform, API-first and microservices development.",
    href: "/application-services",
    icon: "app",
  },
  {
    title: "Cybersecurity",
    description: "AI threat detection, CSPM, IAM, penetration testing and zero-trust architecture.",
    href: "/cyber-security-services",
    icon: "security",
  },
  {
    title: "Data Analytics & BI",
    description: "Big data, Power BI / Tableau, predictive analytics, data warehousing and DataOps.",
    href: "/data-analytics-services",
    icon: "data",
  },
  {
    title: "Digital Transformation",
    description: "AI-driven RPA, BPM automation, document intelligence, IoT and system architecture.",
    href: "/digital-transformation-services",
    icon: "transform",
  },
  {
    title: "Quality Engineering",
    description: "AI-powered testing, security testing and end-to-end quality assurance.",
    href: "/quality-engineering-services",
    icon: "quality",
  },
  {
    title: "Managed IT Services",
    description: "IT support, outsourcing, sustainable IT and full infrastructure management.",
    href: "/managed-it-services",
    icon: "managed",
  },
];

export interface HomeIndustry {
  name: string;
  href: string;
  image?: string;
}

const I = "/images/industries";
export const homeIndustries: HomeIndustry[] = [
  { name: "Healthcare", href: "/healthcare-software-development", image: `${I}/healthcare.webp` },
  { name: "BFSI", href: "/bfsi-software-development", image: `${I}/bfsi.webp` },
  { name: "Fintech", href: "/fintech-software-development", image: `${I}/fintech.webp` },
  { name: "Manufacturing", href: "/manufacturing-software-development", image: `${I}/manufacturing.webp` },
  { name: "EdTech", href: "/education-software-development", image: `${I}/edtech.webp` },
  { name: "Real Estate", href: "/real-estate-software-solutions", image: `${I}/realEstate.webp` },
  { name: "Logistics", href: "/logistics-software-development", image: `${I}/logistics.webp` },
  { name: "Telecom", href: "/telecom-software-development", image: `${I}/telecom.webp` },
  { name: "Government", href: "/government-public-sector", image: `${I}/publicSector.webp` },
  { name: "Electric Vehicle", href: "/electric-vehicle-software-development", image: `${I}/ev.webp` },
  { name: "Communication & Media", href: "/communication-media-technology", image: `${I}/communication.webp` },
  { name: "Retail & E-commerce", href: "/ecommerce-software-development" },
];

export const homeTestimonials: Testimonial[] = [
  {
    quote: "Maplecode's AI team transformed our customer service operations. Their chatbot handles 78% of queries automatically and cut response time by 90%.",
    author: "Michael Chen",
    role: "CTO",
    company: "FinanceFlow Inc.",
  },
  {
    quote: "Working with Maplecode on our cloud migration was seamless. They moved our entire infrastructure to AWS with zero downtime. Truly impressive engineering.",
    author: "Sarah Johnson",
    role: "VP Engineering",
    company: "MedTech Solutions",
  },
  {
    quote: "The mobile app Maplecode developed exceeded every expectation. The UX is stunning and performance is flawless across all devices.",
    author: "Rajesh Patel",
    role: "Product Director",
    company: "RetailEdge",
  },
  {
    quote: "Maplecode's security team found critical vulnerabilities we didn't know existed. Their proactive approach gives us real peace of mind.",
    author: "Amanda Torres",
    role: "CISO",
    company: "DataVault Corp",
  },
  {
    quote: "From concept to deployment in four months. Their agile model and dedicated team delivered our enterprise platform ahead of schedule.",
    author: "James Wilson",
    role: "CEO",
    company: "LogiTrack Systems",
  },
];
