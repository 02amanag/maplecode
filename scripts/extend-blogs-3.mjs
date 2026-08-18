/**
 * Four batch-3 posts landed under the 900-word floor. One more real section each.
 *
 *   node scripts/extend-blogs-3.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const path = (slug) => join(ROOT, "src/content/blog", `${slug}.json`);

function extend(slug, beforeHeading, addition) {
  const post = JSON.parse(readFileSync(path(slug), "utf8"));
  const marker = `<h2>${beforeHeading}</h2>`;
  if (!post.bodyHtml.includes(marker)) throw new Error(`${slug}: marker missing`);
  post.bodyHtml = post.bodyHtml.replace(marker, `${addition.trim()}\n${marker}`);
  const words = (post.bodyHtml.replace(/<[^>]*>/g, " ").match(/[A-Za-z0-9'-]+/g) ?? []).length;
  post.readingTime = Math.max(1, Math.round(words / 220));
  writeFileSync(path(slug), `${JSON.stringify(post)}\n`);
  console.log(`  ${slug} — ${words} words${words < 900 ? "  ** STILL UNDER **" : ""}`);
}

extend(
  "ai-in-banking",
  "A reasonable sequence",
  `
<h2>Vendor models bring the same obligations</h2>
<p>Buying a model rather than building one does not transfer the regulatory responsibility. If a third-party fraud engine or decisioning service influences outcomes for your customers, it falls inside your model risk framework, and you are the party the regulator asks.</p>
<p>That creates a due diligence requirement most procurement processes are not built for. You need to understand what the model was trained on, how it was validated, what its known limitations are, and how you would detect degradation — and vendors are frequently reluctant to disclose enough to answer those questions properly.</p>
<p>Two contractual provisions are worth insisting on: the right to audit model performance on your own population, and notification before material model changes. A vendor updating their model silently is a change to a control in your environment that you did not approve.</p>
<h2>Data quality limits what is achievable</h2>
<p>Banking data is rarely as clean as a modelling plan assumes. Customer records are duplicated across systems acquired at different times. Transaction descriptions are inconsistent free text. Historical labels reflect the decisions of previous processes, which means a model trained on them learns to reproduce those decisions rather than to improve on them.</p>
<p>That last point deserves attention in credit especially. If historical approvals were biased, a model trained to predict them will inherit the bias and appear accurate, because it is faithfully reproducing what happened. Accuracy against historical outcomes is not the same as correctness, and separating the two requires deliberate work rather than a better algorithm.</p>
`,
);

extend(
  "ai-api-integration-for-digital-transformation",
  "Where to draw the boundary",
  `
<h2>Logging is harder than it looks</h2>
<p>Debugging model-driven features requires seeing the exact input and output, which means logging prompts and completions. Those frequently contain whatever the user typed, which frequently contains personal data.</p>
<p>The tension is real: you need the data to diagnose problems, and retaining it creates an obligation. The workable position is short retention for full payloads with restricted access, longer retention for metadata — token counts, latency, model version, error codes — which answers most operational questions without holding content.</p>
<p>Worth checking what your provider retains as well. Several offer a zero-retention mode for enterprise plans, and whether you are on it is a question your privacy assessment will ask.</p>
<h2>Model versions change under you</h2>
<p>Providers update models, sometimes behind the same identifier. A prompt tuned against one version can behave differently after an update, and the failure is quiet — output that is still fluent and no longer does what you needed.</p>
<p>Pin to specific versions where the provider allows it, and treat a version change as a code change: run your evaluation set, review the diff in behaviour, then adopt. Teams that use floating identifiers discover changes through user reports, which is a slow and expensive detector.</p>
`,
);

extend(
  "streamline-software-delivery-with-devops-automation-tools",
  "Where to start",
  `
<h2>Rollback has to be rehearsed</h2>
<p>Most teams have a rollback plan and few have tested it. The plan assumes reverting the deployment restores the previous state, which holds until a database migration is involved — at which point rolling back code against a migrated schema fails in ways nobody has practised.</p>
<p>The discipline that makes rollback real is expand-and-contract migrations: add the new column, deploy code that writes both, backfill, deploy code that reads the new one, and only then remove the old. Each step is independently reversible. It is more steps than a single migration and it is the difference between a rollback that works and one that turns an incident into an outage.</p>
<p>Rehearsing it in a non-production environment, on a schedule, is what turns the plan from a document into a capability.</p>
<h2>Pipeline security is frequently the weakest link</h2>
<p>Build pipelines hold credentials to production and often run code from pull requests. That combination is attractive to an attacker and is regularly under-protected relative to what it can reach.</p>
<p>The controls worth having: pipelines from forked pull requests run without access to secrets, deployment credentials are short-lived and scoped rather than long-lived tokens, and the pipeline definition itself is reviewed like application code. A repository where anyone can modify the workflow file is one where anyone can exfiltrate the deployment credentials.</p>
`,
);

extend(
  "the-future-of-it-outsourcing",
  "The structural question",
  `
<h2>Fixed price rewards the wrong behaviour on unclear work</h2>
<p>Fixed-price contracting is attractive because it moves risk to the supplier, and it does that by giving the supplier a financial interest in doing less. On genuinely specified work that is fine. On work where requirements will move, it makes every clarification a commercial negotiation.</p>
<p>The observable symptom is a relationship where both sides spend more time on scope than on the product. Neither party is acting badly; the structure is producing it.</p>
<p>Where cost certainty is genuinely required on unclear work, a paid discovery phase ending in a real estimate — with no obligation to continue with the same supplier — gets you a number that means something. A fixed price quoted before anyone has read the code is either padded or optimistic, and you will find out which.</p>
<h2>Knowledge concentration is the risk to watch</h2>
<p>The failure that hurts most is not a bad deliverable. It is discovering, two years in, that only the supplier understands a system central to your business.</p>
<p>It happens gradually and without anyone deciding it. Documentation is written for the supplier's team rather than yours. Decisions are recorded in their project tools. Your engineers stop reviewing because the supplier is faster on their own. Each step is locally reasonable and the accumulation is a dependency you did not choose.</p>
<p>The countermeasures are simple and need enforcing from the start: work in your repositories, decisions recorded in your repository, your engineers on the reviews even when it is slower. If any of those is dropped for efficiency, the efficiency is being borrowed against a future cost.</p>
`,
);

console.log("batch 3 extensions applied");
