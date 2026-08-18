/**
 * Cleans scrape artifacts out of src/content/blog:
 *   1. deletes posts whose bodyHtml is just a scraped 404 page
 *   2. rewrites mirror-relative image srcs  (/../../uploads/x -> /uploads/x)
 *   3. rewrites mirror-relative hrefs       (../../contact    -> /contact)
 *   4. unwraps <a> whose target has no route, keeping the link text
 *
 *   node clean-blog.mjs [--dry]
 */
import { readdirSync, readFileSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { join } from "node:path";

const DRY = process.argv.includes("--dry");
const ROOT = "/home/fiftyfive/Documents/seasia-site/maplecode";
const BLOG = join(ROOT, "src/content/blog");
const PUBLIC = join(ROOT, "public");

/* --------------------- 1. drop scraped 404 posts --------------------- */

function isDead404(post) {
  const body = post.bodyHtml ?? "";
  const looksNotFound = /not found|could not be found/i.test(
    `${post.title} ${post.description}`,
  );
  const hasNoProse = !/<(p|h2|h3)[ >]/.test(body);
  return looksNotFound && hasNoProse;
}

const files = readdirSync(BLOG).filter((f) => f.endsWith(".json"));
const deleted = [];

for (const f of files) {
  const post = JSON.parse(readFileSync(join(BLOG, f), "utf8"));
  if (!isDead404(post)) continue;
  deleted.push(f);
  if (!DRY) rmSync(join(BLOG, f));
}

const live = files.filter((f) => !deleted.includes(f));
const liveSlugs = new Set(live.map((f) => f.replace(/\.json$/, "")));

/* ------------------------ valid route targets ------------------------ */

const registry = readFileSync(join(ROOT, "src/content/registry.ts"), "utf8");
const routes = new Set(
  [...registry.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]),
);
for (const r of [
  "", "blog", "news", "case-study", "services", "industries", "technologies",
  "accelerators", "resources", "contact", "testimonials", "privacy-policy",
  "terms-conditions",
]) routes.add(r);
const newsSlugs = new Set(
  readdirSync(join(ROOT, "src/content/news")).map((f) => f.replace(/\.json$/, "")),
);
for (const s of newsSlugs) routes.add(`news/${s}`);
for (const s of liveSlugs) routes.add(`blog/${s}`);

/** mirror-relative -> site-absolute path, or null when nothing matches. */
function resolveHref(raw) {
  let path = raw
    .replace(/^(\.\.\/)+/, "")      // ../ and ../../ prefixes
    .replace(/^\/+/, "");
  let frag = "";
  const hash = path.indexOf("#");
  if (hash !== -1) {
    frag = path.slice(hash);
    path = path.slice(0, hash);
  }
  path = path
    .replace(/%3F.*$/i, "")         // encoded ?utm_source=... tracking junk
    .replace(/\?.*$/, "")
    .replace(/\/index$/, "")        // mirror's directory index files
    .replace(/\/+$/, "");
  if (routes.has(path)) return `/${path}${frag}`;
  // The mirror linked sibling posts as ../<slug>; they live under /blog now.
  if (liveSlugs.has(path)) return `/blog/${path}${frag}`;
  if (newsSlugs.has(path)) return `/news/${path}${frag}`;
  return null;
}

/** mirror-relative asset -> /public path, only if the file is really there. */
function resolveSrc(raw) {
  const rel = raw.replace(/^\/?(\.\.\/)+/, "").replace(/^\/+/, "");
  return existsSync(join(PUBLIC, rel)) ? `/${rel}` : null;
}

/* ---------------------------- 2/3/4. rewrite ---------------------------- */

const stats = { files: 0, srcFixed: 0, hrefFixed: 0, unwrapped: 0 };
const unresolvedHref = new Map();
const unresolvedSrc = new Map();

for (const f of live) {
  const path = join(BLOG, f);
  const post = JSON.parse(readFileSync(path, "utf8"));
  const before = post.bodyHtml ?? "";
  if (!before.includes("..")) continue;
  let html = before;

  html = html.replace(/src="([^"]*\.\.[^"]*)"/g, (whole, raw) => {
    const fixed = resolveSrc(raw);
    if (!fixed) {
      unresolvedSrc.set(raw, (unresolvedSrc.get(raw) ?? 0) + 1);
      return whole;
    }
    stats.srcFixed++;
    return `src="${fixed}"`;
  });

  // Unwrap dead links first: keeps the anchor text, drops the <a>.
  // Inner HTML may hold <img>/<strong>, never a nested <a>.
  html = html.replace(
    /<a\b[^>]*href="([^"]*\.\.[^"]*)"[^>]*>([\s\S]*?)<\/a>/g,
    (whole, raw, inner) => {
      if (resolveHref(raw)) return whole;
      unresolvedHref.set(raw, (unresolvedHref.get(raw) ?? 0) + 1);
      stats.unwrapped++;
      return inner;
    },
  );

  html = html.replace(/href="([^"]*\.\.[^"]*)"/g, (whole, raw) => {
    const fixed = resolveHref(raw);
    if (!fixed) return whole;
    stats.hrefFixed++;
    return `href="${fixed}"`;
  });

  if (html === before) continue;
  post.bodyHtml = html;
  stats.files++;
  if (!DRY) writeFileSync(path, `${JSON.stringify(post)}\n`);
}

/* ------------------------------- report ------------------------------- */

console.log(DRY ? "== DRY RUN ==" : "== APPLIED ==");
console.log(`deleted scraped-404 posts : ${deleted.length}`);
deleted.forEach((f) => console.log(`    - ${f}`));
console.log(`posts rewritten           : ${stats.files} of ${live.length}`);
console.log(`image srcs fixed          : ${stats.srcFixed}`);
console.log(`hrefs made root-relative  : ${stats.hrefFixed}`);
console.log(`dead <a> unwrapped        : ${stats.unwrapped}`);
if (unresolvedHref.size) {
  console.log("unwrapped targets:");
  [...unresolvedHref].sort((a, b) => b[1] - a[1])
    .forEach(([h, n]) => console.log(`    ${String(n).padStart(3)}  ${h}`));
}
if (unresolvedSrc.size) {
  console.log("srcs left alone (file missing):");
  [...unresolvedSrc].forEach(([s, n]) => console.log(`    ${n}  ${s}`));
}
console.log(`remaining ../ refs in output: ${
  readdirSync(BLOG).filter((f) => f.endsWith(".json"))
    .reduce((acc, f) => acc + ((JSON.parse(readFileSync(join(BLOG, f), "utf8")).bodyHtml ?? "")
      .match(/(href|src)="[^"]*\.\.[^"]*"/g)?.length ?? 0), 0)
}`);
