/**
 * Remove blog posts that reference the prior entity's client work, or that are
 * company-specific marketing rather than generic industry writing.
 *
 * These survived earlier passes because none of them contain the literal string
 * "seasia" — they reference the work by client or product name instead. Deleted case
 * studies and accelerator products were the giveaway: a post citing "Betterfleet",
 * "Realesta" or "Orchestro" is describing engagements that belong to the prior entity,
 * regardless of whose name is on the byline.
 *
 *   node scripts/cull-client-work-blogs.mjs [--dry]
 */
import { readFileSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { join } from "node:path";

const DRY = process.argv.includes("--dry");
const ROOT = new URL("..", import.meta.url).pathname;

const CULL = {
  "ai-applications":
    'lists "projects we have worked on" — Screen Damage Detection for an insurance client, and Realesta',
  "build-ai-chatbot-for-business":
    'case study of "Maplecode\'s work on Orchestro AI", plus an unsupportable rate and savings claim',
  "ev-software-development-companies":
    'vendor comparison positioning us by our "BetterFleet work"; the engagement is not ours',
  "ai-property-management-software-development":
    "Realesta case study, with an invented 60% evaluation-time figure",
  "escooter-app-development": 'cites "our Betterfleet portfolio case study"',
  "ai-app-development-cost": 'Realesta case study behind a "View Case Study" link',
  "healthcare-software-for-your-medical-business":
    'names a real client — "a customized healthcare app for Dr. First"',
  "web-development-frameworks":
    "was marketing for the prior entity's RaptorVista product; the surrounding text no longer resolves without it",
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

const mapPath = join(ROOT, "scripts/redirect-map-removed.json");
const map = JSON.parse(readFileSync(mapPath, "utf8"));
for (const slug of Object.keys(CULL)) {
  map.blog[`/blog/${slug}`] = "/blog";
  const enc = `/blog/${encodeURIComponent(slug)}`;
  if (enc !== `/blog/${slug}`) map.blog[enc] = "/blog";
}
if (!DRY) writeFileSync(mapPath, `${JSON.stringify(map, null, 1)}\n`);

console.log(DRY ? "\n== DRY RUN ==" : "\n== APPLIED ==");
console.log(`posts removed      : ${removed}`);
console.log(`blog redirects now : ${Object.keys(map.blog).length}`);
