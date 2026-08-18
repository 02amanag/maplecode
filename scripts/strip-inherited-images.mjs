/**
 * Removes every inherited image reference from src/content.
 *
 * All 105 images the content referenced were byte-identical to files in the
 * previous owner's site mirror. Four of them rendered that company's name or
 * logo in the pixels, which no text search over the HTML could ever catch.
 *
 * What this does:
 *   - blog heroImage  -> the generated, original SVG for that slug
 *   - blog bodyHtml   -> inline <img> removed, including CTA banners wrapped
 *                        in an <a>, and the empty <p></p> left behind
 *   - page bgImage    -> removed (PageHero and SectionRenderer both treat it
 *                        as optional and draw their own hairline grid)
 *
 *   node scripts/strip-inherited-images.mjs [--dry]
 */
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("../", import.meta.url).pathname;
const BLOG = join(ROOT, "src/content/blog");
const PAGES = join(ROOT, "src/content/pages");
const ART = join(ROOT, "public/generated/blog");
const DRY = process.argv.includes("--dry");

/** Any local asset path that is not our own generated art. */
const INHERITED = /^\/(uploads|images|revamp|shapes|thumbnails)\//;

let heroesRepointed = 0;
let heroesDropped = 0;
let imgsRemoved = 0;
let anchorsRemoved = 0;
let pageBgRemoved = 0;

/* ------------------------------- blog ------------------------------- */
for (const file of readdirSync(BLOG).filter((f) => f.endsWith(".json")).sort()) {
  const path = join(BLOG, file);
  const post = JSON.parse(readFileSync(path, "utf8"));
  let touched = false;

  // 1. hero image — repoint inherited ones, and fill the gap on posts that
  //    never had one, so the listing grid is uniform
  const heroIsInherited = post.heroImage && INHERITED.test(post.heroImage);
  if (heroIsInherited || !post.heroImage) {
    if (existsSync(join(ART, `${post.slug}.svg`))) {
      post.heroImage = `/generated/blog/${post.slug}.svg`;
      heroesRepointed++;
      touched = true;
    } else if (heroIsInherited) {
      delete post.heroImage;
      heroesDropped++;
      touched = true;
    }
  }

  // 2. inline images in the body
  if (post.bodyHtml) {
    const before = post.bodyHtml;
    let html = before;

    // banner images wrapped in a link — drop the whole anchor
    html = html.replace(/<a\b[^>]*>\s*<img\b[^>]*>\s*<\/a>/gi, (m) => {
      if (!/src=["'](?:\/(?:uploads|images|revamp|shapes|thumbnails)\/)/i.test(m)) return m;
      anchorsRemoved++;
      return "";
    });

    // bare inline images
    html = html.replace(/<img\b[^>]*>/gi, (m) => {
      if (!/src=["'](?:\/(?:uploads|images|revamp|shapes|thumbnails)\/)/i.test(m)) return m;
      imgsRemoved++;
      return "";
    });

    // the empty paragraph the extractor left under each image
    html = html.replace(/<p>\s*<\/p>/gi, "");

    if (html !== before) {
      post.bodyHtml = html;
      touched = true;
    }
  }

  if (touched && !DRY) writeFileSync(path, JSON.stringify(post) + "\n");
}

/* ------------------------------- pages ------------------------------ */
for (const file of readdirSync(PAGES).filter((f) => f.endsWith(".json")).sort()) {
  const path = join(PAGES, file);
  const page = JSON.parse(readFileSync(path, "utf8"));
  let touched = false;

  const scrub = (node) => {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) return node.forEach(scrub);
    for (const [k, v] of Object.entries(node)) {
      if (typeof v === "string" && INHERITED.test(v) && /image/i.test(k)) {
        delete node[k];
        pageBgRemoved++;
        touched = true;
      } else scrub(v);
    }
  };
  scrub(page);

  if (touched && !DRY) writeFileSync(path, JSON.stringify(page) + "\n");
}

console.log(DRY ? "DRY RUN — nothing written" : "written");
console.log(`  blog heroImage repointed to generated art : ${heroesRepointed}`);
console.log(`  blog heroImage dropped (no art)           : ${heroesDropped}`);
console.log(`  inline <img> removed                      : ${imgsRemoved}`);
console.log(`  <a><img></a> banners removed              : ${anchorsRemoved}`);
console.log(`  page image fields removed                 : ${pageBgRemoved}`);
