/**
 * Phase 0 deletions. See docs/superpowers/specs/2026-08-17-content-rewrite-design.md
 *
 *   node phase0-delete.mjs [--dry]
 */
import { readdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";

const DRY = process.argv.includes("--dry");
const ROOT = "/home/fiftyfive/Documents/seasia-site/maplecode";
const P = (...p) => join(ROOT, ...p);

const log = [];
const kill = (rel) => {
  log.push(rel);
  if (!DRY) rmSync(P(rel), { recursive: true, force: true });
};

/* ---------------- pages: case-study + accelerator + SAM ---------------- */

const SAM = "maplecode-agile-model";
const deletedPageSlugs = [];
for (const f of readdirSync(P("src/content/pages"))) {
  const page = JSON.parse(readFileSync(P("src/content/pages", f), "utf8"));
  const doomed =
    page.type === "case-study" || page.type === "accelerator" || page.slug === SAM;
  if (!doomed) continue;
  deletedPageSlugs.push(page.slug);
  kill(`src/content/pages/${f}`);
}

/* ------------------------- registry entries ------------------------- */

const registryPath = P("src/content/registry.ts");
const registryBefore = readFileSync(registryPath, "utf8");
const doomedSet = new Set(deletedPageSlugs);
const registryAfter = registryBefore
  .split("\n")
  .filter((line) => {
    const m = line.match(/slug:\s*"([^"]+)"/);
    return !m || !doomedSet.has(m[1]);
  })
  .join("\n");
if (!DRY) writeFileSync(registryPath, registryAfter);
const registryDropped =
  registryBefore.split("\n").length - registryAfter.split("\n").length;

/* ----------------------------- blog ----------------------------- */

// 4 with Seasia in prose/links, 18 embedding Seasia-named CTA banners.
const seasiaBlogs = new Set([
  "categorizing-and-comparing-ipaas-apaas-and-saas",
  "everything-about-new-product-development",
  "mobile-dashboards-gaining-the-momentum-in-the-digital-age",
  "what-is-the-metaverse",
  "aiot-discovering-the-power-of-next-big-thing",
  "app-development-cost",
  "application-modernization-for-legacy-apps",
  "best-nfc-payment-apps",
  "build-trust-with-secure-mobile-banking-app-development",
  "cloud-app-development",
  "cross-platform-app-development-frameworks",
  "cx-bx-digital-business-growth",
  "healthcare-mobile-app-development-and-top-3-innovative-mhealth-apps-of-2020",
  "how-we-can-combat-cyber-attacks-in-the-healthcare-industry",
  "iot-trends-and-business-benefits",
  "iot-trends-to-expect-in-2021-how-businesses-can-reap-the-benefits",
  "minimum-viable-product-feature-prioritization",
  "mobile-application-vulnerabilities",
  "saas-development",
  "staff-augmentation",
  "top-ai-companies-enterprise-solutions",
  "what-is-data-analytics",
]);

const isStale = (slug, date) =>
  date < "2022" ||
  /coronavirus|covid|lockdown|quarantin|new.normal|work.from.home|of-2020|in-2020|to-expect-in-2021/i.test(
    slug,
  );

let blogSeasia = 0;
let blogStale = 0;
for (const f of readdirSync(P("src/content/blog"))) {
  const post = JSON.parse(readFileSync(P("src/content/blog", f), "utf8"));
  const slug = f.replace(/\.json$/, "");
  if (seasiaBlogs.has(slug)) blogSeasia++;
  else if (isStale(slug, post.date ?? "")) blogStale++;
  else continue;
  kill(`src/content/blog/${f}`);
}

/* ----------------------------- news ----------------------------- */

let news = 0;
for (const f of readdirSync(P("src/content/news"))) {
  news++;
  kill(`src/content/news/${f}`);
}
kill("src/content/news");
kill("src/content/news-index.json");

/* --------------------- Seasia-branded assets --------------------- */

let assets = 0;
const sweep = (rel) => {
  for (const e of readdirSync(P(rel), { withFileTypes: true })) {
    const child = `${rel}/${e.name}`;
    if (e.isDirectory()) sweep(child);
    else if (/seasia/i.test(e.name)) {
      assets++;
      kill(child);
    }
  }
};
sweep("public");

/* ---------------------------- report ---------------------------- */

console.log(DRY ? "== DRY RUN ==" : "== APPLIED ==");
console.log(`pages deleted        : ${deletedPageSlugs.length}`);
console.log(`registry lines gone  : ${registryDropped}`);
console.log(`blogs (seasia)       : ${blogSeasia}`);
console.log(`blogs (stale)        : ${blogStale}`);
console.log(`news files           : ${news}`);
console.log(`seasia assets        : ${assets}`);
console.log(`total paths removed  : ${log.length}`);
