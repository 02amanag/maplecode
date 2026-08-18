/**
 * Second pass: blog bodyHtml also carries already-absolute internal links
 * (href="/slug") left over from the mirror. Those the ../ pass never matched.
 * Unwrap the ones with no route, keeping the anchor text.
 *
 *   node clean-abs-links.mjs [--dry]
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DRY = process.argv.includes("--dry");
const ROOT = "/home/fiftyfive/Documents/seasia-site/maplecode";
const BLOG = join(ROOT, "src/content/blog");

const registry = readFileSync(join(ROOT, "src/content/registry.ts"), "utf8");
const routes = new Set(
  [...registry.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => `/${m[1]}`),
);
for (const r of [
  "/", "/blog", "/news", "/case-study", "/services", "/industries",
  "/technologies", "/accelerators", "/resources", "/contact", "/testimonials",
  "/privacy-policy", "/terms-conditions",
]) routes.add(r);
for (const f of readdirSync(join(ROOT, "src/content/news")))
  routes.add(`/news/${f.replace(/\.json$/, "")}`);
for (const f of readdirSync(BLOG))
  routes.add(`/blog/${f.replace(/\.json$/, "")}`);

const ASSET = /\.(svg|png|jpe?g|webp|gif|ico|pdf|xml|txt|css|js)$/i;
const ASSET_DIR = /^\/(uploads|images|revamp|shapes|favicon_io|thumbnails|_next)\//;

/** true when this absolute href points at a page that will not exist */
function isDeadPage(href) {
  if (ASSET.test(href) || ASSET_DIR.test(href)) return false;
  const path = href.replace(/[#?].*$/, "").replace(/\/+$/, "") || "/";
  return !routes.has(path);
}

const dead = new Map();
let filesTouched = 0;
let unwrapped = 0;

for (const f of readdirSync(BLOG).filter((n) => n.endsWith(".json"))) {
  const path = join(BLOG, f);
  const post = JSON.parse(readFileSync(path, "utf8"));
  const before = post.bodyHtml ?? "";
  const after = before.replace(
    /<a\b[^>]*href="(\/[^"]*)"[^>]*>([\s\S]*?)<\/a>/g,
    (whole, href, inner) => {
      if (!isDeadPage(href)) return whole;
      dead.set(href, (dead.get(href) ?? 0) + 1);
      unwrapped++;
      return inner;
    },
  );
  if (after === before) continue;
  post.bodyHtml = after;
  filesTouched++;
  if (!DRY) writeFileSync(path, `${JSON.stringify(post)}\n`);
}

console.log(DRY ? "== DRY RUN ==" : "== APPLIED ==");
console.log(`posts touched      : ${filesTouched}`);
console.log(`dead <a> unwrapped : ${unwrapped}`);
[...dead].sort((a, b) => b[1] - a[1])
  .forEach(([h, n]) => console.log(`    ${String(n).padStart(3)}  ${h}`));
