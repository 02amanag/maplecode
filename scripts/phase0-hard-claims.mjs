/**
 * Phase 0i — numeric claims that escaped the first sweep.
 *
 * phase0-strip.mjs required a first-person marker (we/our/Maplecode) before treating a
 * tenure or count token as a claim. That was wrong for strings like "20+ years of digital
 * engineering" or "150+ AI Integration Consultants, 200+ projects across 25 countries",
 * which assert the same untrue things without naming us.
 *
 * Scope here is deliberately narrow: verifiable-and-false quantities only. Puffery
 * ("a leading provider", "world-class") is left alone — it is not a factual claim, and
 * the Phase 3 rewrite removes that register anyway per the style guide.
 *
 *   node scripts/phase0-hard-claims.mjs [--dry]
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DRY = process.argv.includes("--dry");
const ROOT = new URL("..", import.meta.url).pathname;

/** Quantities Maplecode cannot substantiate. */
const HARD = new RegExp(
  [
    String.raw`\b\d{2,}\+?\s*years?\b`, // 20+ years, 24 years, 30 years
    String.raw`\b(two|three)\s+decades\b`,
    String.raw`\bdecades\s+of\b`,
    String.raw`\b\d+\s*[MBK]\+?\s*(users|customers|downloads|transactions|records)\b`,
    // Allow a couple of adjectives between the number and the noun — "500+ highly
    // skilled professionals", "200+ enterprise projects" both slipped through without it.
    String.raw`\b\d{2,}\+\s*(?:[a-z-]+\s+){0,3}(clients|customers|projects|countries|employees|experts|engineers|consultants|professionals|specialists|apps|applications|implementations|deployments|products)\b`,
    String.raw`\btrusted by\b`,
    String.raw`\b(award-winning|top-rated|No\.?\s*1)\b`,
  ].join("|"),
  "i",
);

/**
 * Legacy estates genuinely are decades old, and that is a fact about the client's system
 * rather than a claim about us. Keep those.
 *
 * This must stay tight. An earlier version matched the bare word "built" anywhere in the
 * string, which suppressed detection on "Leverage two decades of proven success in
 * delivering enterprise-grade IoT applications built for scale". Require the number to be
 * describing an age.
 */
const ABOUT_LEGACY = new RegExp(
  [
    // "built 15-30 years ago", "a system 20 years old"
    String.raw`\b\d[\d\s–-]*(years?|decades?)\s+(ago|old)\b`,
    // "Two decades of accumulated behaviour" — the system's history, not our tenure
    String.raw`\b(two|three|four|\d+)?\s*decades?\s+of\s+(accumulated|accreted|accreting|embedded|undocumented|incremental|layered)\b`,
  ].join("|"),
  "i",
);

const isBad = (s) => HARD.test(s) && !ABOUT_LEGACY.test(s);

const sentences = (s) => s.match(/[^.!?]+[.!?]+["')\]]*\s*|[^.!?]+$/g) ?? [s];

const removed = [];
const flagged = [];

function scrubProse(text, file, path) {
  const all = sentences(text);
  const kept = all.filter((s) => !isBad(s));
  if (kept.length === all.length) return text;
  removed.push({ file, path, text: text.replace(/\s+/g, " ").slice(0, 110) });
  return kept.join("").trim();
}

function scrubHtml(html, file, path) {
  let out = html.replace(/>([^<]{20,})</g, (whole, text) => {
    const all = sentences(text);
    const kept = all.filter((s) => !isBad(s));
    if (kept.length === all.length) return whole;
    removed.push({ file, path, text: text.replace(/\s+/g, " ").slice(0, 110) });
    return `>${kept.join("").trim()}<`;
  });
  for (const tag of ["p", "li", "h2", "h3", "h4", "strong", "em"]) {
    out = out.replace(new RegExp(`<${tag}[^>]*>\\s*(&nbsp;|\\s)*</${tag}>`, "gi"), "");
  }
  return out;
}

function walk(node, file, path) {
  if (Array.isArray(node)) {
    for (let i = node.length - 1; i >= 0; i--) {
      const child = node[i];
      const p = `${path}[${i}]`;
      if (typeof child === "string") {
        if (!isBad(child)) continue;
        const prose = /\.(paragraphs|lead)$/.test(path);
        const cleaned = prose ? scrubProse(child, file, p) : "";
        if (cleaned) node[i] = cleaned;
        else {
          removed.push({ file, path: p, text: child.replace(/\s+/g, " ").slice(0, 110) });
          node.splice(i, 1);
        }
        continue;
      }
      if (child && typeof child === "object") {
        const unit =
          ("title" in child && "text" in child) || ("q" in child && "a" in child);
        if (unit && isBad(JSON.stringify(child))) {
          removed.push({ file, path: p, text: JSON.stringify(child).slice(0, 110) });
          node.splice(i, 1);
          continue;
        }
        walk(child, file, p);
      }
    }
    return;
  }
  if (!node || typeof node !== "object") return;
  for (const key of Object.keys(node)) {
    const val = node[key];
    const p = `${path}.${key}`;
    if (typeof val === "string") {
      if (!isBad(val)) continue;
      if (/^(title|metaTitle|description|heading|slug)$/.test(key)) {
        flagged.push({ file, path: p, text: val });
        continue;
      }
      node[key] = key === "bodyHtml" ? scrubHtml(val, file, p) : scrubProse(val, file, p);
      continue;
    }
    walk(val, file, p);
  }
}

let changed = 0;
for (const dir of ["pages", "blog"]) {
  for (const f of readdirSync(join(ROOT, "src/content", dir))) {
    const abs = join(ROOT, "src/content", dir, f);
    const before = readFileSync(abs, "utf8");
    const doc = JSON.parse(before);
    walk(doc, `${dir}/${f}`, "");
    const after = `${JSON.stringify(doc)}\n`;
    if (after === before) continue;
    changed++;
    if (!DRY) writeFileSync(abs, after);
  }
}

console.log(DRY ? "== DRY RUN ==" : "== APPLIED ==");
console.log(`files changed : ${changed}`);
console.log(`units removed : ${removed.length}`);
removed.slice(0, 30).forEach((r) => console.log(`  • ${r.file} ${r.path}\n      ${r.text}`));
if (removed.length > 30) console.log(`  … and ${removed.length - 30} more`);
if (flagged.length) {
  console.log("\nFLAGGED (titles/headings — need writing):");
  flagged.forEach((f) => console.log(`  • ${f.file} ${f.path}\n      ${f.text}`));
}
