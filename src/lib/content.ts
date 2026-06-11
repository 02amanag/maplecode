import "server-only";
import fs from "node:fs";
import path from "node:path";
import { registry, registryBySlug } from "@/content/registry";
import blogIndex from "@/content/blog-index.json";
import newsIndex from "@/content/news-index.json";
import thoughtLeadershipIndex from "@/content/thought-leadership-index.json";
import type {
  PageContent,
  BlogPost,
  PageType,
  RegistryEntry,
  BlogIndexEntry,
} from "@/types/content";

const ROOT = path.join(process.cwd(), "src", "content");

/* ----------------------------- pages ----------------------------- */
export function getRegistry(): RegistryEntry[] {
  return registry;
}

export function getAllPageSlugs(): string[] {
  return registry.map((e) => e.slug);
}

export function getPageType(slug: string): PageType | undefined {
  return registryBySlug[slug]?.type;
}

export function getPage(slug: string): PageContent | null {
  const file = path.join(ROOT, "pages", `${slug}.json`);
  return fs.existsSync(file)
    ? (JSON.parse(fs.readFileSync(file, "utf8")) as PageContent)
    : null;
}

export interface PageSummary {
  slug: string;
  type: PageType;
  title: string;
  description: string;
  image?: string;
}

/** Lightweight summaries for listing/related sections. */
export function getPageSummaries(type: PageType): PageSummary[] {
  return registry
    .filter((e) => e.type === type)
    .map((e) => {
      const p = getPage(e.slug);
      return {
        slug: e.slug,
        type: e.type,
        title: p?.title ?? e.slug,
        description: p?.description ?? "",
        image: p?.hero.image ?? p?.hero.bgImage ?? p?.ogImage,
      };
    });
}

/** A few related pages of the same type (excludes the current slug). */
export function getRelatedPages(type: PageType, exclude: string, limit = 3): PageSummary[] {
  return getPageSummaries(type)
    .filter((p) => p.slug !== exclude)
    .slice(0, limit);
}

/* ----------------------------- blog ----------------------------- */
export function getBlogIndex(): BlogIndexEntry[] {
  return blogIndex as BlogIndexEntry[];
}

export function getAllBlogSlugs(): string[] {
  return (blogIndex as BlogIndexEntry[]).map((e) => e.slug);
}

export function getBlogPost(slug: string): BlogPost | null {
  const file = path.join(ROOT, "blog", `${slug}.json`);
  return fs.existsSync(file) ? (JSON.parse(fs.readFileSync(file, "utf8")) as BlogPost) : null;
}

/* ----------------------------- thought leadership ----------------------------- */
export function getThoughtLeadershipIndex(): BlogIndexEntry[] {
  return thoughtLeadershipIndex as BlogIndexEntry[];
}

export function getAllThoughtLeadershipSlugs(): string[] {
  return (thoughtLeadershipIndex as BlogIndexEntry[]).map((e) => e.slug);
}

export function getThoughtLeadershipPost(slug: string): BlogPost | null {
  const file = path.join(ROOT, "thought-leadership", `${slug}.json`);
  return fs.existsSync(file) ? (JSON.parse(fs.readFileSync(file, "utf8")) as BlogPost) : null;
}

/* ----------------------------- news ----------------------------- */
export function getNewsIndex(): BlogIndexEntry[] {
  return newsIndex as BlogIndexEntry[];
}

export function getAllNewsSlugs(): string[] {
  return (newsIndex as BlogIndexEntry[]).map((e) => e.slug);
}

export function getNewsPost(slug: string): BlogPost | null {
  const file = path.join(ROOT, "news", `${slug}.json`);
  return fs.existsSync(file) ? (JSON.parse(fs.readFileSync(file, "utf8")) as BlogPost) : null;
}
