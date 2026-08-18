/**
 * Three posts from batch 1 landed under the 900-word floor in
 * docs/content-style-guide.md. Each gains one substantive section rather than padding.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = "/home/fiftyfive/Documents/seasia-site/maplecode";
const path = (slug) => join(ROOT, "src/content/blog", `${slug}.json`);

/** Insert new sections before the final paragraph-block heading given. */
function extend(slug, beforeHeading, addition) {
  const post = JSON.parse(readFileSync(path(slug), "utf8"));
  const marker = `<h2>${beforeHeading}</h2>`;
  if (!post.bodyHtml.includes(marker)) {
    throw new Error(`${slug}: marker not found — ${beforeHeading}`);
  }
  post.bodyHtml = post.bodyHtml.replace(marker, `${addition.trim()}\n${marker}`);
  const words = (post.bodyHtml.replace(/<[^>]*>/g, " ").match(/[A-Za-z0-9'-]+/g) ?? []).length;
  post.readingTime = Math.max(1, Math.round(words / 220));
  writeFileSync(path(slug), `${JSON.stringify(post)}\n`);
  console.log(`  ${slug} — now ${words} words, ${post.readingTime} min`);
}

extend(
  "robo-advisor-app-development",
  "Sequencing that works",
  `
<h2>Onboarding is where the funnel actually breaks</h2>
<p>The drop-off in robo-advisor onboarding is rarely the risk questionnaire, which is what teams instinctively try to shorten. It is identity verification and funding — the two steps where an external system says no and the customer has no idea why.</p>
<p>Identity checks fail for mundane reasons: a name that does not match the document, an address changed last month, a document photographed in poor light. A generic failure message loses the customer permanently. What retains them is a specific, actionable message and a manual review path, which means your onboarding needs an operational queue and someone watching it, not just an API integration.</p>
<p>Funding fails differently. Bank transfers take days and arrive without reliable reference data, so matching an incoming payment to an account is a real matching problem rather than a lookup. Open banking or instant payment rails reduce this considerably where available, and the difference in completion rates usually justifies the integration cost on its own.</p>
<h2>Fee calculation is easy to get subtly wrong</h2>
<p>Management fees are typically quoted annually and charged monthly or quarterly on average balance, which sounds simple until you handle a mid-period deposit, a partial withdrawal, or an account opened on the eleventh of the month. Each requires a defined pro-rating rule, and clients notice when the rule is inconsistent.</p>
<p>Charge fees through the same ledger as everything else, as explicit entries with the calculation inputs recorded alongside. A fee stored only as a total is one you cannot explain when a client asks, and "our system calculated it" is not an answer that survives a complaint.</p>
`,
);

extend(
  "ev-charging-management-software",
  "What to get right early",
  `
<h2>Payment sits awkwardly between two models</h2>
<p>Charging bills for an amount that is unknown when the session starts, which does not fit how card payments prefer to work. The usual approach is a pre-authorisation for an estimated maximum, then a capture for the actual amount when the session ends.</p>
<p>Two consequences follow. The pre-authorisation holds funds the driver cannot use, and if you estimate high to be safe, you are holding a meaningful amount of someone's money for a session that cost a fraction of it. Estimate low and you risk a capture exceeding the authorisation, which can fail outright.</p>
<p>The awkward case is a session that ends when the backend is unreachable. You have delivered energy and cannot yet capture payment. That needs a queue of pending captures with retry, an expiry policy for authorisations that aged out, and an accepted write-off rate — because some of them will not be recoverable, and pretending otherwise means your revenue reporting is wrong.</p>
<h2>Support needs to see what the driver saw</h2>
<p>Most charging complaints are one of three things: it did not start, it charged slower than expected, or the bill looks wrong. All three are answerable from data, and none are answerable from a status dashboard showing current state.</p>
<p>What support needs is the session timeline — every message from the charger, the meter readings, the authorisation result, the power delivered over time, and the tariff applied. Slower than expected is very often the vehicle tapering as its battery filled, which is normal behaviour and completely convincing once you can show the curve. Without that, it is an argument.</p>
`,
);

extend(
  "smart-grid-for-a-sustainable-ev-charging-infrastructure",
  "Where to start",
  `
<h2>Metering and submetering decide what you can bill</h2>
<p>Sharing a site connection between charging and everything else raises a billing question that catches operators out: which meter is authoritative, and is it one a regulator accepts for billing a third party?</p>
<p>In many jurisdictions charging a driver for energy requires a meter meeting a legal metrology standard. A charger's internal meter may or may not qualify, and a submeter installed for load management purposes is often not a billing-grade instrument. Discovering this after installing a hundred units is expensive.</p>
<p>The same distinction matters for reconciliation. Your site's utility bill measures the connection; your chargers measure what they delivered. The two will never match exactly — losses, auxiliary loads and measurement tolerance all contribute — and understanding the expected gap is how you notice when a charger is genuinely misreporting.</p>
<h2>Solar and storage change the optimisation, not the constraint</h2>
<p>On-site generation is frequently proposed as the answer to a capacity limit, and it helps with cost more than it helps with capacity. Solar output is highest at midday and absent when a workplace car park fills in the evening; the site's peak constraint may sit at a time generation contributes nothing.</p>
<p>Battery storage does address capacity, by charging slowly within the existing limit and discharging quickly to support a demand spike. It genuinely allows more charging behind a fixed connection. The economics depend on the price differential you are arbitraging and the cycle life you are consuming, and it is worth modelling with your actual load profile rather than a generic one — the answer varies enormously by site.</p>
`,
);

console.log("extensions applied");
