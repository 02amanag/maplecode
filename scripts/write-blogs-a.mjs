/**
 * Original replacements for posts removed because their text was still the
 * inherited site's, word for word. Same slugs, so the URLs keep working and
 * their /blog redirects can be retired.
 *
 * Everything here is written from scratch against docs/content-style-guide.md:
 * a named tradeoff, a failure mode, and a condition under which we would advise
 * against the thing the post describes.
 *
 *   node scripts/write-blogs-a.mjs
 */
import { writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const BLOG = new URL("../src/content/blog/", import.meta.url).pathname;
const ART = new URL("../public/generated/blog/", import.meta.url).pathname;

const posts = [
  {
    slug: "aws-vs-azure-vs-gcp-for-ai-workloads",
    title: "Choosing a Cloud for AI Workloads: The Comparison That Actually Matters",
    description:
      "Feature matrices go stale in a quarter. The durable questions are data gravity, egress economics and which layer of your stack you are willing to couple.",
    date: "2026-05-29",
    category: "AI Engineering",
    body: `
<p>Most cloud-for-AI comparisons are a feature grid: which provider has which accelerator, which managed vector store, which model garden. The grid is accurate for about a quarter. Then someone ships a new instance type and the ranking inverts.</p>
<p>That is a bad basis for a decision you will live with for five years. The questions worth arguing about are slower moving, and none of them are about model quality.</p>

<h2>Data gravity decides more than model quality</h2>
<p>Training and inference are elastic. Your data is not. If eight years of transactions sit in a warehouse on one provider, the practical choice for anything that reads that data at volume was made years ago by whoever picked the warehouse.</p>
<p>You can move the data. Budget properly for it: egress is charged per gigabyte, a full historical export of a mature estate runs to tens of terabytes, and the meter runs again on every re-sync while you operate in parallel. The cost that hurts is rarely the one-off migration. It is the eighteen months of dual-running while the old pipeline is decommissioned.</p>
<p>The honest framing: pick the cloud your data already lives on unless you have a specific, costed reason not to. "Their AI services look better" is not a costed reason.</p>

<h2>The model layer is the least sticky part of the stack</h2>
<p>This is the inversion most architecture decks miss. Two years ago the model was the differentiator. Now the frontier labs ship on multiple clouds, open-weight models run anywhere with a GPU, and the interface has converged on something close enough to a common shape that swapping providers is a config change plus an evaluation run.</p>
<p>What is sticky is everything around it: identity, networking, the data platform, your IaC, the compliance posture your auditors already accepted. Those take quarters to move. The model takes an afternoon and a regression suite.</p>
<p>So do not couple hard to the model layer, and do not choose a cloud because of it. Put a thin interface between your application and whatever is generating tokens, keep prompts and evaluations in your own repository, and treat the provider as replaceable — because it is.</p>

<h2>Where the differences are real</h2>
<p>Three places, in our experience, produce genuinely different engineering:</p>
<ul>
<li><strong>Accelerator availability in your region.</strong> Not the published catalogue — actual quota, in the region your data residency rules allow. This varies enormously and it is the constraint that most often forces a redesign late.</li>
<li><strong>Identity and network integration.</strong> If your organisation runs on one directory, the provider that federates cleanly with it saves a category of work that never appears in a comparison table and never stops costing you if you get it wrong.</li>
<li><strong>The contract, not the console.</strong> Committed-spend discounts, support tiers and the data-processing terms your legal team will accept. These decide the bill more than instance pricing does.</li>
</ul>

<h2>The failure mode: optimising for the demo</h2>
<p>The pattern we see most often is a proof of concept built on whichever provider's managed service made the demo fastest, then promoted to production because it already worked. Six months later the team is running one workload on a second cloud, with a second identity model, a second set of network rules and a second on-call runbook, to serve a feature that could have run anywhere.</p>
<p>Multi-cloud is a legitimate strategy when it is chosen. It is expensive when it accretes. The tell is that nobody can say what would have to be true for the second cloud to be shut down.</p>

<h2>When we would advise against moving</h2>
<p>If your AI workload is inference against a model you do not host, on data volumes measured in gigabytes rather than terabytes, the cloud choice barely matters and moving is not worth the disruption. Run it where your engineers already have credentials, alerting and a deployment pipeline. The operational familiarity is worth more than any pricing delta at that scale.</p>
<p>Reconsider when one of three things changes: you start fine-tuning on proprietary data, inference volume makes the accelerator bill a line item somebody asks about, or a data-residency obligation lands that your current provider cannot meet in the region you need.</p>

<h2>How we run the decision</h2>
<p>We treat it as a two-week exercise, not a strategy engagement. Establish where the data actually is and what it would cost to move. Confirm accelerator quota in the specific regions your compliance position allows, in writing, from the provider. Build the same workload twice, thinly, and measure the parts that surprised you rather than the parts the vendor benchmarked.</p>
<p>Then write down the reversal conditions: what would have to be true for this to be the wrong call. A decision nobody can describe how to unwind is a decision that will be defended long after it stops making sense.</p>
<h2>Who makes this call is part of the problem</h2>
<p>Cloud selection for AI usually lands between two groups with different incentives. The platform team owns the bill, the security posture and the 3am page, so it favours the provider already running. The product team owns a delivery date and favours whichever managed service removes the most work this quarter.</p>
<p>Both positions are rational and neither is complete. What resolves it is making the trade explicit: the product team names the weeks saved, the platform team names the ongoing cost of a second operating model, and someone with budget authority decides which is worth more. Left implicit, the decision goes to whoever ships first, which is how organisations acquire a second cloud nobody chose.</p>
<p>Write the outcome down with a date and a named owner. Cloud decisions get relitigated every time a bill arrives, and the absence of a record means the argument restarts from zero each time.</p>

<p>If you are working through this, our <a href="/ai-engineering">AI engineering</a> and <a href="/cloud-modernization">cloud modernization</a> practices tend to run it together, because the answer is usually constrained by the platform rather than by the model.</p>
`,
  },

  {
    slug: "multiagent-systems",
    title: "Multi-Agent Systems: What Breaks When You Add the Second Agent",
    description:
      "Splitting a task across cooperating agents multiplies failure surface, cost and debugging difficulty. When that trade is worth making, and when one call wins.",
    date: "2026-06-11",
    category: "AI Engineering",
    body: `
<p>The pitch for multi-agent architectures is intuitive. Decompose a hard task, give each piece to a specialised agent, let them collaborate. It mirrors how teams work, so it feels like the right shape.</p>
<p>In production the shape brings costs that single-call systems do not have, and most of them show up after the demo. It is worth knowing what they are before committing an architecture to them.</p>

<h2>Errors compound rather than average</h2>
<p>This is the arithmetic that decides most of these designs. If each agent in a chain is independently correct 95% of the time, a five-step pipeline is correct about 77% of the time. At ten steps you are near 60%.</p>
<p>Human teams do not degrade this way because people notice when the input they were handed is wrong. An agent given a plausible but incorrect intermediate result will usually proceed, confidently, and produce a well-formed answer built on it. There is no equivalent of a colleague saying "this number looks off".</p>
<p>The practical consequence: every handoff needs a check that can fail. Schema validation, a constraint the output must satisfy, a cheap deterministic recomputation. Chains without gates do not degrade gracefully; they produce confident nonsense.</p>

<h2>Non-determinism makes evaluation expensive</h2>
<p>A single call can be evaluated against a fixed set of inputs and expected outputs. A multi-agent system takes a different path on each run, so the same input can succeed and fail on consecutive executions.</p>
<p>That breaks the normal test discipline. You cannot assert on an exact trajectory, and asserting only on the final answer hides which step went wrong. Teams end up running each case many times and tracking a pass rate — which works, but means your test suite is now a statistical instrument with a meaningful cost per run.</p>
<p>Budget for that. An evaluation suite you cannot afford to run on every change is one you will stop running.</p>

<h2>Cost and latency are multiplied, not added</h2>
<p>Each agent re-reads context. In a conversation that accumulates state, later steps carry the transcript of earlier ones, so token consumption grows faster than the step count. A five-agent workflow can cost fifteen times a single call rather than five, and the latency is serial unless you have designed for parallelism.</p>
<p>This is survivable for a workflow that runs a hundred times a day and replaces an hour of skilled work. It is not survivable in an interactive path where a user is waiting, or at a volume where the unit economics have to work.</p>

<h2>Debugging crosses a boundary that tooling is bad at</h2>
<p>When a five-step run produces a wrong answer, the question is which step introduced the error, and the evidence is a long trace of natural language. Standard observability was built for structured events, not for reading transcripts.</p>
<p>Instrument from the first day: persist every prompt, every response, every tool call, with the run id that ties them together. Teams that add this after the first production incident spend the incident blind.</p>

<h2>When the second agent earns its place</h2>
<p>Three cases, consistently:</p>
<ul>
<li><strong>Genuinely different tools or permissions.</strong> A step that queries production data and a step that drafts customer-facing text should not share credentials. Separation here is a security boundary, not an architectural preference.</li>
<li><strong>Generate-then-critique.</strong> A second pass that only checks, with the authority to reject, catches a class of error the generating pass is structurally blind to. This is the cheapest multi-agent pattern and usually the highest value.</li>
<li><strong>Long tasks needing parallelism.</strong> Independent subtasks that fan out and join. The win is wall-clock time, and it only holds when the subtasks really are independent.</li>
</ul>

<h2>When we would advise against it</h2>
<p>If a single well-constructed call with the right tools available can do the job, use that. It is cheaper, faster, testable with ordinary fixtures, and debuggable by reading one exchange.</p>
<p>We have replaced more multi-agent pipelines with one call and a good tool definition than we have built from scratch. The usual cause is that the decomposition was modelled on how a human team is organised rather than on where the task actually needs a boundary. Organisational structure is not a system requirement.</p>

<h2>A reasonable path</h2>
<p>Start with one call. Add a critique pass when you can name the error class it catches. Split further only when a step needs different permissions or a genuinely different tool. At each addition, write down the check that runs at the handoff — if you cannot define one, you have added failure surface without adding safety.</p>
<p>Then measure the whole thing end to end, against the single-call baseline you started with, on cost, latency and pass rate. Keep that baseline runnable. It is the only honest way to know whether the complexity is paying for itself, and it is the first thing teams throw away.</p>
<h2>State is the part that gets designed last</h2>
<p>Single-call systems have no memory problem: the context is the request. Once agents hand off, something has to decide what each one is allowed to see, what carries forward and what gets discarded.</p>
<p>Passing everything is the default and it is what makes cost grow superlinearly. Passing too little produces agents that contradict each other because they are reasoning from different pictures. Neither failure is obvious in a demo with three steps and a short transcript.</p>
<p>Treat the handoff payload as an interface and specify it. A typed object with named fields is easier to validate, cheaper to pass, and makes the failure legible when a downstream step is missing something. Free-form transcript passing feels flexible and is the reason these systems become impossible to reason about at step seven.</p>
<p>There is also a security dimension. If one agent reads customer records and another drafts outbound text, the transcript is the path by which data crosses that boundary. Deciding what is in the payload is deciding what your permission split actually enforces.</p>

<p>We cover the surrounding economics in <a href="/blog/what-rag-costs-in-production">what RAG costs in production</a>, and the delivery side in <a href="/ai-engineering">AI engineering</a>.</p>
`,
  },

  {
    slug: "ai-in-software-testing",
    title: "AI in Software Testing: Useful for Everything Except the Hard Part",
    description:
      "Generation, triage and coverage analysis are real wins. Deciding what correct means is not, and generated tests happily encode the bug you already shipped.",
    date: "2026-06-24",
    category: "Engineering Strategy",
    body: `
<p>Ask a language model to write tests for a function and it will produce a plausible suite in seconds. Run it, and most of the cases pass. It looks like the testing problem just got cheaper by an order of magnitude.</p>
<p>It got cheaper in the places that were already mechanical. The expensive part of testing was never typing the assertions.</p>

<h2>The oracle problem does not move</h2>
<p>A test needs to know what the right answer is. That knowledge comes from a specification, a regulation, a domain expert, or a decision somebody made three years ago and wrote down nowhere.</p>
<p>A model reading your code cannot recover it. What it can do is read the implementation and assert that the implementation does what it does. That produces a suite which is green on day one and completely silent about whether the behaviour is correct.</p>
<p>We have seen this go wrong in a specific and expensive way: a rounding rule in a billing path was subtly wrong, generated tests locked in the wrong behaviour, and the suite then blocked the fix. The tests were doing exactly what they were built to do. They just had no independent notion of correct.</p>
<p><strong>The rule that follows:</strong> generated tests are safe for characterising existing behaviour before a refactor, and dangerous as a correctness claim on code that has never been verified. Those are different jobs and it is worth being explicit about which one you are doing.</p>

<h2>Where the wins are real</h2>
<p>Four areas repay the effort immediately:</p>
<ul>
<li><strong>Test data generation.</strong> Producing realistic, varied, schema-valid fixtures — including the awkward ones humans skip. This is genuinely tedious work that models do well.</li>
<li><strong>Flaky test triage.</strong> Clustering failures across many runs to separate real regressions from timing noise. Pattern-matching over volume is exactly the right shape of problem.</li>
<li><strong>Coverage gap analysis.</strong> Reading a diff and naming the branches nobody exercised. It will not tell you whether those branches matter, but it will tell you they exist.</li>
<li><strong>Characterisation before a rewrite.</strong> Pinning down what a legacy component currently does, so you can change it and see what moved. Here the absence of an independent oracle is the point.</li>
</ul>

<h2>The economics are less flattering than the demo</h2>
<p>Generating a thousand tests is easy. Maintaining a thousand tests is the actual cost, and it is charged every sprint.</p>
<p>A suite that grows faster than the team's ability to reason about it becomes a tax: builds slow, failures get muted, and eventually somebody adds a retry to CI and the signal is gone. We would rather ship two hundred tests a team understands than two thousand nobody reads.</p>
<p>Apply the same review bar to a generated test as to generated production code. If it would not pass review written by a person, it does not pass because a model wrote it.</p>

<h2>The failure mode: coverage as a target</h2>
<p>Coverage is a useful diagnostic and a terrible goal. Point a generator at a coverage number and you will hit the number, because executing a line is trivially easy and asserting something meaningful about it is not.</p>
<p>The result is a suite with excellent coverage statistics that catches almost nothing, and a team that now believes it is well tested. That belief is worse than the original gap, because it stops the conversation.</p>

<h2>When we would advise against it</h2>
<p>Do not put generated tests in the path of a regulated approval — anything an auditor will read as evidence that a control works. The provenance question ("who determined this was the correct expected value?") does not have a good answer, and you do not want to be discovering that during an audit.</p>
<p>Also skip it where the test is the specification. If the suite is how the team agrees on intended behaviour, generating it from the implementation inverts the relationship and quietly removes the design conversation the tests existed to force.</p>

<h2>How we introduce it</h2>
<p>Start where being wrong is cheap and detectable: fixtures, triage, coverage reporting. Keep a human as the author of every assertion that encodes a business rule. Track the suite's ability to catch real defects — the honest measure is whether it fails when you deliberately break something, not how many lines it touches.</p>
<p>Then set an upper bound on suite runtime and enforce it. A limit forces the question of which tests are earning their place, and that question is the one that keeps a suite useful over years.</p>
<h2>A test with no author</h2>
<p>Ordinary tests carry provenance. Someone wrote the case, and when it fails years later there is a person or at least a ticket explaining what it was protecting.</p>
<p>Generated tests arrive without that. When one fails during an unrelated refactor, the team faces a case nobody chose, asserting something nobody decided mattered. The path of least resistance is to delete it, which is sometimes right and sometimes removes the only check on a rule that took an incident to learn.</p>
<p>The cheap fix is to record intent at generation time. A one-line comment naming what the case protects, and the diff or ticket that prompted it, is enough to make the later decision possible. It costs nothing while the context is fresh and is unrecoverable once it is gone.</p>
<p>This matters more as generated tests age into a codebase. The suite becomes an artefact the team inherited rather than one it wrote, and inherited suites get muted rather than maintained.</p>

<p>Our <a href="/quality-engineering">quality engineering</a> practice runs this alongside <a href="/blog/streamline-software-delivery-with-devops-automation-tools">delivery automation</a>, since a faster suite and a trusted suite are the same problem.</p>
`,
  },

  {
    slug: "what-is-hipaa-compliance",
    title: "HIPAA for Engineers: What the Rule Requires of the System You Build",
    description:
      "HIPAA is not a certificate you obtain. It is a set of obligations about protected health information that show up as concrete architectural constraints.",
    date: "2026-07-08",
    category: "Healthcare",
    body: `
<p>Teams building healthcare software usually meet HIPAA as a checklist handed over late, written for lawyers. The useful translation — what it means for the schema, the logs and the vendor contracts — rarely comes with it.</p>
<p>Start with the correction that saves the most confusion: there is no such thing as being HIPAA certified. No authority issues that. There are obligations, there is your evidence that you meet them, and there is an auditor's judgement. Any vendor claiming a HIPAA certificate is telling you something about their marketing rather than their controls.</p>

<h2>The boundary is the design decision</h2>
<p>Almost everything follows from one question: where does protected health information live, and where does it not?</p>
<p>PHI is health information tied to an identifiable person. The identifiers are broader than teams expect — not just name and record number, but dates more precise than a year, full postcodes, device serials, IP addresses in some contexts, and any other field that could single someone out.</p>
<p>Draw the boundary deliberately and keep it small. Systems that let PHI diffuse everywhere are the ones where compliance becomes permanently expensive, because every new service inherits the full control set. The teams that stay fast are the ones that decided early which components are inside the boundary and pushed everything else out.</p>
<p>The corollary is that de-identification is an architectural tool, not a reporting convenience. Analytics, testing and most machine learning can run on de-identified data. Doing that shrinks the boundary permanently.</p>

<h2>Controls that become code</h2>
<p>Four obligations translate directly into engineering work:</p>
<ul>
<li><strong>Access control, meaning minimum necessary.</strong> Not "authenticated users can read patients" but "this role, for these patients, for this reason". Role-per-job-function is usually too coarse; the access decision often needs the treatment relationship as an input.</li>
<li><strong>Audit logging that answers who saw what, when.</strong> Read access, not just writes. This is the requirement most often missed, because ordinary application logging records changes and HIPAA cares about views. Retrofitting read-audit into a mature system is expensive.</li>
<li><strong>Encryption in transit and at rest,</strong> with key management you can describe. Addressable rather than strictly required in the text, but in practice the alternative is documenting why you chose not to, which nobody wants to write.</li>
<li><strong>Integrity and disposal.</strong> Being able to show records were not improperly altered, and that data is actually destroyed when retention ends — including in backups, which is the part that gets forgotten.</li>
</ul>

<h2>Business associate agreements are an architecture constraint</h2>
<p>Any vendor that touches PHI on your behalf needs a business associate agreement. That includes the obvious infrastructure providers and also the ones teams forget: error tracking, log aggregation, analytics, email delivery, customer support tooling, and increasingly whichever API is behind an AI feature.</p>
<p>This constrains design in a way worth knowing before you build. A stack trace containing a patient identifier, shipped to a monitoring service without a BAA, is a disclosure. Scrubbing at the edge is not optional, and it is much easier to build in than to add.</p>

<h2>The failure mode: compliance as a phase</h2>
<p>The pattern that produces the worst outcomes is treating HIPAA as a gate before launch. A team builds the product, a review lands weeks out, and the findings are structural — PHI in a search index, no read-audit, a third-party integration with no agreement in place.</p>
<p>Those are not fixes. They are redesigns, discovered at the moment there is least time. The cheap version of this work is a boundary decision in the first architecture conversation and a scrubbing layer written in the first sprint.</p>

<h2>Where we would push back</h2>
<p>If the product does not need identifiable health data to deliver its value, do not collect it. The cheapest compliance posture is a smaller footprint, and teams routinely collect date of birth and full address out of habit rather than requirement.</p>
<p>We would also push back on treating HIPAA as the whole obligation. State law can be stricter, particularly around mental health, reproductive and substance-use records; consumer privacy law may apply to the same data on a different basis. A design that satisfies only the federal rule can still be non-compliant.</p>

<h2>What we do</h2>
<p>We build to these requirements and support clients through their own audits. We hold no certification ourselves, and as above, none exists to hold. What we bring is the boundary conversation early, read-audit and scrubbing built in from the start, and a written record of the decisions — because when an assessor asks why something was done a particular way, the answer needs to have been written down at the time.</p>
<h2>Breach notification sets a clock you must be able to meet</h2>
<p>The obligation people plan for is prevention. The one that catches teams out is what happens afterwards: when protected information is exposed, there are notification duties on a defined timetable, and meeting them requires knowing precisely whose data was involved.</p>
<p>That is a logging requirement disguised as a legal one. If your audit trail cannot reconstruct which records a compromised account accessed, you cannot scope the disclosure, and the conservative answer becomes notifying everyone. The difference between a precise trail and a vague one is the difference between contacting two hundred people and contacting the whole database.</p>
<p>Build for that question specifically. Read-level audit, retained long enough to cover a breach discovered months later, queryable by account and by record rather than only by timestamp. Then test it: take a random account and ask what it accessed last quarter. If nobody can answer within a day, the trail will not hold up when it matters.</p>

<p>More on the surrounding work in <a href="/healthcare">healthcare</a> and <a href="/security-engineering">security engineering</a>.</p>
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
