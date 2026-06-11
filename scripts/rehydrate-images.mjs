/**
 * The original site served images through the Next.js image optimizer, so many
 * underlying files (e.g. /images/fleet.png) were never saved by wget as their
 * logical path — only as optimizer blobs:
 *   _next/image?url=%2Fimages%2Ffleet.png&w=2048&q=75
 * This script reads those blobs, resolves the logical path from the `url` param,
 * and copies the highest-resolution variant into public/<logical path> when that
 * file is missing.
 *
 *   node scripts/rehydrate-images.mjs
 */
import { readdirSync, existsSync, mkdirSync, copyFileSync, statSync } from "node:fs";
import { join, dirname } from "node:path";

const NEXT_DIR = new URL("../../www.seasiainfotech.com/_next/", import.meta.url).pathname;
const PUBLIC = new URL("../public/", import.meta.url).pathname;

if (!existsSync(NEXT_DIR)) {
  console.error("no _next dir at", NEXT_DIR);
  process.exit(0);
}

// logical path -> { file, w }
const best = new Map();
let scanned = 0;

for (const name of readdirSync(NEXT_DIR)) {
  if (!name.startsWith("image?url=")) continue;
  scanned++;
  const m = name.match(/url=([^&]+)/);
  if (!m) continue;
  let logical;
  try {
    logical = decodeURIComponent(m[1]);
  } catch {
    continue;
  }
  if (!logical.startsWith("/")) logical = "/" + logical;
  if (/^https?:/i.test(logical)) continue; // external
  const wMatch = name.match(/[?&]w=(\d+)/);
  const w = wMatch ? parseInt(wMatch[1], 10) : 0;
  const prev = best.get(logical);
  if (!prev || w > prev.w) best.set(logical, { file: join(NEXT_DIR, name), w });
}

let copied = 0;
let skipped = 0;
for (const [logical, { file }] of best) {
  const dest = join(PUBLIC, logical);
  if (existsSync(dest)) {
    skipped++;
    continue;
  }
  try {
    if (statSync(file).size < 100) continue; // skip empty/error blobs
    mkdirSync(dirname(dest), { recursive: true });
    copyFileSync(file, dest);
    copied++;
  } catch (e) {
    console.warn("fail", logical, e.message);
  }
}

console.log(`scanned ${scanned} optimizer blobs · logical paths ${best.size}`);
console.log(`rehydrated ${copied} missing images · ${skipped} already present`);
