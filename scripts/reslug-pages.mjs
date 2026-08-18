/**
 * Renames page slugs that follow the inherited site's SEO template
 * ("<tech>-development-services", "software-development-company-<city>") to
 * names consistent with the canonical set — ai-engineering, data-platforms,
 * quality-engineering, security-engineering.
 *
 * Generic industry terms are deliberately left alone. /healthcare and
 * /logistics are what any firm would call those pages; matching the prior site
 * there is not a provenance tell, and changing them would cost ranking for no
 * benefit. Vendor names (amazon-web-services) stay for the same reason.
 *
 *   node scripts/reslug-pages.mjs [--dry]
 */
import { readdirSync, readFileSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("../", import.meta.url).pathname;
const PAGES = join(ROOT, "src/content/pages");
const BLOG = join(ROOT, "src/content/blog");
const DRY = process.argv.includes("--dry");

const RENAME = {
  "java-development-services": "java-engineering",
  "node-js-development-services": "node-engineering",
  "python-development-services": "python-engineering",
  "react-native-development-services": "mobile-engineering",
  ".net-development-services": "dotnet-engineering",
  "ui-ux-design-services": "product-design",
  "software-development-company-california": "engineering-from-california",
  "custom-software-development-company-dubai": "engineering-from-dubai",
};

/* guards */
const problems = [];
for (const [from, to] of Object.entries(RENAME)) {
  if (!existsSync(join(PAGES, `${from}.json`))) problems.push(`missing: ${from}`);
  if (existsSync(join(PAGES, `${to}.json`))) problems.push(`target exists: ${to}`);
}
if (problems.length) {
  console.error("refusing to run:");
  problems.forEach((p) => console.error("   " + p));
  process.exit(1);
}

/* rename the page files */
let renamed = 0;
for (const [from, to] of Object.entries(RENAME)) {
  const src = join(PAGES, `${from}.json`);
  const doc = JSON.parse(readFileSync(src, "utf8"));
  doc.slug = to;
  if (typeof doc.canonical === "string") doc.canonical = doc.canonical.replace(`/${from}`, `/${to}`);
  if (!DRY) {
    writeFileSync(join(PAGES, `${to}.json`), JSON.stringify(doc) + "\n");
    rmSync(src);
  }
  renamed++;
}

/* repoint every reference: registry, nav, components, content */
const targets = [
  join(ROOT, "src/content/registry.ts"),
  join(ROOT, "src/data/navigation.ts"),
  join(ROOT, "src/data/home.ts"),
  ...readdirSync(PAGES).filter((f) => f.endsWith(".json")).map((f) => join(PAGES, f)),
  ...readdirSync(BLOG).filter((f) => f.endsWith(".json")).map((f) => join(BLOG, f)),
];
let refs = 0;
for (const f of targets) {
  if (!existsSync(f)) continue;
  let text = readFileSync(f, "utf8");
  const before = text;
  for (const [from, to] of Object.entries(RENAME)) {
    // match the slug as a path segment or a bare quoted slug
    const esc = from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    text = text.replace(new RegExp(`/${esc}(?![a-z0-9.-])`, "g"), () => { refs++; return `/${to}`; });
    text = text.replace(new RegExp(`"${esc}"`, "g"), () => { refs++; return `"${to}"`; });
  }
  if (text !== before && !DRY) writeFileSync(f, text);
}

/* redirects */
const mapPath = join(ROOT, "scripts/redirect-map-removed.json");
const map = JSON.parse(readFileSync(mapPath, "utf8"));
for (const [from, to] of Object.entries(RENAME)) map.pages[`/${from}`] = `/${to}`;
if (!DRY) writeFileSync(mapPath, JSON.stringify(map, null, 1));

console.log(DRY ? "DRY RUN" : "written");
console.log(`  pages renamed   : ${renamed}`);
console.log(`  references fixed: ${refs}`);
console.log(`  page redirects  : ${Object.keys(map.pages).length}`);
