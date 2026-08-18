/**
 * Original replacements, batch C. See scripts/write-blogs-a.mjs for the why.
 *
 *   node scripts/write-blogs-c.mjs
 */
import { writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const BLOG = new URL("../src/content/blog/", import.meta.url).pathname;
const ART = new URL("../public/generated/blog/", import.meta.url).pathname;

const posts = [
  {
    slug: "legal-ai-contract-review-tool-development",
    title: "Building Contract Review Tooling Lawyers Will Actually Use",
    description:
      "Extraction accuracy is the easy half. Adoption turns on whether a reviewer can verify a finding in seconds and see clearly what the system did not look at.",
    date: "2026-05-06",
    category: "AI Engineering",
    body: `
<p>Contract review is an appealing target for automation. The documents are structured, the questions are repetitive, and the people doing the work are expensive. Extraction quality on standard clauses is now good enough that a demo is easy to build.</p>
<p>Then it goes to a legal team and does not get used. The reason is rarely accuracy. It is that the tool asks a reviewer to trust it, and offers nothing to check.</p>

<h2>Verification cost decides adoption</h2>
<p>A reviewer is accountable for the advice they give. If a tool says "this contract has an unusual indemnity cap" and the reviewer has to find the clause themselves to confirm it, the tool has saved nothing — they were going to read the document anyway.</p>
<p>Every finding needs to land next to its evidence: the exact span, in the actual document, one click away. Not a page number, not a paraphrase. The span, highlighted, in context.</p>
<p>This sounds like a UI detail and it is the whole product. It is the difference between a tool that saves a reviewer time and one that adds a step to their process. Teams routinely spend months on extraction quality and weeks on the reading experience, and the ratio should be closer to the reverse.</p>

<h2>Absence is the dangerous answer</h2>
<p>Extraction systems are far better at finding what is present than at telling you something is missing.</p>
<p>That asymmetry matters here more than in most domains, because in contracts the absent clause is frequently the risk. No limitation of liability. No governing law. No termination right. A tool that lists what it found, with nothing about what it looked for and did not find, gives its most confident answer in exactly the case where confidence is least warranted.</p>
<p>Design the output around a checklist rather than a summary. For each clause type you handle: found here, or explicitly not found, or not confident. Three states, always shown. The "not confident" bucket is the one that makes the tool safe to use, and it is the one product pressure will push you to hide.</p>

<h2>Where the documents will break your assumptions</h2>
<p>Real contract estates are messier than the sample set:</p>
<ul>
<li><strong>Scanned paper.</strong> Executed agreements from before everything was digital, often photocopied more than once. OCR quality sets your ceiling and no model recovers what the scan lost.</li>
<li><strong>Amendments.</strong> The operative terms are spread across an original and four amendments, each modifying clauses by reference. Reading only the latest document gives a confidently wrong answer.</li>
<li><strong>Definitions that move meaning.</strong> A defined term in clause 1 changes what clause 40 means. Retrieval that pulls only the relevant-looking clause loses the definition that governs it.</li>
<li><strong>Negotiated redlines</strong> where struck-through text survives in the file, and the tool cannot tell what was agreed from what was rejected.</li>
</ul>
<p>Amendments are the one we would flag hardest. Handling them is a document-relationship problem, not an extraction problem, and it is usually discovered after the extraction work is considered finished.</p>

<h2>The failure mode: automating the judgement</h2>
<p>The tempting next step is to have the system decide whether a clause is acceptable — flag it green or red against a playbook.</p>
<p>This is where tools lose their users. Acceptability depends on the counterparty, the deal size, the commercial relationship and what was traded for it elsewhere in the document. A tool that renders a verdict will be wrong in ways that are obvious to the reviewer, and one visibly wrong verdict costs more trust than ten correct extractions earn.</p>
<p>Extract and surface. Let the lawyer judge. The system's job is to make sure nothing was missed and everything is quick to check, which is a genuinely valuable job and a defensible one.</p>

<h2>Confidentiality is an architecture constraint</h2>
<p>Contracts are among the most sensitive documents an organisation holds, and frequently carry confidentiality obligations to the counterparty. Sending them to a third-party API may breach an agreement in the document you are processing, which is an uncomfortable place to end up.</p>
<p>Settle this before the architecture, not after: what the contractual terms permit, whether the provider trains on submissions, and whether a self-hosted model is required. It changes the cost model substantially and it is not a decision to discover during procurement.</p>

<h2>When we would advise against building it</h2>
<p>If the volume is low — tens of contracts a year — the tool will cost more than the review it replaces, and it will decay because nobody uses it enough to maintain it.</p>
<p>If the contracts are highly bespoke, extraction quality drops precisely where the risk concentrates, and you get a tool that works on the routine documents nobody worried about.</p>
<p>The strong case is high volume and reasonable standardisation: supplier agreements, NDAs, procurement paper, a portfolio being reviewed for a transaction. There, the checklist-and-evidence approach reliably takes hours out of a first pass.</p>

<h2>What we would build first</h2>
<p>One clause family, on one document type, with evidence spans and a three-state answer. Measure it against a set a lawyer has reviewed by hand — including documents where the clause is absent, which is the case teams forget to include and the one that reveals whether the system is safe.</p>
<p>Expand only when a reviewer says they would rather use it than not. That sentence, from someone accountable for the output, is the only adoption metric that has ever predicted anything.</p>
<p>More on how we approach this in <a href="/ai-engineering">AI engineering</a> and <a href="/custom-software-development">custom software development</a>.</p>
`,
  },

  {
    slug: "adaptive-ux-ai-real-time-personalization",
    title: "Adaptive Interfaces: Personalization That Does Not Make Software Unpredictable",
    description:
      "Interfaces that rearrange themselves break the spatial memory people rely on. Where adaptation helps, where it costs, and how to keep the product learnable.",
    date: "2026-06-30",
    category: "AI Engineering",
    body: `
<p>Adaptive interfaces promise software that reshapes itself around each user: surfacing what they need, hiding what they do not, learning as they go. Demonstrated on a single flow it looks obviously better than a static screen.</p>
<p>Used daily by someone who has learned the product, it can be considerably worse. The tension is real and worth being precise about, because the answer is not "never adapt" — it is "adapt the things that do not need to be remembered".</p>

<h2>Spatial memory is the thing you are spending</h2>
<p>People stop reading interfaces they use often. They learn where things are and go there — the button is not "Export", it is "bottom right". That muscle memory is why an expert user is fast, and it is entirely dependent on stability.</p>
<p>An interface that reorders itself based on predicted relevance destroys that. The user reaches for where the control was and finds something else. Even when the prediction is good, the cost is real: they now have to read the screen, every time, because they cannot trust its layout.</p>
<p>This is why adaptive navigation is the pattern most often shipped and most often reverted. It optimises for the first-week user at the direct expense of the everyday one, and everyday users generate the complaints.</p>

<h2>Adapt content, not structure</h2>
<p>The distinction that makes this tractable: change what is in the containers, not where the containers are.</p>
<p>Ranking a feed, ordering search results, choosing which of twenty notifications to show, defaulting a form field to the value this user always picks — all fine. The user has no memorised position for the third item in a list, so nothing is broken when it changes.</p>
<p>Moving a navigation item, hiding a menu entry because it is rarely used, changing which actions appear on a toolbar — these break memorised positions. Hiding is the worst of them, because the user cannot find the thing and has no way to know the system removed it rather than that they misremembered.</p>
<p>If you take one rule: <strong>never hide a control the user has previously used.</strong> Reorder within reason, but the thing they found last week must still exist where they can find it.</p>

<h2>The cold start is most of your users</h2>
<p>Personalization needs history, and a large share of sessions do not have one — new users, logged-out visitors, people on a second device, anyone who has not done enough for a signal to mean anything.</p>
<p>The default state is therefore not an edge case to handle later. It is the experience for a substantial fraction of traffic, permanently. Design it as the primary interface and treat adaptation as an enhancement over it.</p>
<p>Teams that build the personalised version first end up with a default that is whatever the model produces with no data, which is usually incoherent because nobody designed it.</p>

<h2>The failure mode: an interface nobody can support</h2>
<p>When every user sees something different, ordinary support breaks. "Click the button on the left" is no longer a sentence that can be said. Screenshots in documentation match nobody. A colleague cannot look over a shoulder and help.</p>
<p>Bug reports become hard to act on because reproduction requires the reporting user's state. And the team loses its own intuition for the product, because there is no product to have intuition about.</p>
<p>These costs land on support, documentation and engineering rather than on the team that shipped the personalization, which is why they are usually discovered rather than anticipated.</p>

<h2>Make it visible and reversible</h2>
<p>Where the interface has adapted, say so, and let the user undo it. "Sorted by relevance for you — show default order" is a small piece of UI that converts a confusing experience into an understandable one.</p>
<p>This also gives you the only honest measure of whether the personalization is working. If a meaningful share of users switch it off and stay off, the system is not helping them, whatever the engagement metrics say.</p>

<h2>When we would advise against it</h2>
<p>Do not adapt interfaces used under time pressure or in safety-relevant work — clinical systems, operations consoles, anything where hesitation has a cost. Predictability is the feature there, and it outranks relevance.</p>
<p>Do not adapt where a regulator or auditor may need to reconstruct what a user saw. "It depends on their history" is a bad answer in that conversation, and reconstructing a past interface state is expensive to build after the fact.</p>
<p>And do not personalise a product that is not yet good. Adaptation multiplies a working experience; on a confusing one it makes the confusion harder to diagnose, because now nobody can reproduce it.</p>
<h2>Test it against the user you are not</h2>
<p>Adaptive interfaces are usually evaluated by the team that built them, on accounts with rich history, over a short session. All three conditions flatter the design.</p>
<p>The evaluations that tell you something: a user on their second week, whose history is thin and whose habits are half-formed. A returning user after a month away, whose memorised layout may no longer match. And a support agent trying to guide someone through a screen they cannot see. If the product survives those three, the adaptation is probably additive rather than disruptive.</p>
<p>Watch for a specific signal in session recordings — hesitation before a click on a screen the user has visited many times. That pause is the cost of an interface that stopped being predictable, and it does not show up in conversion metrics until it has been happening for months.</p>

<p>We build this alongside <a href="/ui-ux-design-services">UI and UX design</a>, and the ranking machinery is covered in <a href="/blog/recommendation-system">recommender systems</a>.</p>
`,
  },

  {
    slug: "custom-software-development-cost-in-dubai",
    title: "What Custom Software Actually Costs to Build in Dubai",
    description:
      "Rates are the number everyone compares and the one that predicts least. Scope, integration surface and data residency move budgets far more than day rates do.",
    date: "2026-07-15",
    category: "Engineering Strategy",
    body: `
<p>Ask what custom software costs in Dubai and you get a range wide enough to be useless, usually anchored on a day rate. The rate is the easiest number to compare and the weakest predictor of what you will spend.</p>
<p>Two projects at identical rates routinely differ by a factor of three, and the difference is almost never how fast people type.</p>

<h2>What actually moves the number</h2>
<p><strong>Integration surface.</strong> A system that stands alone is a fraction of the cost of one that must exchange data with an ERP, a payment gateway, a government portal and a legacy database nobody maintains. Each integration carries discovery, error handling, a test environment that may not exist, and a counterparty whose availability you do not control. Counting integrations predicts budget better than counting screens.</p>
<p><strong>Decision latency on your side.</strong> The most consistently underestimated cost. A team of six waiting nine days for a decision burns real money producing nothing. Projects where one person with authority can answer questions within a day finish materially cheaper than projects routed through a committee, at the same rate.</p>
<p><strong>How well the current process is understood.</strong> If the existing workflow is undocumented and practised differently by each branch, the first phase is not building — it is establishing what the software is supposed to do. That work is unavoidable and is usually priced as though it were not.</p>
<p><strong>Data residency and regulatory scope.</strong> Requirements to keep data in the UAE, or sector-specific rules in finance and healthcare, change the infrastructure design and the evidence you must produce. Worth establishing at the start, because retrofitting residency is a migration rather than a setting.</p>

<h2>Where the local context genuinely matters</h2>
<p>Some of it is not about cost at all, and gets missed because it is not on a rate card.</p>
<p>The working week runs Monday to Friday, with a shorter Friday for many organisations and adjusted hours through Ramadan. A delivery plan built on a Western calendar will misestimate a quarter that contains Ramadan, and the fix is planning, not effort.</p>
<p>Arabic support is a design decision rather than a translation task. Right-to-left layout affects components, iconography, charts and anything with directional meaning. Retrofitting it costs several times what building for it costs, and the decision needs making before the first screen is designed — even if Arabic ships later.</p>
<p>If the system touches government services, integration is on the platform's terms and timeline. That is schedule risk you cannot compress with more engineers, and it should sit in the plan as a dependency with a date rather than as an estimate.</p>

<h2>The cheapest quote is usually the most expensive</h2>
<p>A low fixed price is normally one of three things: a scope narrower than you think, a team more junior than the one in the pitch, or an expectation that change requests will make up the margin.</p>
<p>The third is the common one and it is structurally adversarial. The supplier's incentive becomes holding the line on scope, and yours becomes arguing that everything was implied. Both sides spend effort on the contract rather than the software.</p>
<p>We would rather scope a smaller first phase honestly than a large one optimistically. A working slice in production, with the estimate proven against reality, puts you in a far better position to fund the rest than a signed number nobody can meet.</p>

<h2>The number nobody quotes</h2>
<p>What it costs to run once it is built. Hosting, third-party subscriptions, security patching, dependency upgrades, the small changes every system needs, and someone available when it breaks.</p>
<p>Budget it as an annual percentage of build cost and plan for it from the start. Systems that were funded to be built and not to be run are the ones that become the legacy problem in five years, and by then the fix is a rebuild.</p>

<h2>Where the estimate goes wrong after signature</h2>
<p>Two patterns account for most overruns, and neither is a technical surprise.</p>
<p>The first is discovering that a system you have to integrate with does not behave as documented, and the team that owns it is not resourced to help. This is normal rather than exceptional, and the mitigation is to prove every integration with a working call in the first two weeks — before the plan hardens around an assumption.</p>
<p>The second is scope arriving through the back door as clarification. Nobody asks for a new feature; they describe how the process really works, and it turns out to involve an approval step nobody mentioned. This is not bad faith, it is the undocumented-process problem showing up late. The defence is a written scope in behavioural terms, agreed by someone who has actually done the job, rather than a feature list agreed by someone who manages it.</p>

<h2>How we would price your project</h2>
<p>Count the integrations and name the counterparty for each. Establish whether the current process is documented or has to be discovered. Confirm residency and regulatory scope before design. Identify who can make decisions and how fast. Then scope a first phase small enough to reach production in weeks, and use what it reveals to estimate the rest.</p>
<p>If a supplier gives you a total before working through those, the number is a guess with a decimal point on it.</p>
<p>More on how we structure engagements in <a href="/engagement-models">engagement models</a>, and on working from our Dubai office in <a href="/custom-software-development-company-dubai">custom software development in Dubai</a>.</p>
`,
  },

  {
    slug: "ai-augmented-software-development",
    title: "AI-Assisted Development: What Actually Changes in the Delivery Pipeline",
    description:
      "Writing code was never the constraint. When generation gets cheap, the bottleneck moves to review, and most teams have not resourced for that shift.",
    date: "2026-07-22",
    category: "Engineering Strategy",
    body: `
<p>Assisted coding tools measurably speed up the production of code. The claim is easy to verify and largely uncontested.</p>
<p>What is contested is whether that makes delivery faster, and the answer depends on something most teams have not measured: where the time actually went before.</p>

<h2>The bottleneck moves rather than disappears</h2>
<p>On most teams, typing was never the constraint. The time went into understanding the problem, agreeing an approach, waiting for review, waiting for environments, and coordinating with other teams.</p>
<p>Speed up generation and none of those change, except one gets worse. More code arrives at review, from authors who wrote it faster and therefore understand it slightly less well, and the reviewers are the same people with the same hours.</p>
<p>Review is where assisted development succeeds or fails. Teams that treat it as the new constraint and resource it accordingly get the benefit. Teams that leave review as it was accumulate a queue, and then start approving things quickly to clear it, which is where the defects come from.</p>

<h2>Review has to change shape</h2>
<p>Reviewing generated code is a different task from reviewing a colleague's. With a colleague you can lean on their intent — they had a reason, and asking is cheap. Generated code has plausible structure and no intent behind it.</p>
<p>What we have found works:</p>
<ul>
<li><strong>The author reviews first, properly.</strong> Submitting generated code unread transfers the entire comprehension cost to someone with less context. If the author cannot explain a block, it does not go up.</li>
<li><strong>Smaller changes.</strong> The temptation is larger diffs because they are cheap to produce. Review capacity has not grown, so throughput falls.</li>
<li><strong>Explicit attention on the boundaries.</strong> Generated code is usually reasonable in the middle of a function and weakest at the edges — error handling, concurrency, resource cleanup, the paths tests do not cover.</li>
</ul>

<h2>The characteristic defects are different</h2>
<p>Assisted code fails in its own ways, and knowing them makes review faster.</p>
<p>It is confidently out of date: patterns deprecated two versions ago, APIs that changed, libraries with newer idioms. It writes plausible code against interfaces that do not exist, which is caught by the compiler in typed languages and by production in others. It reproduces the surrounding code's mistakes faithfully, because that is the context it was given — a codebase with an unsafe query pattern will get more of them. And it handles the happy path well while quietly skipping the awkward cases a person would have asked about.</p>
<p>None of these are catastrophic if reviewers know to look. All of them pass a casual read, because the code looks like code that works.</p>

<h2>Where the wins are largest</h2>
<p>Unfamiliar-but-conventional work: a language the team uses occasionally, boilerplate against a well-known API, translating between formats, writing the fifth variant of something. Also comprehension — asking what an unfamiliar module appears to do, as a starting point rather than an answer.</p>
<p>Smallest where the difficulty is deciding what to build, where the codebase is unusual enough that pattern-matching misleads, or where correctness depends on domain rules that exist in nobody's training data.</p>

<h2>The measurement problem</h2>
<p>Teams adopting these tools often report large productivity gains and cannot show them in delivery. Usually because the measured thing is output, and output was not the constraint.</p>
<p>If you want to know whether it is working, measure cycle time from work started to running in production, defect rate found after release, and review latency. Those capture whether the pipeline improved. Lines committed and suggestions accepted tell you the tool is being used, which was never in doubt.</p>

<h2>Where we would put a boundary</h2>
<p>Keep generated code out of the paths where being wrong is expensive and hard to detect: authentication, authorisation, cryptography, money movement, anything under regulatory scrutiny. Not because it cannot write them, but because the failure is silent and the review burden is high enough to erase the saving.</p>
<p>Confirm what leaves your environment. If the tool sends context to a third party, that includes proprietary code and sometimes secrets, and the answer needs to come from your agreement rather than an assumption.</p>

<h2>What it does to a team over time</h2>
<p>The effect worth watching is not this quarter's throughput. It is what happens to the people.</p>
<p>Junior engineers learn by struggling with problems slightly beyond them. A tool that supplies a working answer immediately removes the struggle, and with it some of the learning. The engineers who benefit most from assistance are the seniors who can evaluate the output quickly; the ones at most risk are the juniors who cannot yet tell good from plausible.</p>
<p>That is manageable, but only deliberately. Keep some work deliberately unassisted for people who are still building judgement. Make the review conversation explicit about why something is wrong rather than just correcting it. And be honest that a team which cannot function without the tool has acquired a dependency, not a capability.</p>
<p>The same logic applies to the codebase. Code nobody on the team fully understands is legacy on the day it merges, regardless of how recently it was written.</p>

<h2>A sensible adoption</h2>
<p>Turn it on for the work where mistakes are cheap and visible. Measure cycle time and post-release defects, not output. Add review capacity before the queue forms rather than after. Draw the boundary around the sensitive paths in writing. And keep the rule that the author has read and understood every line they submit — which is the one discipline that makes all of the above hold.</p>
<p>We work through this with clients in <a href="/quality-engineering">quality engineering</a> and <a href="/engagement-models">engagement models</a>.</p>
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
