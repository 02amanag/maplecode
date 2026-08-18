/**
 * Phase 0f — last leftovers the pattern-based strip could not judge.
 *
 *   node phase0-final.mjs
 */
import { readFileSync, writeFileSync, rmSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = "/home/fiftyfive/Documents/seasia-site/maplecode";
const pagePath = (slug) => join(ROOT, "src/content/pages", `${slug}.json`);
const load = (slug) => JSON.parse(readFileSync(pagePath(slug), "utf8"));
const save = (slug, doc) => writeFileSync(pagePath(slug), `${JSON.stringify(doc)}\n`);

const done = [];

/* ---- 1. client logo walls: real companies' trademarks implying they are clients ---- */

// ai-cognitive-technology section[0] is a `logos` block of 14 marks (Harley, Adani,
// Vodafone Idea, Orange, Target, Mahindra, Assurant...). software-development-company-
// california uses Google's logo as its hero image. Neither is Maplecode's to display.
{
  const doc = load("ai-cognitive-technology");
  const before = doc.sections.length;
  doc.sections = doc.sections.filter(
    (s) => !(s.kind === "logos" && JSON.stringify(s).includes("globaltrust")),
  );
  save("ai-cognitive-technology", doc);
  done.push(`ai-cognitive-technology: removed client logo wall (${before} → ${doc.sections.length} sections)`);
}
{
  const doc = load("software-development-company-california");
  delete doc.hero.image; // was /images/globaltrust/google.svg
  save("software-development-company-california", doc);
  done.push("software-development-company-california: removed Google logo as hero image");
}

// The whole asset directory is third-party marks collected as a client wall.
{
  const dir = join(ROOT, "public/images/globaltrust");
  if (existsSync(dir)) {
    const n = readdirSync(dir).length;
    rmSync(dir, { recursive: true, force: true });
    done.push(`public/images/globaltrust/: deleted ${n} third-party logo files`);
  }
}

/* ---------- 2. Fortune 500 / tenure claims with no first-person marker ---------- */

/** Drop any items/bullets in a page matching a predicate. */
function dropWhere(slug, pred, label) {
  const doc = load(slug);
  let n = 0;
  for (const s of doc.sections ?? []) {
    for (const key of ["items", "bullets", "faqs"]) {
      if (!Array.isArray(s[key])) continue;
      const before = s[key].length;
      s[key] = s[key].filter((entry) => !pred(JSON.stringify(entry)));
      n += before - s[key].length;
    }
  }
  save(slug, doc);
  done.push(`${slug}: dropped ${n} ${label}`);
}

// "Proven governance frameworks deployed for Fortune 500s"
dropWhere("dataops-services", (s) => /Fortune\s*500/i.test(s), "Fortune 500 client claim");

// Result tiles for clients that are Seasia's, not Maplecode's
dropWhere(
  "prompt-engineering-services",
  (s) => /Fortune\s*500|Global FinTech|Tele-Health Startup/i.test(s),
  "unattributable client result tiles",
);

// "20+ years of delivering ... for startups to Fortune 500 enterprises"
dropWhere(
  "python-development-services",
  (s) => /Fortune\s*500|\b\d{2}\+?\s*years/i.test(s),
  "tenure + Fortune 500 claim",
);

// "engineered for Fortune 500 compliance environments"
dropWhere("rpa-solutions", (s) => /Fortune\s*500/i.test(s), "Fortune 500 reference");

// FAQ advising readers to check for ISO 27001 / CMMI-L5 — not false, but it invites
// buyers to screen on credentials Maplecode does not hold.
dropWhere("web-development-services", (s) => /CMMI|ISO\s*27001/i.test(s), "certification FAQ");

console.log("== APPLIED ==");
done.forEach((d) => console.log(`  • ${d}`));
