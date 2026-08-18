/**
 * Phase 0d — the handful of places that need a written sentence rather than a deletion.
 *
 *   node phase0-handfix.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = "/home/fiftyfive/Documents/seasia-site/maplecode";
const load = (slug) =>
  JSON.parse(readFileSync(join(ROOT, "src/content/pages", `${slug}.json`), "utf8"));
const save = (slug, doc) =>
  writeFileSync(
    join(ROOT, "src/content/pages", `${slug}.json`),
    `${JSON.stringify(doc)}\n`,
  );

const done = [];

/* --- 1. sections left with only a heading after their Seasia content was cut --- */

for (const [slug, heading] of [
  ["application-services", "Proprietary Tools & Frameworks in Action"],
  ["enterprise-application-development", "Proprietary Tools & Frameworks in Action"],
  ["generative-ai", "Client Stories"],
]) {
  const doc = load(slug);
  const before = doc.sections.length;
  doc.sections = doc.sections.filter((s) => s.heading !== heading);
  save(slug, doc);
  done.push(`${slug}: dropped section "${heading}" (${before} → ${doc.sections.length})`);
}

/* --- 2. SAM-branded delivery headings; the process steps under them are fine --- */

for (const [slug, from, to] of [
  ["quality-engineering-services", "Our Delivery Approach: SAM-QE", "Our Delivery Approach"],
  [
    "application-services",
    "How We Deliver Using Maplecode Agile Model (SAM)",
    "How We Deliver",
  ],
  [
    "enterprise-application-development",
    "How We Deliver Using Maplecode Agile Model (SAM)",
    "How We Deliver",
  ],
]) {
  const doc = load(slug);
  let hit = false;
  for (const s of doc.sections) {
    if (s.heading !== from) continue;
    s.heading = to;
    hit = true;
  }
  if (hit) {
    save(slug, doc);
    done.push(`${slug}: heading "${from}" → "${to}"`);
  }
}

/* --- 3. hero leads: the claim was the whole sentence, so these need writing --- */

const LEADS = {
  // was: "...trusted by enterprises worldwide to drive responsible digital
  //       transformation since 2000."
  "about-us":
    "Senior engineers who take ownership of the work most teams route around — " +
    "legacy migration, data correctness, and the release risk that comes with both. " +
    "We build systems your own engineers can run without us.",

  // was: "Startups, SMEs, and Fortune 500s trust Maplecode for..."
  "it-outsourcing-services":
    "Engineering capacity that arrives already fluent in your stack. Offshore, " +
    "nearshore, or embedded with your team — with the documentation and handover " +
    "discipline that keeps the system yours, not ours.",

  "it-outsourcing":
    "Engineering capacity that arrives already fluent in your stack. Offshore, " +
    "nearshore, or embedded with your team — with the documentation and handover " +
    "discipline that keeps the system yours, not ours.",

  // was: "Join hands with a CMMI Level 5-certified IT leader..."
  partnership:
    "Partner with a team that builds what it sells. Joint delivery, shared " +
    "roadmaps, and engineers who show up to your architecture reviews rather than " +
    "sending a summary afterwards.",
};

for (const [slug, lead] of Object.entries(LEADS)) {
  const doc = load(slug);
  const had = doc.hero.lead?.[0] ?? "(empty)";
  doc.hero.lead = [lead];
  save(slug, doc);
  done.push(`${slug}: hero lead rewritten (was: "${had.slice(0, 70)}...")`);
}

console.log("== APPLIED ==");
done.forEach((d) => console.log(`  • ${d}`));
