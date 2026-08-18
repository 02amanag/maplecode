/**
 * Replace individual blog bylines with the organisation byline.
 *
 * The inherited posts credit eight named individuals who were staff of the prior entity.
 * Attributing that writing to them on this site is wrong on two counts: they did not write
 * it for Maplecode, and the rewritten posts are not their words at all.
 *
 * The owner chose an organisation byline over removing the field entirely, so that search
 * engines still see an author and no real person is misattributed.
 *
 *   node scripts/fix-blog-bylines.mjs [--dry]
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DRY = process.argv.includes("--dry");
const ROOT = new URL("..", import.meta.url).pathname;
const DIR = join(ROOT, "src/content/blog");

const replaced = new Map();
let changed = 0;

for (const f of readdirSync(DIR)) {
  const abs = join(DIR, f);
  const post = JSON.parse(readFileSync(abs, "utf8"));
  if (post.author === "Maplecode") continue;
  replaced.set(post.author ?? "(none)", (replaced.get(post.author ?? "(none)") ?? 0) + 1);
  post.author = "Maplecode";
  changed++;
  if (!DRY) writeFileSync(abs, `${JSON.stringify(post)}\n`);
}

console.log(DRY ? "== DRY RUN ==" : "== APPLIED ==");
console.log(`posts rebylined: ${changed}`);
[...replaced]
  .sort((a, b) => b[1] - a[1])
  .forEach(([name, n]) => console.log(`  ${String(n).padStart(3)}  ${name} → Maplecode`));
