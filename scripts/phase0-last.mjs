/**
 * Phase 0g — the four remaining genuine problems, each judged individually.
 *
 * Deliberately NOT touched: "aligned to ISO 27001", "helps you comply with HIPAA/GDPR",
 * "ISO 27001 certification support". Those describe services Maplecode sells and
 * standards it engineers against — true statements, not claims to hold a certificate.
 * Listed in the session report so the owner can veto any of them.
 *
 *   node phase0-last.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = "/home/fiftyfive/Documents/seasia-site/maplecode";
const p = (slug) => join(ROOT, "src/content/pages", `${slug}.json`);
const load = (slug) => JSON.parse(readFileSync(p(slug), "utf8"));
const save = (slug, doc) => writeFileSync(p(slug), `${JSON.stringify(doc)}\n`);

const done = [];

/* 1. bgImage pointing at a deleted Seasia-named asset. Renders as a CSS background,
      which is why the src= sweep did not catch it. Reuse the gradient already on the
      adjacent section. */
{
  const doc = load("cloud-modernization-services");
  const s = doc.sections[2];
  const was = s.bgImage;
  s.bgImage = "/images/modernization/bg-gradient.webp";
  save("cloud-modernization-services", doc);
  done.push(`cloud-modernization-services: bgImage ${was} → ${s.bgImage}`);
}

/* 2. A third entity name, with the Indian corporate form again. */
{
  const doc = load("privacy-policy");
  const was = doc.sections[0].paragraphs[2];
  doc.sections[0].paragraphs[2] = "Maplecode";
  save("privacy-policy", doc);
  done.push(`privacy-policy: "${was}" → "Maplecode"`);
}

/* 3. FAQ telling buyers to screen vendors on certifications Maplecode does not hold. */
{
  const doc = load("it-consulting-services");
  let n = 0;
  for (const s of doc.sections) {
    if (!Array.isArray(s.faqs)) continue;
    const before = s.faqs.length;
    s.faqs = s.faqs.filter((f) => !/ISO\s*27001|CMMI/i.test(JSON.stringify(f)));
    n += before - s.faqs.length;
  }
  save("it-consulting-services", doc);
  done.push(`it-consulting-services: dropped ${n} certification-screening FAQ`);
}

/* 4. "Proven governance frameworks deployed for Fortune 500s" — a client claim,
      sitting in paragraphs rather than items, which is why the item sweep missed it. */
{
  const doc = load("dataops-services");
  let n = 0;
  for (const s of doc.sections) {
    if (!Array.isArray(s.paragraphs)) continue;
    const before = s.paragraphs.length;
    s.paragraphs = s.paragraphs.filter((t) => !/Fortune\s*500/i.test(t));
    n += before - s.paragraphs.length;
  }
  save("dataops-services", doc);
  done.push(`dataops-services: dropped ${n} Fortune 500 paragraph`);
}

console.log("== APPLIED ==");
done.forEach((d) => console.log(`  • ${d}`));
