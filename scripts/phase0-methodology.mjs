/**
 * Phase 0h — Seasia's methodology names survived the SAM sweep because they appear
 * spelled out without the acronym: "Maplecode Agile Model", "Maplecode Agile DevOps
 * Model (SADM)", "Maplecode SecurePath Framework". SADM gives the same game away as
 * SAM did — Seasia Agile DevOps Model.
 *
 *   node phase0-methodology.mjs [--dry]
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DRY = process.argv.includes("--dry");
const ROOT = "/home/fiftyfive/Documents/seasia-site/maplecode";

const BRANDED =
  /Maplecode\s+(Agile\s+Model|Agile\s+DevOps\s+Model|SecurePath\s+Framework)|\(SADM\)/i;

const sentences = (s) => s.match(/[^.!?]+[.!?]+["')\]]*\s*|[^.!?]+$/g) ?? [s];

const removed = [];
const flagged = [];
let filesChanged = 0;

/** Drop offending sentences; return "" if nothing survives. */
function scrubProse(text, file, path) {
  const all = sentences(text);
  const kept = all.filter((s) => !BRANDED.test(s));
  if (kept.length === all.length) return text;
  removed.push({ file, path, text: text.replace(/\s+/g, " ").slice(0, 120) });
  return kept.join("").trim();
}

function scrubHtml(html, file, path) {
  let out = html.replace(/>([^<]{20,})</g, (whole, text) => {
    const all = sentences(text);
    const kept = all.filter((s) => !BRANDED.test(s));
    if (kept.length === all.length) return whole;
    removed.push({ file, path, text: text.replace(/\s+/g, " ").slice(0, 120) });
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
        if (!BRANDED.test(child)) continue;
        const isProse = /\.(paragraphs|lead)$/.test(path);
        const cleaned = isProse ? scrubProse(child, file, p) : "";
        if (cleaned) node[i] = cleaned;
        else {
          removed.push({ file, path: p, text: child.replace(/\s+/g, " ").slice(0, 120) });
          node.splice(i, 1);
        }
        continue;
      }
      if (child && typeof child === "object") {
        const isUnit =
          ("title" in child && "text" in child) || ("q" in child && "a" in child);
        if (isUnit && BRANDED.test(JSON.stringify(child))) {
          removed.push({
            file,
            path: p,
            text: JSON.stringify(child).slice(0, 120),
          });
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
      if (!BRANDED.test(val)) continue;
      if (/^(title|metaTitle|description|heading|slug|canonical)$/.test(key)) {
        flagged.push({ file, path: p, text: val });
        continue;
      }
      node[key] = key === "bodyHtml" ? scrubHtml(val, file, p) : scrubProse(val, file, p);
      continue;
    }
    walk(val, file, p);
  }
}

for (const dir of ["pages", "blog"]) {
  for (const f of readdirSync(join(ROOT, "src/content", dir))) {
    const abs = join(ROOT, "src/content", dir, f);
    const before = readFileSync(abs, "utf8");
    if (!BRANDED.test(before)) continue;
    const doc = JSON.parse(before);
    walk(doc, `${dir}/${f}`, "");
    const after = `${JSON.stringify(doc)}\n`;
    if (after === before) continue;
    filesChanged++;
    if (!DRY) writeFileSync(abs, after);
  }
}

console.log(DRY ? "== DRY RUN ==" : "== APPLIED ==");
console.log(`files changed : ${filesChanged}`);
console.log(`units removed : ${removed.length}`);
removed.forEach((r) => console.log(`  • ${r.file} ${r.path}\n      ${r.text}`));
if (flagged.length) {
  console.log("\nFLAGGED (headings — need a written replacement):");
  flagged.forEach((f) => console.log(`  • ${f.file} ${f.path}\n      ${f.text}`));
}
