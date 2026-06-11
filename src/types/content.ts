/** Page taxonomy — drives which template `app/[slug]/page.tsx` renders. */
export type PageType =
  | "service"
  | "technology"
  | "industry"
  | "case-study"
  | "accelerator"
  | "company"
  | "legal"
  | "generic";

export interface AssetImage {
  src: string;
  alt: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export type SectionKind = "generic" | "faq" | "logos" | "cta" | "stats";

export interface SectionItem {
  title: string;
  text: string;
}

export interface LogoGroup {
  label: string;
  logos: AssetImage[];
}

export interface ContentSection {
  kind: SectionKind;
  heading?: string;
  paragraphs: string[];
  bullets: string[];
  images: AssetImage[];
  bgImage?: string;
  faqs?: FaqItem[];
  /** Structured sub-cards (heading + description) within the section. */
  items?: SectionItem[];
  /** Grouped logos (e.g. "Tools & Platforms": Cloud / Model Providers / Data …). */
  groups?: LogoGroup[];
}

export interface PageHero {
  eyebrow?: string;
  title: string;
  lead: string[];
  bgImage?: string;
  image?: string;
}

export interface PageContent {
  slug: string;
  type: PageType;
  /** Cleaned display title (H1 or page title). */
  title: string;
  /** Original <title> tag. */
  metaTitle: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  hero: PageHero;
  sections: ContentSection[];
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date?: string;
  category?: string;
  author?: string;
  heroImage?: string;
  readingTime?: number;
  /** Sanitized article HTML, styled by the `.prose` wrapper. */
  bodyHtml: string;
}

export interface RegistryEntry {
  slug: string;
  type: PageType;
}

export interface BlogIndexEntry {
  slug: string;
  title: string;
  description: string;
  date?: string;
  category?: string;
  heroImage?: string;
  readingTime?: number;
}
