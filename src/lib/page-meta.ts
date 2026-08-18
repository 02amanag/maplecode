import type { PageType } from "@/types/content";

export interface TypeMeta {
  label: string;
  parent?: { label: string; href: string };
}

/** Per-type presentation config — breadcrumb label + parent listing. */
export const typeMeta: Record<PageType, TypeMeta> = {
  service: { label: "Service", parent: { label: "Services", href: "/services" } },
  technology: { label: "Technology", parent: { label: "Technologies", href: "/technologies" } },
  industry: { label: "Industry", parent: { label: "Industries", href: "/industries" } },
  // No pages of these types exist, and their listing routes were removed with the
  // inherited content. Parents are omitted so a future page of either type gets a
  // breadcrumb that resolves instead of one pointing at a 404.
  "case-study": { label: "Case Study" },
  accelerator: { label: "Accelerator" },
  company: { label: "Company" },
  legal: { label: "Legal" },
  generic: { label: "" },
};
