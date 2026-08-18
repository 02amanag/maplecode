/**
 * Phase 0b/0c — delete remaining Seasia-subject blogs, then strip false claims and
 * Seasia product names from every survivor.
 *
 * Removal is by whole structural unit (faq pair, bullet, item, sentence) so prose never
 * ends up ungrammatical. Phase 3 rewrites this copy properly; Phase 0 only guarantees
 * nothing false or borrowed ships.
 *
 *   node phase0-strip.mjs [--dry]
 */
import { readdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";

const DRY = process.argv.includes("--dry");
const ROOT = "/home/fiftyfive/Documents/seasia-site/maplecode";
const P = (...p) => join(ROOT, ...p);

/* ---------------- 0b: blogs whose subject is Seasia's IP or awards ---------------- */

const DELETE_BLOGS = [
  // Entirely about Seasia's SAM methodology and Prodacker tooling
  "navigating-agile-challenges-with-sam",
  // Dedicated "2x Efficient Execution with Prodacker" section
  "data-driven-decision-making-in-software-development",
  // Third-party rankings *of Seasia*, attributed to Maplecode. Verifiably false —
  // Superb Companies and Techreviewer publish their lists. Two also claim UK presence.
  "maplecode-honored-as-leading-uk-crm-consulting-company",
  "web-and-iot-development-company-uk",
  "enterprise-software-development-company-usa",
];

let blogsDeleted = 0;
for (const slug of DELETE_BLOGS) {
  const rel = `src/content/blog/${slug}.json`;
  blogsDeleted++;
  if (!DRY) rmSync(P(rel), { force: true });
}

/* ------------------------------- 0c: strip rules ------------------------------- */

/**
 * Seasia's product and methodology names. Always removed, no exceptions.
 *
 * Split by case-sensitivity: SAM, SAM-QE and PRISM are only Seasia's when written in
 * caps. Matching them loosely caught "Blue Prism" — a real third-party RPA vendor
 * legitimately named on the RPA page — so those three are case-sensitive, and Blue Prism
 * is excluded outright.
 */
const PRODUCT_CI =
  /\b(Prodacker|BugBot|AI-?CoachX|AI-?InspectX|DevOpsGenie|InfraLens|InfraSecure|IntelliExtract|LeadsPortal|MoboRaptors?|RaptorVista|RevizoBoard|Releasaurs)\b/i;
const PRODUCT_CS = /\b(SAM-QE|SAM|PRISM)\b/;
const NOT_PRODUCT = /\bBlue\s+Prism\b/i;

const isProduct = (s) =>
  !NOT_PRODUCT.test(s) && (PRODUCT_CI.test(s) || PRODUCT_CS.test(s));

/** First-person markers — the difference between a claim and a citation. */
const OURS = /\b(we|we're|our|ours|us|Maplecode|Maplecode's)\b/i;

const CERT = /\b(ISO\s*27001|ISO\s*9001|CMMI[-\s]?(Level|L)?\s*\d?|SOC\s*2)\b/i;
const TENURE = /\b(\d{2}\+?\s*years|Est\.\s*19\d\d|since\s*(19|20)\d\d)\b/i;
const FORTUNE = /\bFortune\s*500\b/i;
const ANALYST = /\b(Gartner|Clutch|Techreviewer|Superb Companies)\b/i;
const COUNTS =
  /\b(600\+|20\+\s*countries|\d{3,4}\+\s*(clients|customers|projects)|5\s*Global Delivery Centers)\b/i;
const INDIA = /\b(India|Indian|Mohali|Punjab|Pvt\.?\s*Ltd)\b|\+91/i;

/** A citation credits someone else's research; that stays. */
const CITATION =
  /(gartner\.com|clutch\.co|predicts?|projected|report|survey|research|according to|estimates?|forecasts?)/i;

/**
 * Should this string be removed?
 * Product names: always. Everything else: only when Maplecode is claiming it.
 */
function isBad(s) {
  if (isProduct(s)) return "product-name";
  if (INDIA.test(s)) return "india";
  if (COUNTS.test(s)) return "client-counts";
  const mine = OURS.test(s);
  if (CERT.test(s) && mine) return "certification-claim";
  if (TENURE.test(s) && mine) return "tenure-claim";
  if (FORTUNE.test(s) && mine) return "fortune-500-client-claim";
  if (ANALYST.test(s) && mine && !CITATION.test(s)) return "analyst-claim";
  return null;
}

const removed = [];
const flagged = [];
const note = (bucket, file, path, reason, text) =>
  bucket.push({ file, path, reason, text: text.replace(/\s+/g, " ").slice(0, 150) });

/** Split prose into sentences, keeping terminators. */
const sentences = (s) => s.match(/[^.!?]+[.!?]+["')\]]*\s*|[^.!?]+$/g) ?? [s];

/** Drop only the offending sentences; returns "" when nothing survives. */
function scrubProse(s, file, path, reason) {
  const kept = sentences(s).filter((sent) => !isBad(sent));
  if (kept.length === sentences(s).length) return s;
  note(removed, file, path, `${reason}:sentence`, s);
  return kept.join("").trim();
}

/** Remove offending sentences inside HTML text, then drop emptied block elements. */
function scrubHtml(html, file, path) {
  let out = html.replace(/>([^<]{25,})</g, (whole, text) => {
    const kept = sentences(text).filter((sent) => !isBad(sent));
    if (kept.length === sentences(text).length) return whole;
    note(removed, file, path, "bodyHtml:sentence", text);
    return `>${kept.join("").trim()}<`;
  });
  // Elements left with nothing in them
  for (const tag of ["p", "li", "h2", "h3", "h4", "blockquote", "strong", "em"]) {
    out = out.replace(
      new RegExp(`<${tag}[^>]*>\\s*(&nbsp;|\\s)*\\s*</${tag}>`, "gi"),
      "",
    );
  }
  return out.replace(/<ul>\s*<\/ul>|<ol>\s*<\/ol>/gi, "");
}

/** Walk a page/blog object, removing bad units in place. */
function scrub(node, file, path) {
  if (Array.isArray(node)) {
    for (let i = node.length - 1; i >= 0; i--) {
      const child = node[i];
      const p = `${path}[${i}]`;

      // Whole-unit removal: a bad bullet string, or a bad {title,text} / {q,a} object.
      if (typeof child === "string") {
        const why = isBad(child);
        if (!why) continue;
        if (/\.(paragraphs|lead)\[/.test(p) || path.endsWith(".paragraphs") || path.endsWith(".lead")) {
          const cleaned = scrubProse(child, file, p, why);
          if (cleaned) node[i] = cleaned;
          else {
            note(removed, file, p, `${why}:whole-string`, child);
            node.splice(i, 1);
          }
        } else {
          note(removed, file, p, `${why}:unit`, child);
          node.splice(i, 1);
        }
        continue;
      }

      if (child && typeof child === "object") {
        const blob = JSON.stringify(child);
        const why = isBad(blob);
        const isUnit =
          ("title" in child && "text" in child) || ("q" in child && "a" in child);
        if (why && isUnit) {
          note(removed, file, p, `${why}:unit`, blob);
          node.splice(i, 1);
          continue;
        }
        scrub(child, file, p);
      }
    }
    return;
  }

  if (!node || typeof node !== "object") return;

  for (const key of Object.keys(node)) {
    const val = node[key];
    const p = `${path}.${key}`;

    if (typeof val === "string") {
      const why = isBad(val);
      if (!why) continue;
      // Headings, titles and metadata cannot just vanish — flag for hand-writing.
      if (/^(title|metaTitle|description|heading|slug|canonical)$/.test(key)) {
        note(flagged, file, p, why, val);
        continue;
      }
      if (key === "bodyHtml") {
        node[key] = scrubHtml(val, file, p);
        continue;
      }
      const cleaned = scrubProse(val, file, p, why);
      node[key] = cleaned;
      if (!cleaned) note(flagged, file, p, `${why}:emptied`, val);
      continue;
    }
    scrub(val, file, p);
  }
}

/* --------------------------------- run --------------------------------- */

let filesChanged = 0;
for (const dir of ["pages", "blog"]) {
  for (const f of readdirSync(P("src/content", dir))) {
    const rel = `src/content/${dir}/${f}`;
    const before = readFileSync(P(rel), "utf8");
    const doc = JSON.parse(before);
    scrub(doc, `${dir}/${f}`, "");
    // hero.lead / sections must not end up empty arrays that break templates
    const after = `${JSON.stringify(doc)}\n`;
    if (after === before) continue;
    filesChanged++;
    if (!DRY) writeFileSync(P(rel), after);
  }
}

/* -------------------------------- report -------------------------------- */

console.log(DRY ? "== DRY RUN ==" : "== APPLIED ==");
console.log(`blogs deleted (Seasia subject) : ${blogsDeleted}`);
console.log(`files modified                 : ${filesChanged}`);
console.log(`units/sentences removed        : ${removed.length}`);
console.log(`FLAGGED for hand-writing       : ${flagged.length}`);

const byReason = {};
for (const r of removed) {
  const k = r.reason.split(":")[0];
  byReason[k] = (byReason[k] ?? 0) + 1;
}
console.log("\nremoved by reason:");
Object.entries(byReason)
  .sort((a, b) => b[1] - a[1])
  .forEach(([k, n]) => console.log(`  ${String(n).padStart(4)}  ${k}`));

console.log("\nFLAGGED (titles/headings that need a human sentence):");
flagged.forEach((f) => console.log(`  • ${f.file} ${f.path}\n      [${f.reason}] ${f.text}`));

writeFileSync(
  "/tmp/claude-1000/-home-fiftyfive-Documents-seasia-site/85a119c5-1612-4e7b-8bd4-caaab26d5c0f/scratchpad/strip-report.json",
  JSON.stringify({ removed, flagged }, null, 1),
);
