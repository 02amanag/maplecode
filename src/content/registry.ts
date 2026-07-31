// Maintained by hand. Add an entry when a page JSON is added to src/content/pages.
import type { RegistryEntry } from "@/types/content";

export const registry: RegistryEntry[] = [
  { slug: "ai-engineering", type: "service" },
  { slug: "cloud-modernization", type: "service" },
  { slug: "custom-software-development", type: "service" },
  { slug: "data-platforms", type: "service" },
  { slug: "quality-engineering", type: "service" },
  { slug: "security-engineering", type: "service" },
  { slug: "healthcare", type: "industry" },
  { slug: "financial-services", type: "industry" },
  { slug: "about-us", type: "company" },
];

export const registryBySlug: Record<string, RegistryEntry> = Object.fromEntries(registry.map((e) => [e.slug, e]));
