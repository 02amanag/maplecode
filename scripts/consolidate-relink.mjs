/**
 * Phase 3b — repoint in-content links at consolidation destinations.
 *
 * Surviving pages and posts still link to the 96 retired slugs. A 308 would catch those
 * at request time, but an internal link should point at its final destination directly —
 * one hop fewer, and crawlers do not have to follow a chain to understand the site.
 *
 * Anchors whose destination is a listing page get rewritten too; anchors with no sensible
 * destination are unwrapped, keeping the link text.
 *
 *   node scripts/consolidate-relink.mjs [--dry]
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DRY = process.argv.includes("--dry");
const ROOT = new URL("..", import.meta.url).pathname;

const redirects = JSON.parse(
  readFileSync(join(ROOT, "scripts/redirect-map.json"), "utf8"),
);

/** Slugs that still exist, plus the routes that are not content-driven. */
const live = new Set(
  [...readFileSync(join(ROOT, "src/content/registry.ts"), "utf8").matchAll(/slug:\s*"([^"]+)"/g)].map(
    (m) => `/${m[1]}`,
  ),
);
for (const r of ["/", "/blog", "/services", "/industries", "/technologies", "/resources"])
  live.add(r);
for (const f of readdirSync(join(ROOT, "src/content/blog")))
  live.add(`/blog/${f.replace(/\.json$/, "")}`);

const ASSET = /\.(svg|png|jpe?g|webp|gif|ico|pdf|xml|txt|css|js)$/i;
const ASSET_DIR = /^\/(uploads|images|revamp|shapes|favicon_io|thumbnails|_next)\//;

/** null = leave alone, string = rewrite to it, false = unwrap the anchor. */
function resolve(href) {
  if (!href.startsWith("/")) return null;
  if (ASSET.test(href) || ASSET_DIR.test(href)) return null;
  const [path, tail = ""] = href.split(/(?=[#?])/, 2);
  const clean = path.replace(/\/+$/, "") || "/";
  if (live.has(clean)) return null;
  const slug = clean.slice(1);
  if (slug in redirects) return redirects[slug] + tail;
  return false;
}

const repointed = new Map();
const unwrapped = new Map();
let changed = 0;

const scrub = (html) =>
  html.replace(
    /<a\b([^>]*)href="([^"]*)"([^>]*)>([\s\S]*?)<\/a>/g,
    (whole, pre, href, post, inner) => {
      const target = resolve(href);
      if (target === null) return whole;
      if (target === false) {
        unwrapped.set(href, (unwrapped.get(href) ?? 0) + 1);
        return inner;
      }
      repointed.set(`${href} → ${target}`, (repointed.get(`${href} → ${target}`) ?? 0) + 1);
      return `<a${pre}href="${target}"${post}>${inner}</a>`;
    },
  );

function walk(node) {
  if (Array.isArray(node)) {
    node.forEach((v, i) => {
      if (typeof v === "string") node[i] = v.includes("<a ") ? scrub(v) : v;
      else walk(v);
    });
    return;
  }
  if (!node || typeof node !== "object") return;
  for (const k of Object.keys(node)) {
    const v = node[k];
    if (typeof v === "string") node[k] = v.includes("<a ") ? scrub(v) : v;
    else walk(v);
  }
}

for (const dir of ["pages", "blog"]) {
  for (const f of readdirSync(join(ROOT, "src/content", dir))) {
    const abs = join(ROOT, "src/content", dir, f);
    const before = readFileSync(abs, "utf8");
    const doc = JSON.parse(before);
    walk(doc);
    const after = `${JSON.stringify(doc)}\n`;
    if (after === before) continue;
    changed++;
    if (!DRY) writeFileSync(abs, after);
  }
}

console.log(DRY ? "== DRY RUN ==" : "== APPLIED ==");
console.log(`files changed     : ${changed}`);
console.log(`links repointed   : ${[...repointed.values()].reduce((a, b) => a + b, 0)}`);
console.log(`anchors unwrapped : ${[...unwrapped.values()].reduce((a, b) => a + b, 0)}`);
console.log("\ntop repoints:");
[...repointed].sort((a, b) => b[1] - a[1]).slice(0, 14).forEach(([k, n]) =>
  console.log(`  ${String(n).padStart(4)}  ${k}`),
);
if (unwrapped.size) {
  console.log("\nunwrapped (no destination):");
  [...unwrapped].sort((a, b) => b[1] - a[1]).forEach(([k, n]) =>
    console.log(`  ${String(n).padStart(4)}  ${k}`),
  );
}
