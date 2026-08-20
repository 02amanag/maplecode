/**
 * Adds two sections to each service page and one honest-limits slab, so the
 * nine service pages stop sharing a single four-beat architecture.
 *
 * Every page had exactly: prose -> six items -> prose+bullets -> faq. The copy
 * was fine; the shape was the problem (docs/BRAND-UI-REVAMP.md §2.4).
 *
 * Idempotent: re-running replaces the sections it owns, matched by heading.
 *
 *   node scripts/content-services.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIR = new URL("../src/content/pages/", import.meta.url).pathname;

const section = (heading, { paragraphs = [], bullets = [], items } = {}) => ({
  kind: "generic",
  heading,
  paragraphs,
  bullets,
  images: [],
  ...(items ? { items } : {}),
});

/** heading -> ordered steps; renders on the branch rail */
const runs = (items) => section("How an engagement runs", { items });
/** heading -> key/value facts; renders as a spec sheet */
const left = (items) => section("What you are left with", { items });
/** heading -> the page's one dark slab */
const limits = (paragraphs) => section("When not to hire us", { paragraphs });

const CONTENT = {
  "ai-engineering": [
    runs([
      { title: "Write down what correct means", text: "Two weeks, usually. We build the evaluation set with the people who will judge the answers, from real inputs rather than invented ones. Nothing else starts until this exists." },
      { title: "Get the retrieval right first", text: "Most quality problems are retrieval problems wearing a model costume. Chunking, ranking and permissions are tuned against the evaluation set before anyone touches a prompt." },
      { title: "Put it in front of ten real users", text: "A closed pilot with logging on everything. The failures that matter are the ones nobody predicted, and they only appear when the questions stop being ours." },
      { title: "Harden the cost and the traces", text: "Caching, model routing and a cost line per feature. Every answer traceable back to the documents that produced it, because you will need that on the day it is wrong." },
      { title: "Hand over the evaluation set", text: "The harness is the asset. Your team should be able to change a prompt, run the suite and know whether they made it better — without us in the room." },
    ]),
    left([
      { title: "Evaluation harness", text: "A graded set that runs in CI, with the scoring rules written down and argued over." },
      { title: "Cost model", text: "Spend per feature and per thousand requests, with the levers that move it identified." },
      { title: "Traces", text: "Every response linked to its retrieved context, retained long enough to investigate a complaint." },
      { title: "Runbook", text: "What to do when quality drops, the provider degrades, or a model version is deprecated." },
    ]),
    limits([
      "If the honest answer to your problem is a database query, a report, or three lines of business logic, we will tell you that in the first call and not send an invoice.",
      "We also turn down work where nobody on your side can say what a correct answer looks like. Without that, an AI system cannot be evaluated, only demonstrated — and demonstrations are not something we are willing to charge for.",
    ]),
  ],

  "cloud-modernization": [
    runs([
      { title: "Inventory what is actually running", text: "Not the architecture diagram — the running processes, the cron jobs on somebody's VM, the database nobody claims. Two to three weeks, and it usually surprises everyone." },
      { title: "Sort by what a move would buy", text: "Each workload gets a decision: move as-is, re-platform, rebuild, or leave alone. The last one is a real option and we use it more than clients expect." },
      { title: "Move the least important thing first", text: "The first cutover is a rehearsal for the ones that matter. We pick something real but survivable, and we practise the rollback before we practise the migration." },
      { title: "Cut over in slices, with a way back", text: "Traffic shifted gradually, old path kept warm until the new one has proven itself under a full business cycle including month-end." },
      { title: "Attribute the bill", text: "Cost per service, mapped to the team that owns it. Without that, cloud spend becomes a single unexplainable number that only ever goes up." },
    ]),
    left([
      { title: "Landing zone", text: "Accounts, networking, identity and guardrails as code you can read and change." },
      { title: "Cutover runbooks", text: "Step by step, with the rollback path written first and rehearsed at least once." },
      { title: "Cost attribution", text: "Tagging enforced at deploy time, and a dashboard that answers who spent what." },
      { title: "Decision record", text: "Why each workload was moved, re-platformed or left alone — so the next team does not re-litigate it." },
    ]),
    limits([
      "If your workload is stable, cheap to run and nobody is waiting on it, moving it to the cloud is a cost with no return. We will say so, and the assessment that told you is a fine place for the engagement to end.",
      "We are also the wrong firm for a migration whose deadline is fixed by a contract expiry six weeks away. That work needs a lift-and-shift crew and a lot of hands, not a small team asking what should be rebuilt.",
    ]),
  ],

  "custom-software-development": [
    runs([
      { title: "Narrow it to one outcome", text: "A discovery of two to four weeks that ends with a written plan, a shape, and a number — not a proposal deck. If the plan says the project should not happen, that is a result worth paying for." },
      { title: "Ship something real in week three", text: "Thin and unglamorous, but deployed, in your infrastructure, exercised by someone who is not us. Everything after that is an argument about priority rather than about whether it works." },
      { title: "Cycle in public", text: "Weekly, against real data. Your engineers review our pull requests from the first one, which is how the knowledge moves across rather than being handed over at the end." },
      { title: "Harden before feature-freeze", text: "Load, failure modes, the boring operational work. Done while there is still budget to fix what it finds, not in the last fortnight." },
      { title: "Leave", text: "A handover week where your team runs a change end to end while we watch. If they cannot, the engagement is not finished, regardless of the scope document." },
    ]),
    left([
      { title: "Running system", text: "In your accounts, in your repositories, deployable by your team from a clean machine." },
      { title: "Test suite", text: "Fast enough that people actually run it, covering the failures that would cost you money." },
      { title: "Decision records", text: "The why behind the architecture, including the options rejected and the reason." },
      { title: "Handover week", text: "Your engineers ship a real change with us in the room, before the engagement closes." },
    ]),
    limits([
      "We are a poor fit for staff augmentation by the seat. If what you need is four bodies who will take tickets from your backlog and not ask why, there are firms who do that well and cheaply, and we are not one of them.",
      "We also decline projects where the scope is fixed, the date is fixed, and the budget is fixed. Something has to be able to move, or the only variable left is quality, and it will move without anyone deciding to.",
    ]),
  ],

  "data-platforms": [
    runs([
      { title: "Find out what people already distrust", text: "We start with the numbers people quietly recalculate in spreadsheets. Those are the definitions that are broken, and they tell you more than any tooling audit." },
      { title: "Agree definitions in writing", text: "Revenue, active user, churn. The argument is the work; the SQL that follows is the easy part. Definitions live in the repository, versioned, with an owner's name on them." },
      { title: "Build one pipeline properly", text: "Tested, monitored, documented lineage, end to end from source to a dashboard someone will use on Monday. One good pipeline is a template; six half-built ones are a liability." },
      { title: "Turn on the alarms", text: "Freshness, row counts, distribution shifts. Alerts that reach a person who can act, rather than a channel nobody reads." },
      { title: "Hand over the definitions, not just the code", text: "The team that owns the business question owns the model. We leave when they can change a definition and see it flow through without asking us." },
    ]),
    left([
      { title: "Modelled warehouse", text: "Layers that are documented, tested on every load, and readable by an analyst." },
      { title: "Definition catalogue", text: "Metrics with owners, in version control, matching what the dashboards actually compute." },
      { title: "Lineage", text: "Source system through to chart, so a wrong number can be traced in minutes rather than days." },
      { title: "Cost ceiling", text: "Warehouse spend understood per model, with the expensive queries identified and capped." },
    ]),
    limits([
      "If three people need a weekly number, you do not need a data platform. You need a scheduled query and somewhere to put the result. We will happily set that up and then get out of the way.",
      "And if the disagreement in your organisation is about what the numbers mean politically rather than technically, no pipeline will settle it. That work needs a decision from someone with the authority to make it — before the engineering starts, not after.",
    ]),
  ],

  "it-outsourcing": [
    runs([
      { title: "Read before writing", text: "The first week is spent in your codebase and your incident history, not in planning meetings. We come back with what we think is fragile, and you tell us which parts we have wrong." },
      { title: "Ship one small change", text: "A real change through your full process — review, deploy, verify. It surfaces every undocumented step in the pipeline while the stakes are still low." },
      { title: "Take a slice of ownership", text: "One service, one workflow, one area. Named people, on-call if that is part of the role, accountable in your standups rather than reporting in parallel." },
      { title: "Write down what we learn", text: "Decision records and runbooks go in your repository as we go. The knowledge we accumulate has to be recoverable when we are gone, or we have made you more dependent, not less." },
      { title: "Agree the exit before you need it", text: "Notice period, handover scope and a named receiver, settled at the start. An exit clause negotiated during a dispute is worth nothing." },
    ]),
    left([
      { title: "Named engineers", text: "The same people throughout, not a pool. Continuity is most of the value of this arrangement." },
      { title: "Your accounts", text: "Your repositories, your infrastructure, your credentials. Nothing important lives with us." },
      { title: "Written context", text: "Runbooks and decision records committed to your repository as the work happens." },
      { title: "An exit", text: "Agreed notice and handover, defined on day one, exercisable without a negotiation." },
    ]),
    limits([
      "If you need twenty engineers next month, we cannot help. We are a small senior team with no bench, which is exactly why context transfers quickly — and also why we cannot scale into a body shop for you.",
      "We also do not take work where our engineers would be barred from talking to the people who use the software. Second-hand requirements are how teams build the wrong thing very efficiently.",
    ]),
  ],

  "managed-it-services": [
    runs([
      { title: "Take inventory of the pain", text: "Six months of tickets and incidents, sorted by what actually recurs. The top five causes are usually responsible for most of the volume, and most of them are fixable." },
      { title: "Stabilise before optimising", text: "Alerting that works, runbooks for the top failure modes, an on-call rota that a human can sustain. Nothing clever until the basics stop waking people up." },
      { title: "Fix causes on a standing budget", text: "A fixed share of capacity goes to prevention every month. Without it, support contracts settle into a comfortable equilibrium where the vendor is paid for the problem to continue." },
      { title: "Review incidents in writing", text: "Shared, blameless, focused on cause. An incident that produces no written change to the system was a cost with no return." },
      { title: "Report on what improved", text: "Ticket volume by cause, time to restore, and what changed. If the trend is flat after two quarters, that is a conversation, not a renewal." },
    ]),
    left([
      { title: "Current runbooks", text: "In your repository, updated as part of the work, usable by someone who is not us." },
      { title: "Working alerting", text: "Tuned to reach a person who can act, with the noisy alerts deleted rather than muted." },
      { title: "Incident record", text: "Written reviews with causes and follow-up actions that have owners and dates." },
      { title: "A declining ticket trend", text: "Or an explanation of why it is not declining, which is the more useful conversation." },
    ]),
    limits([
      "We do not price support by ticket volume or by headcount. Both quietly pay us for your problems to persist, and we would rather not have that incentive in the room.",
      "If what you want is a rota of hands to restart things and close tickets without touching root causes, another provider will do it cheaper. We are only useful where we are allowed to fix what keeps breaking.",
    ]),
  ],

  "product-design": [
    runs([
      { title: "Watch the work happen", text: "Sitting with the people who use the thing, in their environment, doing their real tasks. An hour of that reliably beats a month of stakeholder workshops." },
      { title: "Map the actual workflow", text: "Including the spreadsheet on the side and the message to a colleague that the software forced them into. Those workarounds are the requirements nobody wrote down." },
      { title: "Prototype the hard screen first", text: "Not the dashboard — the dense, awkward one where the real work happens. If that screen works, the rest of the product follows; if it does not, nothing else matters." },
      { title: "Test with eight people", text: "Enough to find the problems that matter, few enough to run in a week. Sessions recorded, findings written as changes rather than as observations." },
      { title: "Hand over as components", text: "Design and implementation together, states included, so the build does not quietly diverge from the design in the first sprint." },
    ]),
    left([
      { title: "Component library", text: "Design and code in step, with every interactive state specified: focus, hover, disabled, error, empty, loading." },
      { title: "Research record", text: "What was tested, with whom, what failed, and what changed as a result." },
      { title: "Accessibility evidence", text: "WCAG 2.2 AA checks with keyboard and screen-reader passes, recorded rather than asserted." },
      { title: "Written copy", text: "Real words in the interface, not placeholder text hiding an unresolved question." },
    ]),
    limits([
      "If you want a visual refresh of screens whose underlying workflow is broken, we will decline. Restyling a bad process makes it faster to encounter the same dead end.",
      "We also do not run design as a phase that finishes before engineering starts. If the two are contractually separated, the design will be renegotiated by implementation reality anyway — better to have the designer in the room when that happens.",
    ]),
  ],

  "quality-engineering": [
    runs([
      { title: "Cost the failures", text: "Which defects have actually hurt you, and how much. A test strategy that is not derived from that is decoration, and it will be the first thing cut under pressure." },
      { title: "Fix the feedback loop", text: "Before adding a single test, we get the existing suite fast and honest. A slow, flaky pipeline teaches a team to ignore red builds, which is worse than having no suite." },
      { title: "Test at the cheapest level that works", text: "Most assertions belong under the UI. Browser tests are reserved for the handful of journeys where the integration itself is the risk." },
      { title: "Rehearse the bad release", text: "Deploy something broken on purpose, in a controlled window, and measure how long detection and rollback actually take. Almost nobody knows this number before they measure it." },
      { title: "Give the suite an owner", text: "Flake rate tracked, quarantine rules agreed, and a named person responsible. Unowned test suites rot faster than the code they cover." },
    ]),
    left([
      { title: "Fast core suite", text: "Commit to feedback in under ten minutes, or a written plan for how it gets there." },
      { title: "Flake budget", text: "A tracked rate, a quarantine process, and an owner — not a folder of skipped tests." },
      { title: "Rollback evidence", text: "A measured time to detect and reverse, from a rehearsal rather than an assumption." },
      { title: "Test strategy", text: "One page: what is tested where, what is deliberately not tested, and why." },
    ]),
    limits([
      "We will not write you a large regression suite for a product whose direction is still changing weekly. Those tests will be deleted within a quarter, and you will have paid for the privilege.",
      "And if your build takes an hour and nobody trusts it, hiring us to add coverage is the wrong order. Fix the loop first — that is often a week of unglamorous work and it changes everything downstream.",
    ]),
  ],

  "security-engineering": [
    runs([
      { title: "Model the threat, name the attacker", text: "Who would come for this, what they would want, and which paths are open to them. A threat model with no named adversary produces a checklist, and checklists find generic problems." },
      { title: "Look at the paths that matter", text: "Authentication, authorisation boundaries, data at rest and the third parties you have quietly trusted. Depth on the real paths beats breadth across everything." },
      { title: "Put findings in the normal backlog", text: "With owners, severity and dates, alongside feature work. A separate security backlog is a backlog that does not get done." },
      { title: "Build the controls into delivery", text: "Secrets management, dependency policy and least-privilege access enforced by the pipeline rather than by a policy document nobody reads." },
      { title: "Rehearse the incident", text: "A tabletop at minimum, annually. The first time you find out your response plan does not work should not be during an actual breach." },
    ]),
    left([
      { title: "Living threat model", text: "Kept next to the architecture and updated when the architecture changes, not filed once." },
      { title: "Triaged findings", text: "In your tracker, with owners and dates, and a severity scale your team agreed to." },
      { title: "Pipeline controls", text: "Secrets, dependencies and permissions enforced automatically at deploy time." },
      { title: "Response plan", text: "Written, with contacts, and rehearsed at least once so you know where it breaks." },
    ]),
    limits([
      "Maplecode holds no security certifications. If your procurement requires an ISO 27001 or SOC 2 certificate from your supplier, we cannot satisfy that, and no amount of good engineering changes it.",
      "We can help you build toward your own certification, and we will not pretend a penetration test report is the same thing as a secure system. If someone has sold you that, it is worth a second opinion.",
    ]),
  ],
};

const OWNED = ["How an engagement runs", "What you are left with", "When not to hire us"];

let touched = 0;
for (const [slug, additions] of Object.entries(CONTENT)) {
  const file = join(DIR, `${slug}.json`);
  const page = JSON.parse(readFileSync(file, "utf8"));

  // drop anything a previous run added, then rebuild the order
  const base = page.sections.filter((s) => !OWNED.includes(s.heading));
  const faqAt = base.findIndex((s) => s.kind === "faq");
  const tail = faqAt > -1 ? base.splice(faqAt) : [];

  // runs + left go after the "what we build" items; the slab sits before the FAQ
  const [runsSection, leftSection, limitsSection] = additions;
  page.sections = [...base.slice(0, 2), runsSection, leftSection, ...base.slice(2), limitsSection, ...tail];

  writeFileSync(file, JSON.stringify(page, null, 2) + "\n");
  touched++;
}

console.log(`service pages restructured: ${touched}`);
