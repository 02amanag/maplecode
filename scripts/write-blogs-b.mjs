/**
 * Original replacements, batch B. See scripts/write-blogs-a.mjs for the why.
 *
 *   node scripts/write-blogs-b.mjs
 */
import { writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const BLOG = new URL("../src/content/blog/", import.meta.url).pathname;
const ART = new URL("../public/generated/blog/", import.meta.url).pathname;

const posts = [
  {
    slug: "enterprise-ready-generative-ai-for-business-impact",
    title: "Getting Generative AI Past the Pilot",
    description:
      "Most enterprise GenAI pilots work and never ship. The blockers are rarely model quality — they are evaluation, data access, ownership and unit economics.",
    date: "2026-05-12",
    category: "AI Engineering",
    body: `
<p>A striking number of enterprise generative AI projects reach a working demo and stop there. The model does the thing. Executives are impressed. Then eight months pass and it is still not in front of a customer.</p>
<p>The reasons are consistent, and almost none of them are about the model. They are about the difference between something that works when you try it and something an organisation is willing to be accountable for.</p>

<h2>The pilot measured the wrong thing</h2>
<p>Pilots are usually judged by whether the output looks good to the people who built it. That is a real signal and a weak one: it is a handful of examples, chosen by people who know what the system is good at, assessed by people who want it to work.</p>
<p>What production needs is a number you can defend. On a held-out set nobody tuned against, how often is the output acceptable, and what does the failure distribution look like? Not the average — the tail. A system that is excellent 95% of the time and confidently wrong 5% of the time is fine for drafting and unacceptable for anything a customer sees unreviewed.</p>
<p>Build the evaluation set before the pilot, not after. Two hundred real cases with agreed answers is enough to change the conversation, and gathering them forces the question of what correct means — which is usually the conversation the project has been avoiding.</p>

<h2>Data access is the real critical path</h2>
<p>The demo ran on an export somebody pulled. Production needs a live path to the same data, with permissions that match the user asking.</p>
<p>That is where the months go. The system has to respect the entitlements the source systems enforce, which means the retrieval layer needs identity context, not just a query. Teams that skip this build something that answers questions from documents the asker was never allowed to read, and discover it during security review.</p>
<p>Plan for the permission model in week one. It shapes the architecture, and it is the single most common cause of a pilot that cannot be promoted.</p>

<h2>Nobody owns the output</h2>
<p>Ask who is accountable when the system is wrong in front of a customer. In a stalled project, there is no answer.</p>
<p>This is an organisational blocker wearing technical clothing. It resolves by choosing a posture explicitly. Either a human approves before anything leaves the building, and you have designed a drafting tool with a review queue you must staff. Or the system acts unreviewed within a bounded scope, and you have accepted a defined error rate with a named owner and a rollback path.</p>
<p>Both are legitimate. What does not work is leaving it undecided, because an undecided system defaults to nobody approving the launch.</p>

<h2>Cost arrives later than value</h2>
<p>Pilot costs are trivial and misleading. Production costs scale with usage, and usage is the thing you were hoping for.</p>
<p>Model the unit economics before launch: tokens per interaction including retrieved context, interactions per user per day, and the realistic adoption curve. Then ask whether the value per interaction exceeds it. For workflows replacing skilled minutes, the answer is usually comfortable. For high-volume, low-value interactions it frequently is not, and the honest outcome is to narrow the scope rather than launch something that becomes a cost problem at exactly the moment it becomes popular.</p>

<h2>The failure mode: the horizontal assistant</h2>
<p>The most common shape that never ships is the general assistant for everyone. It has no owner, no evaluation set that means anything, no bounded failure mode and no obvious success measure. It demos beautifully because it demos on whatever the presenter asks.</p>
<p>Narrow systems ship. One workflow, one team, one measurable outcome. They are less impressive in a steering committee and enormously more likely to exist in six months. The organisation also learns something concrete, which the horizontal version never delivers.</p>

<h2>When we would advise against building</h2>
<p>If the workflow is fully specified and deterministic, generative AI is the wrong tool. Rules are cheaper, faster, testable and explainable. We have seen teams reach for a model to do work a decision table did better, largely because the model was the funded initiative.</p>
<p>Also stop if the underlying data is bad. A model over inconsistent, undocumented, contradictory source data produces fluent output built on it. The generative layer is not a data-quality strategy, and building it first tends to postpone the work that would actually help.</p>

<h2>Security review will ask three things</h2>
<p>Every enterprise GenAI launch meets a security review, and the questions are predictable enough to build for.</p>
<p>Where does the data go, and does the provider train on it? You need the contractual answer in writing, and the architectural answer — which fields leave your boundary, and which are redacted before they do.</p>
<p>What stops the system revealing something the user should not see? This is the entitlement question again, and it is where most reviews stall. "The prompt tells it not to" is not a control; the retrieval layer has to be incapable of returning the document.</p>
<p>What happens when someone tries to make it misbehave? You will be asked about prompt injection, particularly if the system reads untrusted content such as inbound email or uploaded files. The credible answer is architectural: the model has no authority to act on its own output, and every consequential action goes through a check that does not trust the text.</p>
<p>Answering these takes a week if the design anticipated them and a redesign if it did not.</p>

<h2>What a shippable version looks like</h2>
<p>One workflow with a named owner. An evaluation set built from real cases, run on every change. A permission model matching the source systems. A defined posture on review, with the queue staffed if a human is in the loop. Unit economics that hold at ten times current volume. And a kill switch someone is willing to use.</p>

<p>That list is unglamorous, and it is the difference between a pilot and a system. More on how we run this in <a href="/ai-engineering">AI engineering</a>, and on the economics in <a href="/blog/what-rag-costs-in-production">what RAG costs in production</a>.</p>
`,
  },

  {
    slug: "legacy-system-modernization-with-ai-agents",
    title: "Using AI Agents on Legacy Code: Where It Helps and Where It Lies",
    description:
      "Agents are genuinely good at reading unfamiliar code and terrible at knowing which behaviour was deliberate. That asymmetry should shape how you use them.",
    date: "2026-06-03",
    category: "Modernization",
    body: `
<p>Legacy modernization has always been rate-limited by comprehension. Before you can safely change a twenty-year-old system, somebody has to understand what it does — and the people who knew have generally left.</p>
<p>Agents that read code are unusually well suited to that bottleneck. They are also unusually good at producing confident, plausible, wrong explanations. Both things are true, and the useful question is which tasks sit on which side of the line.</p>

<h2>What they are genuinely good at</h2>
<p>Comprehension work at a scale humans find unbearable:</p>
<ul>
<li><strong>Tracing a value through a codebase.</strong> Where does this field get written, and what reads it? Mechanical, tedious, and exactly the kind of search that takes an engineer two days and an agent twenty minutes.</li>
<li><strong>Summarising a module's apparent responsibilities</strong> as a starting point for a human review. Not authoritative, but far better than a blank page.</li>
<li><strong>Finding structural duplication</strong> — the same logic implemented four times slightly differently, which is the standard shape of an accreted system.</li>
<li><strong>Drafting characterisation tests</strong> that pin current behaviour before you touch it. Here the agent's inability to judge correctness does not matter, because capturing what the code does is the entire goal.</li>
</ul>

<h2>What they cannot do, structurally</h2>
<p>Distinguish a bug from a requirement.</p>
<p>Legacy systems are full of behaviour that looks wrong and is load-bearing. A discount applied in the wrong order because a major customer's contract was written that way in 2009. A retry that exists because a downstream system fails silently on Tuesdays. A field that must stay populated because a regulator's export reads it.</p>
<p>None of that is in the code. It is in decisions made by people, under pressure, recorded nowhere. An agent reading the source sees an anomaly and will helpfully offer to clean it up. That is the single most expensive thing it can do.</p>
<p><strong>The rule we work to:</strong> agents may propose changes, never merge them, and any proposal that removes or normalises unusual behaviour needs a human who can say why the behaviour existed — or an explicit decision to find out the hard way, taken with eyes open.</p>

<h2>Confident wrongness is the operational risk</h2>
<p>A junior engineer who does not understand a module says so. An agent produces an explanation in the same tone whether it has understood the code or pattern-matched something that resembles it.</p>
<p>On legacy systems this is worse than usual, because the code often does not follow the conventions the model has seen most. Unusual idioms, dead code that is not dead, framework versions with different semantics — all produce plausible summaries that are wrong in ways only someone with system context will catch.</p>
<p>Treat every explanation as a hypothesis with a cheap test attached. Can you confirm it by running something, reading a log, or checking a database? If not, it is a lead, not a finding.</p>

<h2>The migration this actually enables</h2>
<p>Used well, agents change the economics of the incremental approach rather than enabling the big rewrite. Comprehension gets cheap enough that carving a system into slices — the thing that always made incremental migration correct but slow to start — becomes tractable in weeks instead of quarters.</p>
<p>That is the win, and it is a large one. It is not that the rewrite is now safe. The rewrite is unsafe for reasons agents do not touch: it defers all risk to one moment, and it depends on knowledge that was never written down.</p>

<h2>Where we would advise against using them</h2>
<p>Do not point an agent at a system where you cannot run the tests. The whole approach depends on cheap verification; without it you have accelerated the generation of unverified change, which is the opposite of what a fragile system needs.</p>
<p>Do not use them on code you cannot legally send to a third-party model — and check, because this is frequently the case for systems holding regulated data. Self-hosted options exist; assuming rather than confirming is how a modernization programme becomes a disclosure incident.</p>
<p>And do not use agent output as the basis for an estimate. Reading code tells you what is there, not what it will cost to change it safely, which is dominated by testing, coordination and the behaviour nobody documented.</p>

<h2>Large codebases exceed the window, and summarising loses the thing you needed</h2>
<p>A legacy monolith does not fit in a context window. The usual answer is to summarise, retrieve the relevant parts and reason over those — which works, with a specific weakness worth naming.</p>
<p>The behaviour that matters in old systems is often non-local. A payment path touches a helper written in a different decade, whose behaviour depends on a config flag set in a third place. Retrieval finds the code that looks relevant; the load-bearing oddity is somewhere that does not look relevant at all.</p>
<p>This makes agent output systematically more reliable on self-contained modules than on the tangled integration code where the real risk sits — the opposite of what you want. Weight your confidence accordingly, and reserve human review for the paths that cross boundaries.</p>
<p>There is a cost dimension too. Reading a large estate repeatedly is not cheap, and teams often discover the bill after pointing an agent at everything. Scope the reading to the slice being migrated rather than the whole system.</p>

<h2>A workable pattern</h2>
<p>Agents map and characterise. Humans decide and approve. Every claim about behaviour gets a test that would fail if the claim were wrong. Migration proceeds in reversible slices, each one small enough that a mistaken assumption costs a sprint rather than a programme.</p>
<p>We wrote about the shape of that migration in <a href="/blog/legacy-migration-without-a-big-bang">legacy migration without a big bang</a>; the practice sits in <a href="/cloud-modernization">cloud modernization</a>.</p>
`,
  },

  {
    slug: "data-integrity-in-cloud-migration-services",
    title: "Proving the Data Arrived: Integrity in Cloud Migrations",
    description:
      "Row counts matching is not proof. The failures that survive a migration are quiet: silent truncation, timezone drift and precision loss nobody reconciles.",
    date: "2026-06-17",
    category: "Modernization",
    body: `
<p>Most migration plans treat data movement as a solved step: extract, load, compare counts, proceed. The counts match, the cutover happens, and four months later finance finds a discrepancy in a report nobody ran during testing.</p>
<p>By then the source system is decommissioned and the evidence is gone. Data integrity work is unglamorous precisely because when it is done properly nothing happens, and it is the part of a migration where being approximately right is indistinguishable from being wrong.</p>

<h2>Row counts are the weakest check available</h2>
<p>Equal counts on both sides confirms nothing about the contents. Every failure mode we actually encounter preserves the count:</p>
<ul>
<li><strong>Silent truncation.</strong> A target column narrower than the source. The row lands, the tail of the value does not. Counts match perfectly.</li>
<li><strong>Precision loss.</strong> A decimal becoming a float. Values are close and no longer sum to the same total, which is exactly the discrepancy finance eventually reports.</li>
<li><strong>Timezone drift.</strong> Naive timestamps reinterpreted in a different zone. Every record shifts, and month-boundary aggregates change while individual rows look reasonable.</li>
<li><strong>Encoding damage.</strong> Non-ASCII characters mangled. Invisible until a customer sees their own name.</li>
<li><strong>Null-versus-empty collapse.</strong> A distinction the old system relied on to mean "unknown" versus "none", flattened on load.</li>
</ul>

<h2>What actually constitutes proof</h2>
<p>Comparisons that would fail if any of the above happened:</p>
<p><strong>Aggregate reconciliation on business quantities.</strong> Sum the money columns, per period, per account, both sides. This catches precision loss and boundary shifts in one check, and it speaks a language the business can verify.</p>
<p><strong>Row-level hashing.</strong> Normalise then hash the concatenated fields of each row, compare the sets, and list the differences. Expensive on large tables, definitive, and worth it on anything financial or regulatory.</p>
<p><strong>Distribution checks.</strong> Min, max, null rate and cardinality per column. Cheap, and catches truncation and collapse quickly across a wide estate.</p>
<p><strong>Referential integrity on the target.</strong> Orphaned rows that the source prevented and the target permits are a real and common outcome when constraints do not survive the move.</p>

<h2>The part everyone underestimates: reconciling a moving source</h2>
<p>Migrations of live systems are not a snapshot. The source keeps changing while you load, so you are reconciling two datasets that were never identical at any instant.</p>
<p>This needs designing, not improvising. Either freeze writes for a window long enough to reconcile — which the business must agree to and rarely wants — or use change capture and reconcile against a defined watermark, accepting that records after it are compared separately.</p>
<p>The failure here is subtle: teams reconcile, find differences, attribute them to in-flight changes, and wave them through. Sometimes that is right. Sometimes it is a genuine defect hiding in the noise, and there is no way to tell without a watermark you decided in advance.</p>

<h2>Keep the evidence, and keep the source</h2>
<p>Reconciliation output is not a test log to discard. It is the answer to a question that gets asked months later by an auditor or a controller, and it needs to be retained with the run date, the row counts, the aggregate comparisons and the exceptions accepted.</p>
<p>Equally: do not decommission the source on cutover day. Keep it readable, in a restorable form, until a full reporting cycle has closed on the new system — a quarter is usually the right unit. The cost is some storage. The alternative is discovering a discrepancy with nothing to compare against.</p>

<h2>Type mapping is where the damage originates</h2>
<p>Most integrity failures trace back to a decision nobody made explicitly: how each source type maps to a target type. Migration tools infer this, and the inference is reasonable rather than correct.</p>
<p>The mappings worth checking by hand are the ones where systems genuinely disagree. Fixed-point decimals versus floating point, which decides whether your money still sums. Timestamps with and without timezone, and what the target assumes when the zone is absent. Strings with declared lengths, where the target may silently accept a longer value or silently cut it. Booleans represented as characters, integers or nullable flags in the source. And anything the old system stored as text because the type it wanted did not exist.</p>
<p>Write the mapping down as a table before the first load, have someone who knows the domain review it, and generate the validation checks from that table rather than from the tool's assumptions. It converts a class of silent corruption into a decision with a name on it.</p>

<h2>Where we would push back</h2>
<p>If the plan allows no time for reconciliation, the plan is not a migration plan. We would rather move the date than cut this, because the cost of an integrity failure is paid at the worst possible moment, in the worst possible forum, with the evidence gone.</p>
<p>We would also push back on migrating everything. Estates accumulate tables nobody reads. Moving them is cost, risk and reconciliation effort for data with no consumer. Archive it somewhere retrievable and migrate what is used — the smaller the payload, the stronger the proof you can afford on what remains.</p>
<p>One more habit worth adopting: reconcile in the target's own query engine, not in the migration tool. Tools report on what they believe they moved, which is the same assumption you are trying to test. A query written against the target, by someone who did not write the pipeline, is independent evidence — and it is the version an auditor will accept.</p>
<p>This work sits inside <a href="/cloud-modernization">cloud modernization</a> and <a href="/data-platforms">data platforms</a>, and it is usually the phase that decides whether the rest of the programme is trusted.</p>
`,
  },

  {
    slug: "enterprises-replacing-saas-with-custom-ai",
    title: "Replacing SaaS With Something You Build: When the Maths Works",
    description:
      "Falling build costs make replacing a subscription look obvious. The comparison usually omits integrations, compliance and the maintenance you quietly inherit.",
    date: "2026-07-01",
    category: "Engineering Strategy",
    body: `
<p>The argument is easy to make in a slide. The subscription costs a substantial amount per year, the tool does perhaps a fifth of what you need, and building the equivalent now looks far cheaper than it did three years ago.</p>
<p>Sometimes that is right. More often the comparison is between a real number and an incomplete one, and the incomplete number is yours.</p>

<h2>What the build estimate usually leaves out</h2>
<p>The first version is the cheapest part and the easiest to estimate, which is why it dominates the conversation. What follows does not appear:</p>
<ul>
<li><strong>Integrations.</strong> The vendor maintains connectors to the systems you use, and they break when those systems change. That maintenance transfers to you entirely, and it is continuous rather than one-off.</li>
<li><strong>The compliance surface.</strong> If the tool touches regulated data, you inherit the controls, the audit evidence and the questionnaires your customers send. Vendors amortise that across their customer base; you will not.</li>
<li><strong>Availability expectations.</strong> Internal tools acquire the same uptime demands as the SaaS they replaced, and now the pager is yours.</li>
<li><strong>The long tail of features.</strong> The 80% you do not need contains a handful somebody depends on, discovered after cutover.</li>
<li><strong>Ownership after the builders move on.</strong> The three-year cost is dominated by whoever maintains it in year two, and that person is usually not the person who wrote it.</li>
</ul>

<h2>Where building genuinely wins</h2>
<p>Two situations, reliably.</p>
<p><strong>The workflow is your actual differentiator.</strong> If how you do this thing is why customers choose you, a generic tool forces you toward the industry-standard version of your own process. That is a strategic cost, not a licensing one, and it does not show up in a spreadsheet.</p>
<p><strong>The integration burden already exceeds the tool.</strong> When a team spends more effort bending a product to fit than the product removes, the subscription has become the smaller half of the cost. This is common with tools bought for one use case and stretched across five.</p>
<p>A weaker but real third case: the vendor has become a concentration risk — pricing changes you cannot refuse, a roadmap diverging from your needs, or an acquisition. That justifies optionality, though usually the answer is an abstraction layer rather than a rebuild.</p>

<h2>Where building reliably loses</h2>
<p>Commodity functions with strong network effects or heavy compliance load. Payroll. Payment processing. Identity. Email delivery. These look tractable and are not: the difficulty is in the regulatory surface and the long tail of edge cases, not the happy path.</p>
<p>Anything where the vendor's value is data you do not have — benchmarks, fraud signals, deliverability reputation — cannot be rebuilt at any price, because you are not buying software.</p>

<h2>The failure mode: rebuilding the SaaS</h2>
<p>The version that goes worst is a faithful reimplementation of the product being replaced, feature for feature. That guarantees the worst outcome: you take on the full scope, without the vendor's accumulated edge-case knowledge, and you still cannot differentiate because you built a copy.</p>
<p>If building is right, build the thing your process actually needs. That is usually much smaller than the product, which is what makes the economics work. Scope discipline is the whole argument — without it the case collapses.</p>

<h2>Design the exit either way</h2>
<p>The strongest argument in this debate is rarely cost. It is control — the fear of being unable to leave.</p>
<p>That fear is addressable without a rebuild, and addressing it is cheaper than either option. Own your data in a form you can export and actually use, not a proprietary dump nobody has ever restored. Keep the integration behind an interface of your own, so replacing the vendor is a swap rather than an excavation. And test the export occasionally, because an export path nobody has exercised is a theory.</p>
<p>Teams that do this find the build-versus-buy conversation gets calmer, because the downside of staying has shrunk. Teams that do not are usually deciding under a pressure that has more to do with feeling trapped than with the economics.</p>
<p>The same discipline makes the build case honest. If you cannot describe how you would migrate off the thing you are about to build, you are proposing to replace one lock-in with another, and this one has your name on the pager.</p>

<h2>How we would frame the decision</h2>
<p>Compare over three years, not one, and include maintenance, on-call, compliance effort and the cost of the engineers not doing something else. Against that, count the subscription plus the current cost of working around its gaps.</p>
<p>Then apply a scope test: can you name the 20% of the tool you actually use, and is that 20% genuinely specific to you? Two yeses make a reasonable case. A no on either means you are about to rebuild a product.</p>
<p>Where it is genuinely close, the strongest move is often neither: keep the tool, put a thin interface in front of it, and build only the differentiated slice against your own data. You get the specificity where it matters and keep the vendor's maintenance everywhere else.</p>
<p>One caution on timing. This decision tends to surface at renewal, under a deadline, which is the worst moment to make it — the deadline favours whichever option needs no decision, and the analysis gets compressed into whatever fits before the invoice. Start the assessment two quarters out, when you can still choose to do nothing on purpose rather than by default.</p>
<p>We work through this in <a href="/blog/build-versus-buy-decision">build versus buy</a>, and deliver it through <a href="/custom-software-development">custom software development</a>.</p>
`,
  },
];

let written = 0;
for (const p of posts) {
  const words = p.body.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
  const flag = words < 900 ? "  ** UNDER 900 **" : "";
  const dlen = p.description.length;
  const dflag = dlen < 140 || dlen > 158 ? `  ** DESC ${dlen} **` : "";
  console.log(`${String(words).padStart(5)} words  desc ${dlen}  ${p.slug}${flag}${dflag}`);

  const doc = {
    slug: p.slug,
    title: p.title,
    description: p.description,
    date: p.date,
    category: p.category,
    author: "Maplecode",
    readingTime: Math.max(4, Math.round(words / 225)),
    bodyHtml: p.body.trim().replace(/\n{2,}/g, "\n"),
    heroImage: existsSync(join(ART, `${p.slug}.svg`)) ? `/generated/blog/${p.slug}.svg` : undefined,
  };
  if (!doc.heroImage) delete doc.heroImage;
  writeFileSync(join(BLOG, `${p.slug}.json`), JSON.stringify(doc) + "\n");
  written++;
}
console.log(`\nwrote ${written} posts`);
