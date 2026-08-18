// Maintained by hand. Add an entry when a page JSON is added to src/content/pages.
import type { RegistryEntry } from "@/types/content";

export const registry: RegistryEntry[] = [
  { slug: "dotnet-engineering", type: "technology" },
  { slug: "about-us", type: "company" },
  { slug: "ai-engineering", type: "service" },
  { slug: "amazon-web-services", type: "technology" },
  { slug: "cloud-modernization", type: "service" },
  { slug: "custom-software-development", type: "service" },
  { slug: "engineering-from-dubai", type: "company" },
  { slug: "data-platforms", type: "service" },
  { slug: "edtech", type: "industry" },
  { slug: "engagement-models", type: "company" },
  { slug: "financial-services", type: "industry" },
  { slug: "government-public-sector", type: "industry" },
  { slug: "healthcare", type: "industry" },
  { slug: "it-outsourcing", type: "service" },
  { slug: "java-engineering", type: "technology" },
  { slug: "logistics", type: "industry" },
  { slug: "managed-it-services", type: "service" },
  { slug: "manufacturing", type: "industry" },
  { slug: "node-engineering", type: "technology" },
  { slug: "partnership", type: "company" },
  { slug: "python-engineering", type: "technology" },
  { slug: "quality-engineering", type: "service" },
  { slug: "mobile-engineering", type: "technology" },
  { slug: "retail-ecommerce", type: "industry" },
  { slug: "security-engineering", type: "service" },
  { slug: "engineering-from-california", type: "company" },
  { slug: "telecom", type: "industry" },
  { slug: "product-design", type: "service" },
];

export const registryBySlug: Record<string, RegistryEntry> = Object.fromEntries(registry.map((e) => [e.slug, e]));
