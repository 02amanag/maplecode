/**
 * Phase 3c, step 1 — retire blog posts that do not belong on an engineering firm's site.
 *
 * These are not bad posts; they are inherited SEO content aimed at audiences Maplecode
 * does not sell to. Rewriting them would mean investing in traffic that cannot convert,
 * and each one dilutes what the blog is understood to be about.
 *
 *   node scripts/cull-offtopic-blogs.mjs [--dry]
 */
import { readFileSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { join } from "node:path";

const DRY = process.argv.includes("--dry");
const ROOT = new URL("..", import.meta.url).pathname;

const CULL = {
  // Consumer game reviews. 23-minute read, no relationship to anything we sell.
  "most-popular-mobile-games": "off-topic: consumer game reviews",
  // Marketing advice for heating and air-conditioning businesses.
  "hvac-marketing": "off-topic: HVAC industry marketing",
  // Visual design trend listicle — glassmorphism, emoji usage.
  "top-graphic-design-trends": "off-topic: graphic design trends",
  // Review of another company's consumer payment product.
  "what-is-shop-pay": "off-topic: third-party product review",
  // "Build your own Netflix", framed around the coronavirus pandemic.
  "netflix-streaming": "off-topic and date-locked to the pandemic",
  // Beginner tutorial, no enterprise buyer intent.
  "web-scraping-roadmap-process-and-types": "off-topic: beginner tutorial",
  // A press release in blog clothing: announces a Saudi Arabia expansion. Maplecode
  // operates from California and Dubai, and the owner already established that the
  // inherited press releases describe events that did not happen.
  "maplecode-ai-enterprise-lms-solutions-saudi-vision-2030":
    "unverifiable expansion announcement",
};

let removed = 0;
for (const [slug, reason] of Object.entries(CULL)) {
  const abs = join(ROOT, "src/content/blog", `${slug}.json`);
  if (!existsSync(abs)) {
    console.log(`  (already gone) ${slug}`);
    continue;
  }
  removed++;
  console.log(`  ${slug}\n      ${reason}`);
  if (!DRY) rmSync(abs, { force: true });
}

// Fold these into the removed-content redirect map so the URLs do not start 404ing.
const mapPath = join(ROOT, "scripts/redirect-map-removed.json");
const map = JSON.parse(readFileSync(mapPath, "utf8"));
for (const slug of Object.keys(CULL)) {
  map.blog[`/blog/${slug}`] = "/blog";
  const encoded = `/blog/${encodeURIComponent(slug)}`;
  if (encoded !== `/blog/${slug}`) map.blog[encoded] = "/blog";
}
if (!DRY) writeFileSync(mapPath, `${JSON.stringify(map, null, 1)}\n`);

console.log(DRY ? "\n== DRY RUN ==" : "\n== APPLIED ==");
console.log(`posts retired      : ${removed}`);
console.log(`blog redirects now : ${Object.keys(map.blog).length}`);
