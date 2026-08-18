/**
 * Phase 3a — consolidation.
 *
 * The inherited content carried 73 service pages for six service lines, 27 industry pages
 * for eight verticals, and 19 technology pages, with 27 of them byte-identical to another
 * page under a different slug. Rewriting all of it would produce pages competing with each
 * other, and with the six canonical service pages, for the same queries.
 *
 * This folds the tail into a defensible architecture and emits 308 redirects so the
 * retired URLs keep their link equity.
 *
 *   node scripts/consolidate.mjs [--dry]
 *
 * Slugs on the left are retired; the value is where that URL now points. Anything not
 * listed here survives.
 */
import { readdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";

const DRY = process.argv.includes("--dry");
const ROOT = new URL("..", import.meta.url).pathname;

/* --------------------------- the surviving set --------------------------- */

const KEEP = {
  service: [
    // Already rewritten, in the curated nav. Do not touch.
    "ai-engineering",
    "custom-software-development",
    "cloud-modernization",
    "data-platforms",
    "quality-engineering",
    "security-engineering",
    // Distinct commercial models the six do not cover.
    "it-outsourcing", // team extension / staff augmentation
    "ui-ux-design-services", // design as its own discipline
    "managed-it-services", // ongoing operations rather than projects
  ],
  industry: [
    "financial-services", // already rewritten
    "healthcare",
    "manufacturing",
    "logistics",
    "government-public-sector",
    "retail-ecommerce",
    "telecom",
    "edtech",
  ],
  technology: [
    // Ecosystems with genuinely separate buyer intent, and enough substance to
    // write honestly about without repeating custom-software-development.
    "python-development-services",
    "java-development-services",
    ".net-development-services",
    "node-js-development-services",
    "react-native-development-services",
    "amazon-web-services",
  ],
  company: [
    "about-us",
    "contact",
    "partnership",
    "engagement-models",
    "testimonials",
    "custom-software-development-company-dubai",
    "software-development-company-california",
  ],
  legal: ["cookie-policy", "privacy-policy", "terms-conditions"],
};

const kept = new Set(Object.values(KEEP).flat());

/* ------------------------------- redirects ------------------------------- */

/** Retired slug → destination path. */
const REDIRECT = {
  // ---- into /ai-engineering ----
  "agentic-ai": "/ai-engineering",
  "ai-chatbot-development-experts": "/ai-engineering",
  "ai-cognitive-technology": "/ai-engineering",
  "ai-threat-detection": "/security-engineering",
  "artificial-intelligence": "/ai-engineering",
  "artificial-intelligence-consulting": "/ai-engineering",
  "chatbot-experts": "/ai-engineering",
  "generative-ai": "/ai-engineering",
  "large-language-model-development": "/ai-engineering",
  "machine-learning-services": "/ai-engineering",
  "machine-learning-model-development": "/ai-engineering",
  "nlp-and-computer-vision-development": "/ai-engineering",
  "prompt-engineering-services": "/ai-engineering",
  "retrieval-augmented-generation": "/ai-engineering",
  "ai-ml-services": "/ai-engineering",

  // ---- into /cloud-modernization ----
  "cloud-computing-services": "/cloud-modernization",
  "cloud-computing-solutions": "/cloud-modernization",
  "cloud-migration-services": "/cloud-modernization",
  "cloud-modernization-services": "/cloud-modernization",
  "cloud-native-applications": "/cloud-modernization",
  "devops-services": "/cloud-modernization",
  "infrastructure-services": "/cloud-modernization",
  "platform-engineering": "/cloud-modernization",
  "it-support": "/managed-it-services",
  "maintenance-services": "/managed-it-services",
  "sustainable-it-solutions": "/cloud-modernization",

  // ---- into /security-engineering ----
  "cyber-security-services": "/security-engineering",
  "cloud-security-compliance": "/security-engineering",
  "cloud-security-posture-management": "/security-engineering",
  "iam-solutions": "/security-engineering",
  "penetration-testing-services": "/security-engineering",

  // ---- into /quality-engineering ----
  "quality-engineering-services": "/quality-engineering",
  "software-testing-services": "/quality-engineering",
  "security-testing-services": "/quality-engineering",
  "ai-software-testing-services": "/quality-engineering",

  // ---- into /data-platforms ----
  "bi-data-analytics": "/data-platforms",
  "data-analytics-services": "/data-platforms",
  "data-warehouse-services": "/data-platforms",
  "dataops-services": "/data-platforms",
  "big-data": "/data-platforms",
  "predictive-analytics-services": "/data-platforms",
  "document-processing-services": "/data-platforms",
  "power-bi-tableau-visualization": "/data-platforms",
  "data-science-consulting-services": "/data-platforms",
  "database-development-services": "/data-platforms",

  // ---- into /custom-software-development ----
  "android-app-development": "/custom-software-development",
  "ios-app-development": "/custom-software-development",
  "mobile-app-development-services": "/custom-software-development",
  "cross-platform-mobile-app-development": "/custom-software-development",
  "web-development-services": "/custom-software-development",
  "software-development-services": "/custom-software-development",
  "application-services": "/custom-software-development",
  "enterprise-application-development": "/custom-software-development",
  "api-first-development-services": "/custom-software-development",
  "microservices-headless-cms-development": "/custom-software-development",
  "low-code-no-code-development": "/custom-software-development",
  "enterprise-architecture": "/custom-software-development",
  "system-design-architecture": "/custom-software-development",
  "digital-transformation-services": "/services",
  "digital-marketing-transformation": "/services",
  "digital-commerce-services": "/retail-ecommerce",
  "it-consulting-services": "/services",
  "it-outsourcing-services": "/it-outsourcing",
  "bpm-automation": "/custom-software-development",
  "rpa-solutions": "/custom-software-development",
  "zoho-crm-automation-services": "/custom-software-development",
  "iot-solutions": "/custom-software-development",
  "iot-development-services": "/custom-software-development",

  // ---- industries ----
  bfsi: "/financial-services",
  "bfsi-software-development": "/financial-services",
  "banking-consulting-services": "/financial-services",
  fintech: "/financial-services",
  "fintech-software-development": "/financial-services",
  "healthcare-it-services": "/healthcare",
  "healthcare-software-development": "/healthcare",
  "manufacturing-software-development": "/manufacturing",
  "logistics-software-development": "/logistics",
  "ecommerce-software-development": "/retail-ecommerce",
  "telecom-software-development": "/telecom",
  "communication-media": "/telecom",
  "communication-media-technology": "/telecom",
  "education-software-development": "/edtech",
  "electric-vehicle-software": "/industries",
  "electric-vehicle-software-development": "/industries",
  realestate: "/industries",
  "real-estate-software-solutions": "/industries",
  "travel-hospitality": "/industries",
  "travel-hospitality-software-development": "/industries",

  // ---- technologies ----
  "javascript-development-services": "/node-js-development-services",
  microsoft: "/.net-development-services",
  "microsoft-tech": "/.net-development-services",
  "php-development-services": "/technologies",
  "ruby-on-rails-ror-development-services": "/technologies",
  "blockchain-application-experts": "/technologies",
  "web3-development-services": "/technologies",
  "open-source": "/technologies",
};

/* ------------------------------- execute ------------------------------- */

const allSlugs = readdirSync(join(ROOT, "src/content/pages")).map((f) =>
  f.replace(/\.json$/, ""),
);

const problems = [];
for (const slug of allSlugs) {
  const inKeep = kept.has(slug);
  const inRedirect = slug in REDIRECT;
  if (inKeep && inRedirect) problems.push(`${slug}: both kept and redirected`);
  if (!inKeep && !inRedirect) problems.push(`${slug}: unaccounted for`);
}
for (const dest of new Set(Object.values(REDIRECT))) {
  if (dest.startsWith("/") && dest.split("/").length === 2) {
    const target = dest.slice(1);
    const listing = ["services", "industries", "technologies", "resources", "blog"];
    if (!kept.has(target) && !listing.includes(target))
      problems.push(`redirect destination /${target} does not survive`);
  }
}
// A redirect must not point at another redirected slug (chain).
for (const [from, to] of Object.entries(REDIRECT)) {
  const t = to.slice(1);
  if (t in REDIRECT) problems.push(`chain: /${from} -> ${to} -> ${REDIRECT[t]}`);
}

if (problems.length) {
  console.error("REFUSING TO RUN — map is inconsistent:");
  problems.forEach((p) => console.error(`  • ${p}`));
  process.exit(1);
}

let deleted = 0;
for (const slug of Object.keys(REDIRECT)) {
  const abs = join(ROOT, "src/content/pages", `${slug}.json`);
  deleted++;
  if (!DRY) rmSync(abs, { force: true });
}

// registry.ts must stay 1:1 with the page files
const regPath = join(ROOT, "src/content/registry.ts");
const regBefore = readFileSync(regPath, "utf8");
const dropped = new Set(Object.keys(REDIRECT));
const regAfter = regBefore
  .split("\n")
  .filter((line) => {
    const m = line.match(/slug:\s*"([^"]+)"/);
    return !m || !dropped.has(m[1]);
  })
  .join("\n");
if (!DRY) writeFileSync(regPath, regAfter);

console.log(DRY ? "== DRY RUN ==" : "== APPLIED ==");
console.log(`pages before      : ${allSlugs.length}`);
console.log(`retired           : ${deleted}`);
console.log(`surviving         : ${allSlugs.length - deleted}`);
console.log(`registry lines cut: ${regBefore.split("\n").length - regAfter.split("\n").length}`);
console.log("\nsurviving by type:");
for (const [t, list] of Object.entries(KEEP)) console.log(`  ${t.padEnd(11)} ${list.length}`);

writeFileSync(
  join(ROOT, "scripts/redirect-map.json"),
  `${JSON.stringify(REDIRECT, null, 1)}\n`,
);
console.log("\nredirect map written to scripts/redirect-map.json");
