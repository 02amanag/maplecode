/**
 * Phase 3c, batch 3 — six more inherited posts, worst filler density first.
 *
 * Drafted with six or seven sections up front: batches 1 and 2 both landed under the
 * 900-word floor and needed an extension pass afterwards.
 *
 *   node scripts/rewrite-blogs-3.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const path = (slug) => join(ROOT, "src/content/blog", `${slug}.json`);

function rewrite({ slug, title, description, category, body }) {
  const existing = JSON.parse(readFileSync(path(slug), "utf8"));
  const bodyHtml = body.trim().replace(/\n{2,}/g, "\n");
  const words = (bodyHtml.replace(/<[^>]*>/g, " ").match(/[A-Za-z0-9'-]+/g) ?? []).length;
  writeFileSync(
    path(slug),
    `${JSON.stringify({
      slug,
      title,
      description,
      date: existing.date,
      category,
      author: "Maplecode",
      ...(existing.heroImage ? { heroImage: existing.heroImage } : {}),
      readingTime: Math.max(1, Math.round(words / 220)),
      bodyHtml,
    })}\n`,
  );
  const flag = words < 900 ? "  ** UNDER 900 **" : "";
  console.log(`  ${slug} — ${words} words${flag}`);
}

/* ------------------------------------------------------------------ */

rewrite({
  slug: "cybersecurity-key-threats-and-trends",
  title: "The Attacks That Actually Get In",
  description:
    "Breach reports keep describing the same few routes: stolen credentials, unpatched edge devices, third parties and misconfiguration. What that means for where defensive budget belongs.",
  category: "Security",
  body: `
<p>Security marketing is organised around novelty, because novelty is what gets attention. Actual incidents are organised around repetition. The same handful of routes account for most breaches year after year, and none of them are sophisticated.</p>
<p>That gap matters because budget follows attention. Teams buy detection for exotic techniques while the intrusion that reaches them arrives through a valid login on an account with no second factor.</p>
<h2>Credentials, not exploits</h2>
<p>The most common way into an organisation is a legitimate credential used by someone who should not have it — phished, reused from an unrelated breach, or found in a repository where it should never have been committed. No vulnerability is involved, which is why vulnerability-focused programmes miss it entirely.</p>
<p>Phishing-resistant multi-factor authentication is the single control with the best return here, and the distinction matters: SMS codes and push approvals are both bypassable, one through SIM swap and the other through fatigue prompting. Hardware keys and passkeys resist both because the credential is bound to the site's origin.</p>
<p>Complete coverage is what makes it work. An organisation with strong authentication on its main identity provider and a legacy application that still accepts a password is an organisation with a password problem, because attackers will find the legacy application. The gaps are usually service accounts, contractor access and one system nobody owns.</p>
<h2>Edge devices are now a primary route</h2>
<p>VPN concentrators, firewalls, file transfer appliances and remote access gateways have become a favoured target, for reasons that make sense from the attacker's side. They are internet-facing by design, they are often not covered by endpoint monitoring, they run vendor firmware that is difficult to inspect, and patching them requires a maintenance window that gets deferred.</p>
<p>The pattern is well established: a vulnerability is disclosed, exploitation begins within days, and organisations that patch in their normal monthly cycle are exposed for weeks. For this class of device, the normal cycle is not adequate — they need an out-of-band process with the authority to take a scheduled outage at short notice.</p>
<p>Worth knowing which of these you have before you need the list. Many organisations discover an unmanaged appliance during an incident rather than during an inventory.</p>
<h2>The third party is inside your perimeter</h2>
<p>Supply chain compromise covers several different things that get conflated. A malicious package in your build. A compromised software vendor pushing a backdoored update. A service provider with access to your systems being breached and that access being used.</p>
<p>The third is the most common and the least discussed. Managed service providers, support vendors and integration partners frequently hold standing privileged access, often through accounts that are shared, rarely rotated and outside your normal joiner-mover-leaver process.</p>
<p>The controls are unexciting. Time-bound rather than standing access. Separate accounts per vendor with per-account logging. An inventory of who holds what, reviewed on a schedule. Most organisations cannot currently answer the question of which external parties can reach production, which is itself the finding.</p>
<h2>Misconfiguration outperforms exploitation</h2>
<p>Cloud misconfiguration reliably exposes more data than software vulnerabilities do. A storage bucket set to public, a database with a permissive network rule, an over-broad role attached to a service — none of these require an attacker to do anything clever beyond looking.</p>
<p>This is a good problem to have, because it is preventable by construction rather than by vigilance. Policy enforced in the deployment pipeline stops a misconfiguration from reaching production. Scanning after the fact finds it eventually, which is considerably worse than not creating it.</p>
<p>The organisations that handle this well treat infrastructure changes like code changes: reviewed, tested against policy, and applied through a pipeline. The ones that struggle are those where production can still be changed by hand in a console.</p>
<h2>Ransomware economics have changed</h2>
<p>Encryption is no longer the main lever. Groups now exfiltrate first and extort on the threat of publication, which means good backups — while still essential — no longer resolve the incident. You can restore everything and still face the disclosure.</p>
<p>The defensive implication is that detecting bulk data movement matters as much as preventing encryption. Large volumes leaving over an unusual path, at an unusual hour, to a destination nobody has used before, is a detectable signal, and it is the one that gives you time to act.</p>
<p>It also changes incident planning. The decision about publication involves legal, communications and executive leadership rather than the security team alone, and it is a poor time to discover that the plan assumed a purely technical event.</p>
<h2>AI has changed volume, not method</h2>
<p>Generative models have made phishing cheaper and more fluent. The tell-tale grammatical errors that once helped users spot a fake are gone, and personalisation that used to require research is now inexpensive.</p>
<p>What has not changed is what the attack does once it succeeds, which is still to obtain a credential or run a payload. That means the countermeasures still work — phishing-resistant authentication does not care how convincing the message was. It does mean that user training as a primary control has become less reliable, because it relies on the message looking wrong.</p>
<h2>Where to put the effort</h2>
<p>Phishing-resistant multi-factor authentication everywhere, with the gaps found deliberately rather than assumed absent. An out-of-band patching route for internet-facing appliances. An inventory of third-party access, and time-bound rather than standing privileges. Policy enforced in the deployment pipeline. Detection tuned for bulk data movement.</p>
<p>None of it is novel, which is exactly the point. The threat landscape changes considerably less than the vendor landscape does, and defending against last year's incidents is a better use of budget than defending against next year's conference talk.</p>
`,
});

/* ------------------------------------------------------------------ */

rewrite({
  slug: "ai-in-banking",
  title: "AI in Banking: Where It Is Allowed to Decide",
  description:
    "The constraint is not model quality. It is explainability, fair-lending exposure and the regulatory position on automated decisions — which together determine what AI can be trusted with.",
  category: "Financial Services",
  body: `
<p>Banks have used statistical models for decades, so the arrival of machine learning is less of a departure than it appears. What has changed is that modern models are harder to explain, and explanation is a regulatory requirement rather than a nice-to-have in most of the decisions that matter.</p>
<p>That single fact determines where AI is genuinely deployable in banking and where it stalls in a proof of concept that everyone agreed was impressive.</p>
<h2>The explainability requirement is specific</h2>
<p>In most jurisdictions, a declined credit application entitles the applicant to a reason. Not a general description of the model, but the principal factors in their particular case. That is a requirement on the individual decision, and it rules out any approach where the answer cannot be attributed to inputs.</p>
<p>This is why credit decisioning remains dominated by scorecards and gradient-boosted trees with constrained interactions rather than deep networks. Not conservatism — the simpler model can produce a defensible reason code, and the alternative cannot. Post-hoc explanation methods produce plausible attributions, and "plausible" is a difficult position to defend to a regulator asking why this applicant was declined.</p>
<h2>Fair lending is a testing obligation</h2>
<p>Models can produce discriminatory outcomes without any protected attribute in the training data, because other variables correlate with them. Postcode carries ethnicity. Purchase patterns carry age and sometimes gender. A model given enough behavioural data will reconstruct what it was not given.</p>
<p>Testing for this is an ongoing obligation rather than a launch gate. It means measuring outcome disparities across protected groups, keeping the data needed to do that measurement even though you are not permitted to use it as an input, and having a documented process for what happens when a disparity appears. That last part is where most programmes are weakest — detecting a problem without an agreed remediation path leaves the organisation knowingly non-compliant, which is worse than not measuring.</p>
<h2>Where AI is straightforwardly useful</h2>
<p>Fraud detection is the clearest case. The decision is the bank's own risk appetite rather than an entitlement question, the feedback loop is fast because confirmed fraud arrives as labels, and the cost of a false positive is a declined transaction rather than a denied entitlement. Model performance improvements translate directly into money.</p>
<p>Anti-money-laundering triage is similarly good, though for a different reason: the model is not making the decision. It is ranking alerts for human investigators, most of which are false positives under traditional rules. Reordering a queue so investigators reach genuine cases sooner is valuable and carries none of the automated-decision burden.</p>
<p>Document processing — extracting terms from agreements, classifying correspondence, checking completeness of an application pack — is reliable, validatable, and replaces work people dislike. It also has natural checks, since extracted figures usually have to reconcile with something.</p>
<h2>Customer service, with a boundary</h2>
<p>Language models handle informational queries well: explaining a fee, describing a product, walking through a process. The boundary that needs enforcing is between explaining and advising, because financial advice is regulated and a model does not know when it has crossed the line.</p>
<p>The workable pattern is a hard scope restriction rather than a prompt instruction. The assistant answers from a defined corpus and hands off to a human for anything touching suitability, complaints or hardship. Hardship in particular matters — a customer in financial difficulty is one the bank has specific obligations toward, and routing them to a chatbot is both a compliance risk and a poor way to treat someone.</p>
<h2>Model risk management applies</h2>
<p>Banks in most jurisdictions operate under model risk frameworks that predate machine learning and apply to it regardless. Independent validation, documented assumptions and limitations, ongoing performance monitoring, and a defined owner.</p>
<p>Teams coming from a product background are often surprised by the weight of this, and it is the most common reason a successful pilot does not reach production. The practical response is to involve model risk at design time rather than presenting a finished model for approval — the documentation burden is far lower when the requirements shaped the build.</p>
<h2>Drift is a control failure, not a maintenance task</h2>
<p>A fraud model degrades because fraud adapts. A credit model degrades because economic conditions change. In banking, degradation is not merely a performance issue; a model operating outside its validated conditions is a control that is no longer working, with consequences for the risk position it supports.</p>
<p>That requires monitoring on input distributions as well as outcomes, and a defined threshold at which the model is revalidated or withdrawn. Deciding that threshold before deployment is much easier than deciding it during a period when performance is visibly deteriorating and the business depends on the model staying live.</p>
<h2>A reasonable sequence</h2>
<p>Start where the decision is the bank's own and the feedback is fast: fraud, alert triage, document processing. Establish the model risk and monitoring practice on those, where the regulatory exposure is lower. Approach credit decisioning with explainability as a design constraint from the first line rather than a problem to solve later.</p>
<p>The pattern to avoid is a capable model built without the governance around it, presented for approval, and rejected — which is a common and expensive way to learn that the constraint was never the modelling.</p>
`,
});

/* ------------------------------------------------------------------ */

rewrite({
  slug: "a-complete-guide-on-fintech-software-development",
  title: "Fintech Build Decisions That Are Hard to Reverse",
  description:
    "Licensing route, ledger design, KYC provider and reconciliation model are settled early and change expensively. What each one commits you to.",
  category: "Financial Services",
  body: `
<p>Most fintech products fail slowly rather than dramatically, and the cause is usually a decision taken in the first two months by someone reasoning about the product rather than about the regulated activity underneath it.</p>
<p>These are the decisions that harden fastest, and what each one actually commits you to.</p>
<h2>The licensing route determines the product</h2>
<p>Whether you hold a licence, operate under someone else's, or avoid regulated activity entirely is not a legal formality that runs in parallel with the build. It determines what the product can do, how long until launch, how much capital you need, and what your architecture looks like.</p>
<p>Operating as an agent of a licensed institution is the fastest route and constrains you to what your principal permits, including their risk appetite and their timelines for approving changes. Holding your own licence takes considerably longer and costs more, and gives you control over the product. Structuring to avoid regulated activity — never holding funds, never giving advice — is genuinely viable for some products and quietly impossible for others.</p>
<p>The mistake is designing the product first and asking the question afterwards, because the answer frequently invalidates parts of the design. This deserves counsel before the first sprint, not after the demo.</p>
<h2>The ledger is the decision you cannot walk back</h2>
<p>Storing a balance as a number on an account record is the intuitive design and the one that causes the most damage, because when it is wrong there is no way to establish what it should have been.</p>
<p>Double-entry accounting — immutable entries, balance derived by summation — costs slightly more up front and gives you the ability to answer every question you will later be asked. Why is this balance what it is. What was it at close of business on a given date. Which entry was incorrect and what corrected it.</p>
<p>Two details that cause real incidents: store amounts as integers in minor units, because floating-point arithmetic will eventually produce a balance that is wrong by a fraction and reconciliation breaks are expensive to chase. And give every entry an idempotency key derived from its originating event, so a retried request cannot create a duplicate.</p>
<p>Migrating a live system from mutable balances to a proper ledger is possible and unpleasant. It is worth a week of design at the start to avoid.</p>
<h2>Your KYC provider becomes part of your funnel</h2>
<p>Identity verification is almost always outsourced, and the choice has more product impact than its position in the architecture suggests. Pass rates vary substantially by provider and by customer demographic, and a provider that performs well for one population can perform poorly for another.</p>
<p>The consequence is that verification failures are a major source of onboarding drop-off, and the customers who fail are disproportionately those with thin credit files, recent address changes, or documents from less commonly handled jurisdictions. A generic failure message loses them permanently.</p>
<p>Two things are worth building regardless of provider: a manual review path with an operational queue, and specific enough failure handling that a customer knows what to do next. Both need staff, which is a cost that rarely appears in the original plan.</p>
<h2>Reconciliation is a system, not a report</h2>
<p>Every fintech product has at least one external party holding the authoritative record — a bank, a processor, a card issuer. Your view and theirs will diverge, routinely, for mundane reasons: timing differences, fees applied at their end, reversals you have not been told about yet.</p>
<p>Discovering divergence at month end means a month of accumulated discrepancies to unpick, and no ability to say when it started. Reconciling continuously against the external record, with exceptions raised as they appear, turns the same problem into a small daily task.</p>
<p>This needs designing in, because it requires holding both records in a comparable form. Retrofitting reconciliation onto a system that only stored its own view is one of the harder projects in this space.</p>
<h2>Partial failure is normal, not exceptional</h2>
<p>Payments involve several systems and any of them can time out. A timeout is not a failure — it is an unknown outcome, and treating it as either success or failure produces exactly the errors that cost money and trust.</p>
<p>Model payments as a state machine with an explicit pending state, and resolve pending states by querying the counterparty rather than by waiting for a callback. Callbacks are an optimisation; they get lost, duplicated and delivered out of order. The authoritative answer is always the one you ask for.</p>
<h2>Data residency and PCI scope shape the architecture</h2>
<p>Where data may live is a hard architectural constraint in most financial jurisdictions, and it narrows the managed services available to you, which in turn shapes everything above it.</p>
<p>Card data brings PCI DSS obligations whose weight depends almost entirely on scope. A design where card details never touch your servers — tokenised at the client, held by a processor — reduces scope dramatically. A design that handles them briefly for convenience expands it enormously. This is worth deciding deliberately, because it is one of the few places where a small architectural choice changes your compliance burden by an order of magnitude.</p>
<h2>Sequence that avoids rework</h2>
<p>Regulatory position first, with counsel. Then the ledger. Then one payment path end to end, including its reconciliation and its failure states, before adding a second. Then onboarding, with the manual review path built rather than deferred. The customer-facing product, which is where enthusiasm naturally goes, is genuinely the fastest part once the rest is settled.</p>
`,
});

/* ------------------------------------------------------------------ */

rewrite({
  slug: "ai-api-integration-for-digital-transformation",
  title: "Integrating an AI API Without Building a Liability",
  description:
    "Rate limits, cost per call, non-determinism, prompt injection and vendor lock-in are the practical problems. What to put between your application and the model.",
  category: "AI Engineering",
  body: `
<p>Calling a model API is three lines of code, which is why so many AI features go from prototype to production without anything between the application and the vendor. That gap is where the operational problems live.</p>
<p>A model API differs from an ordinary dependency in ways that matter: it is slow, priced per use, occasionally unavailable, non-deterministic, and it will follow instructions that arrive in its input. Each of those needs handling somewhere.</p>
<h2>Cost scales with usage, and usage is hard to predict</h2>
<p>Unlike infrastructure you provision, model APIs bill per token. A feature that costs very little in testing can become a significant line item when adopted, and the relationship is not obvious in advance because it depends on how verbose users are and how much context you attach.</p>
<p>Track cost per request from the first day, attributed to the feature and ideally the customer. Without that, a cost problem presents as a single large invoice with no way to identify what caused it.</p>
<p>The lever with the largest effect is usually context size rather than model choice. Sending an entire document when a relevant section would do multiplies cost across every call. Caching helps too, and several providers now discount repeated prefixes, which rewards structuring prompts with the stable part first.</p>
<h2>Latency changes the interface, not just the timeout</h2>
<p>Model calls take seconds, sometimes tens of seconds. That is long enough to change what the interface can be. A synchronous request-response that blocks a page will feel broken regardless of how good the answer is.</p>
<p>Streaming makes the wait tolerable because output appears progressively. For anything longer, the honest design is asynchronous: accept the request, return immediately, notify when complete. That is a bigger change than it sounds, because it means the surrounding system needs job state, and retrieval of results, and a way to show progress.</p>
<p>Timeouts need setting explicitly and generously, and paired with a fallback. A model call that hangs without a timeout will exhaust your connection pool and take down endpoints that have nothing to do with the feature.</p>
<h2>Prompt injection is an unsolved problem</h2>
<p>If your prompt includes content from an untrusted source — a user's message, a retrieved document, a web page, an email — that content can contain instructions the model may follow. There is no reliable way to prevent this, because the model has no mechanism to distinguish instructions from data. They are the same tokens.</p>
<p>Mitigations reduce the risk without eliminating it: separating system and user roles, restating constraints after the untrusted content, and filtering. None are sufficient on their own.</p>
<p>The dependable control is on the output side. Never let model output take a consequential action directly. If it can call tools, restrict those tools to what would be acceptable for the least trusted user whose content might reach the prompt. If it produces a database query, validate the query rather than executing what arrives. Treat model output the way you treat any input from outside your trust boundary — because that is what it is.</p>
<h2>Non-determinism breaks ordinary testing</h2>
<p>The same input can produce different output. Assertions on exact strings fail intermittently, which teams usually respond to by deleting the test, leaving the feature untested.</p>
<p>What works is testing properties rather than exact outputs — the response is valid JSON, contains a required field, does not contain a forbidden term, falls within a length range. Alongside that, a small evaluation set of representative inputs with known-good outputs, scored on each change. It is more work than a unit test and it is the only way to know whether a prompt change helped.</p>
<h2>An abstraction layer earns its cost</h2>
<p>Provider APIs are similar enough that a thin internal interface is cheap to write, and it buys several things at once: the ability to switch or fall back to another provider during an outage, a single place for retries and timeouts, a single place where cost is measured, and a single place to log inputs and outputs for debugging.</p>
<p>Keep it thin. A layer that tries to abstract every provider-specific capability becomes its own maintenance burden and usually blocks the feature you eventually want. The goal is to avoid provider calls scattered through your codebase, not to build a portability framework.</p>
<h2>Retries need to be smarter than usual</h2>
<p>Model APIs return rate limit errors routinely under load, and the naive retry — immediately, in a loop — makes the situation worse for everyone including you. Exponential backoff with jitter is the minimum.</p>
<p>The subtlety is that retrying a partially streamed response is not free: you may be billed for the tokens already generated. For expensive calls it is often better to fail and surface that to the user than to silently retry three times at full cost.</p>
<h2>Where to draw the boundary</h2>
<p>Put a layer between your application and the vendor that owns timeouts, retries, cost measurement, logging and the fallback path. Keep untrusted content away from anything consequential the model can trigger. Test properties, not strings, and keep an evaluation set. Measure cost per feature before you need to explain it.</p>
<p>None of this is difficult. It is simply the difference between a feature that works and one that works until it is used.</p>
`,
});

/* ------------------------------------------------------------------ */

rewrite({
  slug: "streamline-software-delivery-with-devops-automation-tools",
  title: "Delivery Automation: Optimise the Wait, Not the Build",
  description:
    "Most delivery delay is queueing, not compute. Why build-time optimisation disappoints, and which four measures tell you where the time actually goes.",
  category: "Engineering Strategy",
  body: `
<p>Teams that want faster delivery usually start by making the build faster. It is the visible number, and it is almost never where the time goes.</p>
<p>Measure the interval from a commit to that change running in production, and the compute is typically a small fraction. The rest is waiting — for a reviewer, for a free environment, for a release window, for someone to notice an approval request. Optimising the fast part while ignoring the queues is the most common way delivery improvement work disappoints.</p>
<h2>Measure four things, honestly</h2>
<p>Deployment frequency, lead time from commit to production, change failure rate, and time to restore service. These are widely cited and unevenly applied, usually because the definitions get loosened until the numbers look acceptable.</p>
<p>Lead time is the one most often measured wrongly. It should start when the commit is made, not when the pull request is approved, because the interval where a change sits waiting for review is precisely the queue you are trying to see. Measuring from approval hides the problem you are looking for.</p>
<p>Change failure rate similarly needs an agreed definition of failure — any rollback, or only customer-visible incidents. Either is defensible; changing it mid-measurement is not.</p>
<h2>Review latency is usually the largest single delay</h2>
<p>A pull request that takes four hours to get a first response has spent longer waiting than in any pipeline stage. Multiply that across a team and it dominates.</p>
<p>The causes are structural more than cultural. Large pull requests take longer to review and get deferred, which makes them larger. A single nominated reviewer becomes a bottleneck when they are busy. Reviews that mix substantive design questions with formatting comments take longer and produce more back-and-forth.</p>
<p>The interventions that work are unglamorous: keep changes small enough to review in ten minutes, allow anyone qualified to review rather than routing to one person, and move everything mechanical — formatting, lint, import order — into automated checks so humans only discuss what matters.</p>
<h2>Environment scarcity creates invisible queues</h2>
<p>Where teams share a small number of staging environments, work queues for access, and that queue rarely appears in any dashboard. It presents instead as slow delivery with no identifiable cause.</p>
<p>Ephemeral environments created per change and destroyed afterwards remove the contention. This is straightforward with containerised applications and genuinely hard where the system depends on a large stateful database or licensed third-party components that cannot be spun up freely.</p>
<p>Where full environments are impractical, the partial win is worth taking: an ephemeral environment for the services under change, pointed at shared instances of the rest. Less isolation, considerably less queueing.</p>
<h2>Test suites fail in a specific way</h2>
<p>A test suite becomes a delivery constraint through two mechanisms, and only one is duration. The other is flakiness, and it is more damaging.</p>
<p>An intermittently failing test teaches people to re-run the pipeline rather than investigate. Once that habit exists, a genuine failure gets re-run too, and the suite has stopped providing the signal it exists for. A flaky test is worse than no test, because it consumes time and produces false confidence.</p>
<p>The discipline that works is treating flakiness as a defect with an owner: quarantine the test immediately so it stops blocking, raise it as work, and fix or delete it. Leaving it in the suite while everyone knows to ignore it is the outcome to avoid.</p>
<p>On duration, parallelisation helps and selective execution helps more — running only the tests affected by the change. That requires dependency mapping, which is real work, and it is usually worth it once a full suite exceeds ten minutes.</p>
<h2>Approval gates that do not reduce risk</h2>
<p>Change advisory boards and manual sign-offs exist to reduce risk, and beyond a point they increase it. Heavy approval slows releases, which makes releases larger, which makes them riskier and harder to diagnose when something goes wrong. The control produces the outcome it was designed to prevent.</p>
<p>Automated controls satisfy the underlying concern better. Segregation of duties enforced by the pipeline rather than by signature. Deployment records that are immutable by construction. Policy checks that cannot be skipped. Auditors generally find these more convincing than a form, because they cannot be bypassed under deadline pressure.</p>
<h2>Deployment and release are separate decisions</h2>
<p>The most useful structural change available to most teams is separating deploying code from releasing behaviour. Feature flags let code reach production continuously while the change stays off until someone decides otherwise.</p>
<p>That decouples engineering cadence from business timing, makes rollback a configuration change rather than a redeploy, and allows gradual exposure. It costs something — flags accumulate, and a codebase with hundreds of stale flags is genuinely harder to reason about — so it needs a removal discipline alongside it.</p>
<h2>Where to start</h2>
<p>Measure lead time from commit, not from approval. Look at where the interval actually sits. In most organisations it is review latency, environment contention, or a release window that exists for historical reasons.</p>
<p>Fix the largest queue first. Build-time optimisation is satisfying, easy to measure, and usually the smallest available win.</p>
`,
});

/* ------------------------------------------------------------------ */

rewrite({
  slug: "the-future-of-it-outsourcing",
  title: "What Changed About Outsourcing, and What Did Not",
  description:
    "Distributed work is normal and the cost arbitrage has narrowed. What still decides whether an outsourced engagement works is context transfer, which has not changed at all.",
  category: "Engineering Strategy",
  body: `
<p>Outsourcing discussions tend to be framed around rates, which has become the least interesting variable. Cost differentials have narrowed in most established markets, remote work removed the novelty of distributed teams, and the operational mechanics are well understood.</p>
<p>What has not changed is the thing that actually determines whether an engagement works, which is whether the people doing the work understand why the system is the way it is.</p>
<h2>The arbitrage is smaller than the model assumes</h2>
<p>Rate differences between markets persist but have compressed, particularly for senior engineers, whose salaries are increasingly set by global demand rather than local cost of living. A business case built on a large per-hour saving is frequently working from figures that were accurate several years ago.</p>
<p>The saving that remains is real but smaller, and it is usually offset by coordination overhead unless the engagement is structured carefully. Two teams in different timezones each waiting on the other's answers can lose more to latency than the rate difference recovers.</p>
<p>The engagements that still make clear economic sense are those buying access to scarce skills, or speed to start, rather than those buying cheaper hours for work an in-house team could do.</p>
<h2>Distributed is normal; distributed and disconnected is not</h2>
<p>The pandemic settled the question of whether distributed engineering works. It does, and organisations that were sceptical mostly are not any more.</p>
<p>What it did not settle is the difference between a distributed team and a separated one. A distributed team shares context: the same conversations, the same understanding of why decisions were made, the same access to the person who knows the awkward part of the system. A separated one receives specifications and returns deliverables.</p>
<p>The second arrangement is where outsourcing fails, and it fails in a specific way — the work is technically correct and practically unusable, because the constraint that made the obvious solution wrong was never transmitted. That is not a skills problem and no amount of process fixes it.</p>
<h2>Context transfer is the entire game</h2>
<p>The most reliable predictor of an engagement's success is how much unfiltered access the delivering team has to the people who understand the domain.</p>
<p>This is uncomfortable to arrange. It means engineers talking directly to operations staff rather than through a project manager. It means access to production incidents and support tickets rather than a summary. It means the first few weeks producing very little visible output, which looks like poor value if you are measuring throughput.</p>
<p>Organisations that protect their internal staff's time by routing everything through a single point of contact are optimising for the wrong thing. The bottleneck they create costs more than the time they save.</p>
<h2>AI tooling has changed the ratio, not the requirement</h2>
<p>Code generation tools have made producing code faster, which changes the composition of the work. Less time typing, proportionally more time deciding what should be built and reviewing whether what was produced is correct.</p>
<p>That shifts the value further toward judgement and away from throughput, which has an implication for outsourcing: buying hours of capacity is worth less than it was, and buying people who make good decisions is worth more. Engagements priced and measured on volume of output are increasingly measuring the part that has become cheap.</p>
<p>It also raises the stakes on review. Generated code that looks plausible and is subtly wrong is harder to catch than code someone wrote deliberately, and a delivery model where nobody with domain understanding reviews the output is now riskier than it used to be.</p>
<h2>Data and residency constraints shape the options</h2>
<p>Where work can be done is increasingly constrained by where data can go. Regulated industries, public sector work and anything involving personal data of certain populations carry residency and access requirements that rule out some arrangements entirely.</p>
<p>This is worth establishing before selecting a partner rather than after, because it can eliminate options that were otherwise attractive. It also argues for engagement models where work happens in your environment, on your infrastructure, with access that is granted and revoked by you.</p>
<h2>What to ask a prospective partner</h2>
<p>How long before someone is productive, and what happens during that period. A vendor claiming immediate productivity on an unfamiliar system is either not reading the code or telling you what you want to hear.</p>
<p>Whether the people who win the work are the people who do it. Continuity of named individuals matters more than the size of the organisation behind them.</p>
<p>What handover looks like if you stop. If the answer involves a transition project, knowledge has been accumulating in the wrong place throughout.</p>
<h2>The structural question</h2>
<p>Outsourcing works well for bounded specialist work, for capacity where the work is genuinely parallel, and for capability you do not intend to build in-house. It works poorly as a permanent substitute for engineering ownership of a system central to your business.</p>
<p>That distinction has not changed with technology, and it is the one worth settling before comparing rates.</p>
`,
});

console.log("blog batch 3 written");
