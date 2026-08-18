/**
 * Phase 0e — content still links to pages deleted in Phase 0 (case studies,
 * accelerators, the SAM page, removed blogs). Unwrap those anchors, keeping the text.
 *
 *   node phase0-relink.mjs [--dry]
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DRY = process.argv.includes("--dry");
const ROOT = "/home/fiftyfive/Documents/seasia-site/maplecode";
const P = (...p) => join(ROOT, ...p);

/* ------------------------- what still has a route ------------------------- */

const routes = new Set(
  [...readFileSync(P("src/content/registry.ts"), "utf8").matchAll(/slug:\s*"([^"]+)"/g)].map(
    (m) => `/${m[1]}`,
  ),
);
for (const r of [
  "/", "/blog", "/services", "/industries", "/technologies", "/resources",
  "/contact", "/testimonials", "/privacy-policy", "/terms-conditions", "/cookie-policy",
]) routes.add(r);
for (const f of readdirSync(P("src/content/blog")))
  routes.add(`/blog/${f.replace(/\.json$/, "")}`);

const ASSET = /\.(svg|png|jpe?g|webp|gif|ico|pdf|xml|txt|css|js)$/i;
const ASSET_DIR = /^\/(uploads|images|revamp|shapes|favicon_io|thumbnails|_next)\//;

function isDead(href) {
  if (!href.startsWith("/")) return false; // external / mailto / tel
  if (ASSET.test(href) || ASSET_DIR.test(href)) return false;
  const path = href.replace(/[#?].*$/, "").replace(/\/+$/, "") || "/";
  return !routes.has(path);
}

/* ----------------------------- unwrap ----------------------------- */

const dead = new Map();
let unwrapped = 0;
let filesChanged = 0;

const scrubHtml = (html) =>
  html.replace(
    /<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g,
    (whole, href, inner) => {
      if (!isDead(href)) return whole;
      dead.set(href, (dead.get(href) ?? 0) + 1);
      unwrapped++;
      return inner;
    },
  );

/** Walk every string in the doc; only strings holding an <a> are touched. */
function walk(node) {
  if (Array.isArray(node)) {
    node.forEach((v, i) => {
      if (typeof v === "string") node[i] = v.includes("<a ") ? scrubHtml(v) : v;
      else walk(v);
    });
    return;
  }
  if (!node || typeof node !== "object") return;
  for (const k of Object.keys(node)) {
    const v = node[k];
    if (typeof v === "string") node[k] = v.includes("<a ") ? scrubHtml(v) : v;
    else walk(v);
  }
}

for (const dir of ["pages", "blog"]) {
  for (const f of readdirSync(P("src/content", dir))) {
    const rel = `src/content/${dir}/${f}`;
    const before = readFileSync(P(rel), "utf8");
    const doc = JSON.parse(before);
    walk(doc);
    const after = `${JSON.stringify(doc)}\n`;
    if (after === before) continue;
    filesChanged++;
    if (!DRY) writeFileSync(P(rel), after);
  }
}

console.log(DRY ? "== DRY RUN ==" : "== APPLIED ==");
console.log(`files changed     : ${filesChanged}`);
console.log(`anchors unwrapped : ${unwrapped}`);
console.log("dead targets:");
[...dead].sort((a, b) => b[1] - a[1]).forEach(([h, n]) =>
  console.log(`  ${String(n).padStart(4)}  ${h}`),
);
