/**
 * Rebuilds the listing indexes from the content JSON already on disk.
 *
 * Unlike extract.mjs (which regenerates content from the wget mirror and wipes
 * src/content first), this only reads src/content/<collection>/*.json and
 * rewrites the matching <collection>-index.json. Nothing is deleted.
 *
 *   node scripts/build-content-index.mjs
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CONTENT = new URL("../src/content/", import.meta.url).pathname;

const COLLECTIONS = [
  { dir: "blog", index: "blog-index.json" },
  { dir: "news", index: "news-index.json" },
  { dir: "thought-leadership", index: "thought-leadership-index.json" },
];

/** Index entries carry only what the listing cards render. */
function toEntry(post) {
  const entry = {
    slug: post.slug,
    title: post.title,
    description: post.description ?? "",
  };
  if (post.date) entry.date = post.date;
  if (post.category) entry.category = post.category;
  if (post.heroImage) entry.heroImage = post.heroImage;
  const reading = Number(post.readingTime);
  if (Number.isFinite(reading) && reading > 0) entry.readingTime = reading;
  return entry;
}

for (const { dir, index } of COLLECTIONS) {
  const files = readdirSync(join(CONTENT, dir)).filter((f) => f.endsWith(".json"));
  const entries = files
    .map((f) => JSON.parse(readFileSync(join(CONTENT, dir, f), "utf8")))
    .filter((p) => p.slug && p.title)
    .map(toEntry)
    // newest first; undated posts sink to the bottom
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));

  writeFileSync(join(CONTENT, index), JSON.stringify(entries));
  console.log(`${index}: ${entries.length} entries (from ${files.length} files)`);
}
