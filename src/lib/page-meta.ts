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
  "case-study": { label: "Case Study", parent: { label: "Work", href: "/case-study" } },
  accelerator: { label: "Accelerator", parent: { label: "Accelerators", href: "/accelerators" } },
  company: { label: "Company" },
  legal: { label: "Legal" },
  generic: { label: "" },
};
