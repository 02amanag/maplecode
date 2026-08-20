/**
 * Provenance and regression sweep. Fails loudly if the site has drifted back
 * toward the source it was rebranded from.
 *
 * Three checks:
 *   1. banned tokens — the inherited palette, typefaces and marketing phrases
 *      (docs/BRAND-UI-REVAMP.md §3)
 *   2. n-gram overlap — every string in src/ against the visible text of the
 *      mirror at ../www.seasiainfotech.com
 *   3. per-file overlap ratio — any single file sharing an unusual number of
 *      runs is carrying inherited prose, even if no single run looks damning
 *
 * Text search alone has failed here before: literal searches for the prior
 * owner's name came back clean while fifteen posts sat there word for word.
 * The n-gram diff is the check that found them.
 *
 *   node scripts/seasia-echo-check.mjs
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = new URL("../", import.meta.url).pathname;
const MIRROR = join(ROOT, "../www.seasiainfotech.com");
const N = 5;

/* ------------------------------------------------------------------ */
/* 1. banned tokens                                                    */
/* ------------------------------------------------------------------ */

const BANNED = [
  // the inherited palette
  ["#337BFF", "colour"], ["#4284F4", "colour"], ["#3B82F6", "colour"],
  ["#2563EB", "colour"], ["#1D4ED8", "colour"], ["#06B6D4", "colour"],
  ["#EFF6FF", "colour"], ["#DBEAFE", "colour"], ["#BEDBFF", "colour"],
  // typefaces
  ["Figtree", "font"], ["DM_Sans", "font"], ["DM Sans", "font"],
  ["JetBrains_Mono", "font"], ["Space_Grotesk", "font"],
  // positioning lifted from the source site
  ["AI-Native Engineering for Enterprise Transformation", "phrase"],
  ["AI Pods", "phrase"], ["AI-Native Pods", "phrase"],
  ["3-month warm-up", "phrase"], ["3-month ramp-up", "phrase"],
  ["vendor-switching tax", "phrase"], ["Release Confidence", "phrase"],
  ["every layer of the enterprise", "phrase"],
  ["governed delivery intelligence", "phrase"],
  ["Talk to an Expert", "phrase"],
  // claims Maplecode cannot make (docs/HANDOFF.md)
  // Only affirmative claims. The site says plainly that it holds none of these,
  // and that sentence must not trip the sweep.
  ["ISO 27001 certified", "claim"], ["SOC 2 certified", "claim"],
  ["CMMI Level", "claim"], ["CMMI-appraised", "claim"],
  ["foundingDate:", "claim"], ["25+ years", "claim"],
  ["GTM-WC82ML5", "identifier"],
];

/** Lines that are allowed to mention a banned token, with the reason. */
const TOKEN_ALLOW = [
  ["docs/", "documentation names what is banned"],
  ["scripts/seasia-echo-check.mjs", "this file"],
  ["scripts/redirect-map", "redirect sources are historical urls"],
];

/* ------------------------------------------------------------------ */
/* 2/3. n-gram overlap                                                 */
/* ------------------------------------------------------------------ */

/** Runs that are ordinary industry English, verified by hand. */
const GRAM_ALLOW = new Set([
  "in transit and at rest",
  "keep a human in the",
  "a human in the loop",
  "through a single point of",
  "a single point of contact",
  "across aws azure and gcp",
  "aws azure and gcp with",
  "it starts with a discovery",
  "at the edge or in",
  "the edge or in the",
  "edge or in the cloud",
  "iso 27001 and soc 2",
  "custom software development in dubai",
  "software development company in california",
  "software development company in dubai",
  "development company in dubai uae",
  "every layer of the enterprise",
  "tools platforms we work with",
  // the five office addresses are Maplecode's own, confirmed 2026-08-20
  "horton street suite 101 emeryville",
  "street suite 101 emeryville ca",
  "suite 101 emeryville ca 94608",
  "nad al sheba dubai u",
  "al sheba dubai u a",
  "sheba dubai u a e",
  "ave nw edmonton ab t5s",
  "nw edmonton ab t5s 1k7",
]);

const norm = (s) =>
  s
    .toLowerCase()
    .replace(/&[a-z]+;|&#\d+;/g, " ")
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

function grams(text) {
  const w = norm(text).split(" ").filter(Boolean);
  const out = [];
  for (let i = 0; i + N <= w.length; i++) out.push(w.slice(i, i + N).join(" "));
  return out;
}

function walk(dir, test, acc = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) {
      if (!/node_modules|\.next|\.git|favicon_io/.test(p)) walk(p, test, acc);
    } else if (test(e.name)) acc.push(p);
  }
  return acc;
}

/* ------------------------------------------------------------------ */

const problems = [];
const srcFiles = walk(join(ROOT, "src"), (f) => /\.(tsx?|json|css)$/.test(f));

// --- check 1 -------------------------------------------------------
for (const file of srcFiles) {
  const rel = relative(ROOT, file);
  if (TOKEN_ALLOW.some(([frag]) => rel.startsWith(frag))) continue;
  const text = readFileSync(file, "utf8");
  for (const [token, kind] of BANNED) {
    if (!text.toLowerCase().includes(token.toLowerCase())) continue;
    const lineNo = text.split("\n").findIndex((l) => l.toLowerCase().includes(token.toLowerCase())) + 1;
    problems.push(`BANNED ${kind}: "${token}"  ${rel}:${lineNo}`);
  }
}

// --- checks 2 and 3 ------------------------------------------------
let mirrorFiles = 0;
const mirrorGrams = new Set();
try {
  statSync(MIRROR);
  for (const f of readdirSync(MIRROR)) {
    if (!f.endsWith(".html")) continue;
    mirrorFiles++;
    const html = readFileSync(join(MIRROR, f), "utf8");
    const text = html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ");
    for (const g of grams(text)) mirrorGrams.add(g);
  }
} catch {
  console.log(`! mirror not found at ${MIRROR} — overlap checks skipped.`);
  console.log("  Keep the mirror until the separation is signed off: it is the evidence.\n");
}

const perFile = [];
if (mirrorFiles > 0) {
  for (const file of srcFiles) {
    const rel = relative(ROOT, file);
    if (rel.startsWith("docs/")) continue;
    const raw = readFileSync(file, "utf8");
    let text;
    if (file.endsWith(".json")) {
      text = JSON.stringify(JSON.parse(raw)).replace(/<[^>]+>/g, " ");
    } else {
      text = (raw.match(/"[^"\n]{12,}"|'[^'\n]{12,}'|`[^`]{12,}`|>[^<>{}\n]{12,}</g) || []).join(" ");
    }
    const all = grams(text);
    if (!all.length) continue;
    const hits = all.filter((g) => mirrorGrams.has(g) && !GRAM_ALLOW.has(g));
    if (!hits.length) continue;
    const ratio = hits.length / all.length;
    perFile.push({ rel, hits: [...new Set(hits)], ratio, total: all.length });
    for (const g of new Set(hits)) problems.push(`SHARED RUN: "${g}"  ${rel}`);
    // a file above 2% shared runs is carrying inherited prose, not coincidence
    if (ratio > 0.02) problems.push(`OVERLAP ${(ratio * 100).toFixed(1)}%  ${rel}  (${hits.length}/${all.length} runs)`);
  }
}

/* ------------------------------------------------------------------ */

console.log(`checked ${srcFiles.length} source files against ${mirrorFiles} mirror pages ` +
  `(${mirrorGrams.size} ${N}-word runs)\n`);

if (!problems.length) {
  console.log("PASS — no banned tokens, no unexplained shared runs.");
  process.exit(0);
}

for (const p of problems) console.log("  " + p);
console.log(`\nFAIL — ${problems.length} problem${problems.length === 1 ? "" : "s"}.`);
console.log("Every hit is either a regression or a run that belongs on GRAM_ALLOW with a reason.");
process.exit(1);
