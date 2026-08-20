/**
 * Technology pages get a section the others do not have: a plain statement of
 * when we would choose this technology and when we would not. Vendor-neutral
 * honesty is the point — a technology page that only advocates is an
 * advertisement, and reads like one.
 *
 * Idempotent — re-running replaces the sections it owns, matched by heading.
 *
 *   node scripts/content-technologies.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIR = new URL("../src/content/pages/", import.meta.url).pathname;

const choose = (items) => ({
  kind: "generic",
  heading: "When we reach for it, and when we do not",
  paragraphs: [],
  bullets: [],
  images: [],
  items,
});

const facts = (items) => ({
  kind: "generic",
  heading: "Ground rules we work to",
  paragraphs: [],
  bullets: [],
  images: [],
  items,
});

const CONTENT = {
  "amazon-web-services": [
    choose([
      { title: "Reach for it", text: "When you need managed data services, broad regional coverage, or the deepest hiring pool of any cloud. The operational maturity of the core services is genuinely hard to match elsewhere." },
      { title: "Reach for it", text: "When compliance requires specific regional data residency and audit artefacts that already exist rather than ones a provider promises to produce." },
      { title: "Do not", text: "For a single small service with predictable load. A container on a boring host costs less and needs less of your attention than the equivalent on AWS." },
      { title: "Do not", text: "When nobody on the team will own the account structure. Unowned AWS estates accumulate cost and permissions faster than anything else in software." },
    ]),
    facts([
      { title: "Infrastructure as code", text: "No console clicking in anything above a scratch account. If it is not in the repository, it does not exist." },
      { title: "Least privilege by default", text: "Roles scoped per workload. Wildcard permissions are a finding, not a shortcut." },
      { title: "Tagged at deploy", text: "Cost attribution enforced by the pipeline, because tagging policies applied afterwards never hold." },
      { title: "One landing zone", text: "Accounts, networking and guardrails established before workloads land, not retrofitted around them." },
    ]),
  ],

  "dotnet-engineering": [
    choose([
      { title: "Reach for it", text: "When the team already knows C#, the domain is transactional, and you want a fast, well-typed platform with a first-class story on both Windows and Linux." },
      { title: "Reach for it", text: "When you are on Azure and want the shortest path between application code and managed services." },
      { title: "Do not", text: "To rewrite a working .NET Framework application with no other reason. Support costs and hosting constraints are reasons; version numbers are not." },
      { title: "Do not", text: "For data science and ML work. The libraries and the practitioners are in Python, and fighting that costs more than the consistency is worth." },
    ]),
    facts([
      { title: "Migrate by slice", text: "Framework to modern .NET one component at a time, behind a routing layer, never as a single cutover." },
      { title: "Async all the way", text: "Mixed sync-over-async is the most common cause of thread starvation we find in inherited codebases." },
      { title: "Queries you can see", text: "EF Core usage reviewed against generated SQL. ORM convenience is not worth an unbounded query in production." },
      { title: "Configuration outside the binary", text: "Environment-specific settings injected, never compiled in, so the same artefact can be promoted." },
    ]),
  ],

  "java-engineering": [
    choose([
      { title: "Reach for it", text: "When the system has to run for a decade, the team turns over, and you need a language whose long-term support and tooling are not in question." },
      { title: "Reach for it", text: "For high-throughput batch and integration work, where the JVM's profiling and observability tooling is still the best available anywhere." },
      { title: "Do not", text: "For a small service that starts once a request. Startup time and memory floor make it a poor fit for scale-to-zero workloads unless you are set up for native images." },
      { title: "Do not", text: "Because a monolith is old. Age is not a defect. Decompose where the change rate and team boundaries justify it, and leave the rest alone." },
    ]),
    facts([
      { title: "Upgrade before rewriting", text: "Most Java modernisation is a version and framework upgrade, done incrementally, and it is dramatically cheaper than a rewrite." },
      { title: "Measure before tuning", text: "JVM changes are made against a profile from your workload, not from a blog post about someone else's." },
      { title: "Seams before services", text: "Module boundaries proven inside the monolith first. A service extracted along the wrong seam is much harder to undo." },
      { title: "One build", text: "The same build produces the artefact for every environment. Environment-specific builds hide differences until deployment day." },
    ]),
  ],

  "mobile-engineering": [
    choose([
      { title: "Reach for it", text: "When the app is mostly screens, forms and network calls, and one team shipping to both platforms matters more than platform-specific polish." },
      { title: "Reach for it", text: "When you have web React engineers and a small mobile need. The shared mental model is worth real money in delivery speed." },
      { title: "Do not", text: "For anything built around continuous camera, audio processing, or heavy real-time graphics. Write it native and stop fighting the bridge." },
      { title: "Do not", text: "When the product's whole value is a platform-idiomatic experience. Users notice, and the gap costs more to close than the sharing saved." },
    ]),
    facts([
      { title: "Native modules are normal", text: "Expect to write some. A cross-platform project that refuses to touch native code ends up reimplementing the platform badly." },
      { title: "Offline is a design, not a cache", text: "Conflict resolution and queued writes are decided up front. Bolting them on later means rewriting the data layer." },
      { title: "Two release trains", text: "Store review, staged rollout and forced upgrade paths differ per platform. The pipeline accounts for both from the start." },
      { title: "Test on real devices", text: "Low-end Android hardware, not just a simulator on a fast laptop. That is where the performance problems live." },
    ]),
  ],

  "node-engineering": [
    choose([
      { title: "Reach for it", text: "For I/O-heavy services, API layers and anything where one language across the stack genuinely reduces coordination cost." },
      { title: "Reach for it", text: "When shared types between server and client would eliminate a class of integration bugs your team keeps hitting." },
      { title: "Do not", text: "For CPU-bound work. The single-threaded model turns compute into latency for everyone, and no amount of clustering makes that pleasant." },
      { title: "Do not", text: "Where the dependency surface cannot be governed. Node's package ecosystem is a supply-chain surface, and it needs an owner and a policy." },
    ]),
    facts([
      { title: "Pinned and audited", text: "Lockfiles committed, dependency updates reviewed on a schedule, and a policy for what may be added and by whom." },
      { title: "Types at the boundary", text: "Runtime validation on every external input. TypeScript types vanish at runtime; the boundary is where that matters." },
      { title: "Nothing blocking", text: "Heavy work goes to a queue or a worker. A synchronous loop in a request handler degrades every concurrent request." },
      { title: "Strict from the start", text: "Adding types to JavaScript file by file, strict mode on, rather than a permissive configuration that never tightens." },
    ]),
  ],

  "python-engineering": [
    choose([
      { title: "Reach for it", text: "For data work, ML, scientific computing and automation. The library ecosystem is decisive and no other language is close for this work." },
      { title: "Reach for it", text: "When a prototype needs to become a product and the people who wrote it should stay involved in making that happen." },
      { title: "Do not", text: "For latency-critical hot paths. Where microseconds are the requirement, the right answer is a different runtime for that component, not a faster Python." },
      { title: "Do not", text: "Without dependency and environment discipline agreed first. Python's flexibility is exactly what lets a codebase become unbuildable within a year." },
    ]),
    facts([
      { title: "One way to build", text: "A single, documented dependency and environment setup. Ambiguity here is the most common reason a Python project cannot be built by a new joiner." },
      { title: "Types where it counts", text: "Annotations on public interfaces and data boundaries, checked in CI. Not a doctrinal sweep of every function." },
      { title: "Notebooks are drafts", text: "Anything scheduled or depended upon is moved into tested modules. A notebook in production is an incident waiting for a quorum." },
      { title: "Pinned and reproducible", text: "Exact versions, lockfile committed, and a build that produces the same result on a colleague's machine and in CI." },
    ]),
  ],
};

const OWNED = ["When we reach for it, and when we do not", "Ground rules we work to"];

let touched = 0;
for (const [slug, [chooseSection, factsSection]] of Object.entries(CONTENT)) {
  const file = join(DIR, `${slug}.json`);
  const page = JSON.parse(readFileSync(file, "utf8"));

  const base = page.sections.filter((s) => !OWNED.includes(s.heading));
  const faqAt = base.findIndex((s) => s.kind === "faq");
  const tail = faqAt > -1 ? base.splice(faqAt) : [];

  page.sections = [...base.slice(0, 1), chooseSection, ...base.slice(1), factsSection, ...tail];
  writeFileSync(file, JSON.stringify(page, null, 2) + "\n");
  touched++;
}

console.log(`technology pages restructured: ${touched}`);
