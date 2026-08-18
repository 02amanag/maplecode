/**
 * Regenerates scripts/redirect-map-removed.json.
 *
 * Content removed in the separation (case studies, accelerator product pages, award
 * posts, press releases) has no equivalent page, so those URLs are mapped to the nearest
 * honest destination. The list is derived by diffing the current content against the
 * baseline commit, so it stays correct as more content is retired.
 *
 *   node scripts/build-removed-redirects.mjs [--base <ref>]
 */
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const baseIdx = process.argv.indexOf("--base");
const BASE = baseIdx === -1 ? "HEAD" : process.argv[baseIdx + 1];

// execFileSync with an argument array — no shell, so a ref containing shell
// metacharacters is passed to git as a literal argument rather than interpreted.
const git = (...args) => execFileSync("git", args, { cwd: ROOT, encoding: "utf8" });
const slugsAt = (dir) =>
  git("ls-tree", "-r", "--name-only", BASE, dir)
    .trim()
    .split("\n")
    .filter(Boolean)
    .map((p) => p.split("/").pop().replace(/\.json$/, ""));

const currentPages = new Set(
  readdirSync(join(ROOT, "src/content/pages")).map((f) => f.replace(/\.json$/, "")),
);
const currentBlog = new Set(
  readdirSync(join(ROOT, "src/content/blog")).map((f) => f.replace(/\.json$/, "")),
);

// Types come from the baseline registry — the current one no longer lists retired slugs.
const types = Object.fromEntries(
  [
    ...git("show", `${BASE}:src/content/registry.ts`).matchAll(
      /slug:\s*"([^"]+)",\s*type:\s*"([^"]+)"/g,
    ),
  ].map((m) => [m[1], m[2]]),
);

// Slugs already handled by the consolidation map must not be duplicated here.
const consolidated = JSON.parse(
  readFileSync(join(ROOT, "scripts/redirect-map.json"), "utf8"),
);

const pages = {};
for (const slug of slugsAt("src/content/pages")) {
  if (currentPages.has(slug) || slug in consolidated) continue;
  pages[`/${slug}`] =
    types[slug] === "company" ? "/about-us" : "/services";
}

const blog = {};
for (const slug of slugsAt("src/content/blog")) {
  if (currentBlog.has(slug)) continue;
  blog[`/blog/${slug}`] = "/blog";
  // A few inherited slugs contain spaces and other characters that arrive
  // percent-encoded. A source with a literal space never matches the request, so
  // register the encoded form as well.
  const encoded = `/blog/${encodeURIComponent(slug)}`;
  if (encoded !== `/blog/${slug}`) blog[encoded] = "/blog";
}

writeFileSync(
  join(ROOT, "scripts/redirect-map-removed.json"),
  `${JSON.stringify({ pages, blog }, null, 1)}\n`,
);

console.log(`baseline            : ${BASE}`);
console.log(`retired page URLs   : ${Object.keys(pages).length}`);
console.log(`retired blog URLs   : ${Object.keys(blog).length}`);
