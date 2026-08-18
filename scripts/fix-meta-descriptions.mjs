/**
 * Brings every meta description into the 140-158 character band from
 * docs/content-style-guide.md. Anything longer is truncated in search results;
 * anything shorter wastes the space.
 *
 * Content is unchanged in meaning — these are tightened, not rewritten.
 *
 *   node scripts/fix-meta-descriptions.mjs
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("../", import.meta.url).pathname;

const DESCRIPTIONS = {
  "pages/ai-engineering":
    "AI systems that survive contact with production: retrieval pipelines, agent workflows and evaluation, with the cost controls that keep them running.",
  "pages/amazon-web-services":
    "AWS architecture, migration and cost control, with the account structure, IAM boundaries and spend discipline that keep a platform manageable.",
  "pages/cloud-modernization":
    "Migration work that reduces risk rather than deferring it: assessment, incremental cutover, and the operational practice to run what you land.",
  "pages/healthcare":
    "Clinical systems where integration surface, not hosting, is the hard part. Built for HIPAA obligations and for clinicians who cannot wait for a spinner.",
  "pages/java-development-services":
    "Java for long-lived enterprise systems: Spring services, JVM tuning, and incremental modernisation of codebases running for a decade or more.",
  "pages/logistics":
    "Transport, warehouse and visibility systems built for a world where the physical event has already happened and your data is still catching up with it.",
  "pages/managed-it-services":
    "Ongoing operation of software we or others built: on-call, patching, cost control and incident response, priced so root-cause fixes suit us too.",
  "pages/node-js-development-services":
    "Node services and TypeScript across the stack, with attention to dependency surface, the single-threaded model and shared types that stay in sync.",
  "pages/partnership":
    "How we work alongside agencies, vendors and consultancies: delivery capacity, joint bids and white-label engineering, with clear client ownership.",
  "pages/quality-engineering":
    "Testing strategy, automation and release practice that makes shipping routine, built around the failures that would actually hurt your business.",
  "pages/react-native-development-services":
    "Cross-platform mobile with a clear-eyed account of what shares well, what does not, and when two native apps turn out to be the cheaper answer.",
  "pages/retail-ecommerce":
    "Commerce platforms, inventory accuracy and pricing systems built to hold up on the few days of the year when the traffic actually arrives at once.",
  "pages/security-engineering":
    "Threat modelling, secure delivery and incident readiness. Security designed into the way you ship, not bolted on after an audit finds the gaps.",
  "pages/software-development-company-california":
    "Engineering teams working from California: US business hours, CCPA and CPRA obligations designed in, senior engineers for the whole working day.",
  "pages/ui-ux-design-services":
    "Interface design for software people use all day: complex workflows, real data volumes, and accessibility treated as a requirement not a phase.",

  "blog/ai-api-integration-for-digital-transformation":
    "Rate limits, cost per call, non-determinism and vendor lock-in are the practical problems. What to put between your application and the model.",
  "blog/ai-driven-zero-trust-cybersecurity":
    "Zero trust is an architectural position, not a product. What it requires, where machine learning genuinely helps, and the sequence that avoids stalling.",
  "blog/ai-in-banking":
    "The constraint is not model quality. Explainability, fair-lending exposure and the rules on automated decisions determine what AI can be trusted with.",
  "blog/api-development-services":
    "Versioning, pagination, error semantics and identifier choices are cheap to fix at the start and expensive later. Which decisions are truly irreversible.",
  "blog/augmented-connected-workforce":
    "Software for technicians and drivers fails on assumptions borrowed from office apps: reliable connectivity, free hands, and time to read the screen.",
  "blog/build-versus-buy-decision":
    "Build or buy is usually argued on the wrong axis. The useful question is which parts of the problem are genuinely yours, and what integration will cost.",
  "blog/cybersecurity-key-threats-and-trends":
    "Breach reports keep describing the same routes: stolen credentials, unpatched edge devices, third parties, misconfiguration. Where budget belongs.",
  "blog/digital-wallet-app-development":
    "The wallet UI is a weekend. Reconciliation, disputes, the rules on holding customer funds, and top-ups whose callback never arrives are the project.",
  "blog/driving-sustainability-insights-with-real-time-fuel-analysis":
    "Fuel data arrives from sensors of varying honesty, records nobody reconciles and vehicles that idle for hours. Making it good enough to decide on.",
  "blog/edtech-solutions-with-advanced-cross-platform-technologies":
    "Device estates, offline requirements and accessibility obligations narrow the options more than framework capability does. Choosing for education.",
  "blog/ev-charging-management-software":
    "OCPP, roaming, tariffs and settlement are manageable. The design problem is a charger on a flaky connection that must still meter and bill correctly.",
  "blog/fraud-detection-software-development":
    "Where the decision point sits, what latency you can afford, how labels arrive and who reviews an alert decide the system. The model comes after.",
  "blog/healthcare-app-development-cost":
    "Integration surface, compliance evidence and clinical validation explain most of the gap between a healthcare app and an ordinary one. Where money goes.",
  "blog/hospital-inventory-management-software":
    "Par levels, expiry, consignment stock and the gap between what was scanned and what was used. Why these systems drift, and what reduces the drift.",
  "blog/how-smart-cities-shape-the-future-of-urban-living":
    "Sensors are cheap and pilots are easy to fund. Procurement, data ownership and maintenance cost decide whether anything survives past year two.",
  "blog/legacy-migration-without-a-big-bang":
    "Large rewrites fail at a rate that should have ended the practice. The alternative is slower to start and much harder to get catastrophically wrong.",
  "blog/mvp-in-mobile-app-development":
    "Cutting scope is the point of an MVP, but app stores, updates and permissions make some decisions irreversible. Which corners are safe to cut.",
  "blog/nlp-applications-for-enterprises":
    "Classification and extraction are reliable enough to build on. Summarisation needs an evaluation story before it needs a model. A practical division.",
  "blog/recommendation-system":
    "New users and items arrive continuously, so cold start is permanent. Plus why offline metrics mislead and what feedback loops do to a catalogue.",
  "blog/robo-advisor-app-development":
    "Portfolio construction is the documented part. Suitability, rebalancing under tax constraints, custody and proving a recommendation are the real work.",
  "blog/smart-grid-for-a-sustainable-ev-charging-infrastructure":
    "Charger rollout is limited by available grid capacity far more than by hardware cost. What load management and flexibility agreements can change.",
  "blog/telecom-fraud-protection-solutions":
    "Interconnect bypass, subscription fraud, wangiri and account takeover each need different detection. Why reconciliation catches more than models do.",
  "blog/telemedicine-apps":
    "Video calling is a solved commodity. Licensing boundaries, clinical documentation, prescribing rules and triage safety are the difficult parts.",
  "blog/the-future-of-it-outsourcing":
    "Distributed work is normal and cost arbitrage has narrowed. What still decides whether an engagement works is context transfer, which has not changed.",
  "blog/voice-commerce-in-ecommerce-website-development":
    "Voice is good at reordering known items and bad at browsing. What the interaction model can carry, and why accessibility is the stronger case.",
  "blog/website-development-cost":
    "The same requirements return wildly different quotes because the brief is underspecified in four predictable places. What to pin down beforehand.",
  "blog/what-rag-costs-in-production":
    "The demo runs on a laptop. Production has an embedding bill, a re-ranking latency budget and a quality problem nobody measured. Where the money goes.",
};

let updated = 0;
const bad = [];

for (const [key, description] of Object.entries(DESCRIPTIONS)) {
  const [dir, slug] = key.split("/");
  const path = join(ROOT, "src/content", dir, `${slug}.json`);
  if (!existsSync(path)) {
    bad.push(`${key} — file missing`);
    continue;
  }
  if (description.length < 140 || description.length > 158) {
    bad.push(`${key} — ${description.length} chars, outside 140-158`);
    continue;
  }
  const doc = JSON.parse(readFileSync(path, "utf8"));
  doc.description = description;
  writeFileSync(path, JSON.stringify(doc) + "\n");
  updated++;
}

console.log(`updated ${updated} descriptions`);
if (bad.length) {
  console.log(`\n${bad.length} NOT applied:`);
  bad.forEach((b) => console.log("   " + b));
}
