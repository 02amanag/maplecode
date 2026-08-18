/**
 * Phase 3b, batch 3 — the six technology pages.
 *
 * These are the pages most likely to become interchangeable filler, because "we write
 * Python" is not information. Each one therefore leads with an opinion about where the
 * ecosystem actually hurts — the thing you only know from having shipped and operated it —
 * and says plainly when it is the wrong choice.
 *
 *   node scripts/rewrite-technologies.mjs
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;

const write = (page) => {
  writeFileSync(
    join(ROOT, "src/content/pages", `${page.slug}.json`),
    `${JSON.stringify(page)}\n`,
  );
  console.log(`  ${page.slug} — ${page.sections.length} sections`);
};

const prose = (heading, paragraphs, bullets = []) => ({
  kind: "generic",
  heading,
  paragraphs,
  bullets,
  images: [],
});
const items = (heading, items) => ({
  kind: "generic",
  heading,
  paragraphs: [],
  bullets: [],
  images: [],
  items,
});
const faq = (faqs) => ({
  kind: "faq",
  heading: "Common questions",
  paragraphs: [],
  bullets: [],
  images: [],
  faqs,
});

const tech = (slug, title, metaTitle, description, lead, s1, s2, s3, faqs) =>
  write({
    slug,
    type: "technology",
    title,
    metaTitle,
    description,
    hero: { eyebrow: "Technologies", title, lead: [lead] },
    sections: [s1, s2, s3, faq(faqs)],
  });

/* ---------------------------------- Python ---------------------------------- */

tech(
  "python-development-services",
  "Python",
  "Python Development Services | Maplecode",
  "Python for data platforms, ML systems and services — with honest handling of packaging, concurrency limits and the type discipline a growing codebase needs.",
  "Python is the easiest language to get a prototype working in and one of the easier ones to end up with an unmaintainable system in. The gap between those two outcomes is mostly discipline that the language does not enforce for you.",
  prose("Where Python codebases go wrong", [
    "The failure pattern is consistent. A script becomes a service, the service grows, and because nothing forced module boundaries or type annotations, everything imports everything. Two years later a change to one function has effects nobody can predict, and the test suite is slow enough that people stop running it locally.",
    "None of that is inherent to Python. It follows from the language being permissive enough that structure has to be a deliberate choice. We treat type annotations, enforced module boundaries and a fast test suite as non-negotiable from the first week — they cost very little then and are close to unaffordable to retrofit later.",
  ]),
  items("What we build with it", [
    {
      title: "Data pipelines",
      text: "Batch and streaming processing with Airflow, dbt or Dagster, built so a failed run can be replayed without duplicating output.",
    },
    {
      title: "ML training and serving",
      text: "Training pipelines and inference services where the model is the easy part and reproducibility is the hard one.",
    },
    {
      title: "Backend APIs",
      text: "FastAPI or Django services, with async used where it genuinely helps rather than everywhere on principle.",
    },
    {
      title: "Integration and automation",
      text: "The connective work between systems that would otherwise be a spreadsheet and somebody's Tuesday afternoon.",
    },
    {
      title: "Scientific and numerical work",
      text: "NumPy, pandas and Polars workloads, including the point at which pandas stops being the right tool.",
    },
    {
      title: "Rescuing prototypes",
      text: "Taking a notebook or script that became load-bearing and turning it into something that can be operated.",
    },
  ]),
  prose(
    "The two things that reliably bite",
    [
      "Packaging and environments cause more lost days than any language feature. We pin dependencies with a lockfile, build container images that install from it, and treat a build that cannot be reproduced as broken. Requirements files with loose bounds are how a service that worked in March fails in April with no code change.",
      "Concurrency is the other. The global interpreter lock means threads do not help CPU-bound work, and asyncio only helps if the whole call path is non-blocking — one synchronous database driver in an async handler serialises everything. We choose the model per workload and are explicit that CPU-bound work needs processes or another language.",
    ],
    [
      "Locked dependencies and reproducible builds, enforced in CI",
      "Type annotations checked by mypy or pyright in the pipeline",
      "Async used where the whole path is non-blocking, processes for CPU-bound work",
      "A test suite fast enough that developers actually run it",
      "Module boundaries enforced, not merely intended",
    ],
  ),
  [
    {
      q: "Is Python fast enough for production?",
      a: "For I/O-bound services, almost always — the time goes to the database and the network, not the interpreter. For CPU-bound hot paths it can be the constraint, and the usual answer is a native extension or moving that component rather than rewriting everything. We would profile before assuming either.",
    },
    {
      q: "Django or FastAPI?",
      a: "Django when you want the admin, ORM, auth and conventions and are building something CRUD-shaped — it saves months. FastAPI for API-first services where you want async and explicit schemas. Choosing FastAPI then rebuilding Django's features one by one is a common and expensive mistake.",
    },
    {
      q: "When should we not use Python?",
      a: "Hard latency requirements, heavy CPU-bound computation, or a team already fluent in something suitable. Also anywhere the deployment target makes the runtime awkward. Python being pleasant to write is not a reason to fight the environment.",
    },
    {
      q: "Can you take over an existing Python codebase?",
      a: "Yes, and it is common work. The first step is making it testable and typed enough to change safely, which usually means adding annotations at the boundaries and characterisation tests around behaviour nobody documented. That is unglamorous and it is what makes everything afterwards possible.",
    },
  ],
);

/* ----------------------------------- Java ----------------------------------- */

tech(
  "java-development-services",
  "Java",
  "Java Development Services | Maplecode",
  "Java for long-lived enterprise systems — Spring services, JVM tuning, and the incremental modernisation of codebases that have been running for a decade or more.",
  "Java's reputation for verbosity is mostly out of date, and its actual advantage is unfashionable: code written a decade ago still compiles, still runs, and can still be understood by someone who joined last month.",
  prose("The language most enterprise systems will still be running in", [
    "Java gets chosen for systems expected to last, and the ecosystem has earned that. Backwards compatibility is taken seriously, the tooling around profiling and diagnostics is genuinely excellent, and the operational behaviour of the JVM is better understood than almost any other runtime.",
    "The cost is accumulated weight. Long-lived Java systems collect framework generations — a Spring XML layer under a Spring Boot layer, two logging frameworks, a homegrown abstraction over an ORM. Modernising means peeling those back in an order that keeps the system shippable, not rewriting on a green field.",
  ]),
  items("What we build with it", [
    {
      title: "Spring Boot services",
      text: "Backend services and APIs, structured so the framework stays replaceable rather than becoming the architecture.",
    },
    {
      title: "Enterprise integration",
      text: "Messaging and integration work with Kafka, JMS or an existing bus, including the transactional edge cases.",
    },
    {
      title: "Version and framework migration",
      text: "Moving off end-of-life JDKs and framework generations incrementally, keeping the system releasable throughout.",
    },
    {
      title: "Performance and JVM tuning",
      text: "Diagnosing latency and memory problems with profilers and flight recorder rather than by changing flags hopefully.",
    },
    {
      title: "Monolith decomposition",
      text: "Extracting services along real boundaries, when there is a reason beyond the architecture diagram looking better.",
    },
    {
      title: "Batch processing",
      text: "Scheduled and high-volume batch work where restartability matters more than throughput.",
    },
  ]),
  prose(
    "Modernising without a rewrite",
    [
      "The instinct with an old Java codebase is to rebuild it on the current stack. That programme is usually longer than estimated, and it competes with feature work for years while delivering nothing until the end. The alternative is less satisfying and much more likely to finish.",
      "Upgrade the JDK first, since recent versions are faster and the compatibility work is bounded and testable. Then add tests around the behaviour you are about to touch. Then replace framework layers one at a time, shipping after each. Every step leaves a working system, which means the programme can be paused without leaving you halfway.",
    ],
    [
      "JDK upgrade before restructuring — bounded work, immediate benefit",
      "Characterisation tests before changing undocumented behaviour",
      "One framework generation removed at a time, shipping in between",
      "Profiling before optimising; JVM flags changed with evidence",
      "Build modernised early, because a slow build blocks everything else",
    ],
  ),
  [
    {
      q: "We are on an old JDK. Is upgrading risky?",
      a: "Less than most teams expect, and the risk is concentrated in known places — removed internal APIs, reflection, older bytecode manipulation libraries. It is testable work with a clear finish line, and each step brings real performance improvement. Staying put is the option that accumulates risk.",
    },
    {
      q: "Should we break our monolith into microservices?",
      a: "Only for a specific reason: independent scaling, independent deployment cadence, or team boundaries that genuinely conflict inside one codebase. A distributed system is harder to operate and debug. A well-structured monolith with clear internal modules beats a poorly-bounded set of services comfortably.",
    },
    {
      q: "Java or Kotlin for new work?",
      a: "Either, and it matters less than the ecosystem choice. Kotlin is more concise with better null handling; Java is more universally known, which affects hiring and handover. Mixing them in one codebase is fine. We would follow your team's existing fluency rather than impose a preference.",
    },
    {
      q: "Can you diagnose a performance problem in a system you did not build?",
      a: "Yes, and the JVM is unusually good for this — flight recorder and async-profiler show where time and allocation actually go. Most such engagements find the problem somewhere nobody suspected, which is precisely why measuring beats reasoning about it.",
    },
  ],
);

/* ----------------------------------- .NET ----------------------------------- */

tech(
  ".net-development-services",
  ".NET",
  ".NET Development Services | Maplecode",
  "Modern .NET for enterprise services, plus migration off .NET Framework — including the honest assessment of which legacy applications are worth moving.",
  "Modern .NET is a genuinely strong platform that many people still judge by .NET Framework and Windows-only deployment. The interesting question is usually not whether to use it, but what to do with the Framework applications you already have.",
  prose("Two different technologies with a shared name", [
    "The gap between .NET Framework 4.x and current .NET is wide enough that they are effectively different platforms. Cross-platform deployment, substantially better performance, and a container story that works are all on one side of that line. Plenty of business-critical applications sit on the other.",
    "That is where the real decisions are. Migration is not uniform: an ASP.NET MVC application with clean separation may move in weeks, while one built on Web Forms, WCF or a Windows-specific dependency is closer to a rewrite. We assess per application and expect to recommend leaving some where they are.",
  ]),
  items("What we build with it", [
    {
      title: "ASP.NET Core services",
      text: "APIs and backend services on current .NET, with minimal APIs or controllers depending on what the team will maintain.",
    },
    {
      title: ".NET Framework migration",
      text: "Assessment and incremental migration to modern .NET, application by application, with an honest recommendation on each.",
    },
    {
      title: "Azure-native systems",
      text: "Services built for Azure where that is your platform, without assuming it is the only sensible target.",
    },
    {
      title: "Enterprise integration",
      text: "Connecting .NET services to line-of-business systems, including replacing WCF endpoints without breaking callers.",
    },
    {
      title: "Entity Framework and data access",
      text: "Data layers where query behaviour is understood rather than emergent, and N+1 problems are caught before production.",
    },
    {
      title: "Windows service modernisation",
      text: "Moving scheduled and background work into hosted services and containers with real observability.",
    },
  ]),
  prose(
    "How we approach a Framework migration",
    [
      "Start by dividing the estate. Some applications have real remaining life and clear architecture — those move. Some are stable, barely changed and cheap to run, where migration is cost without benefit. Some should be retired, and discovering that is the most valuable outcome an assessment can produce.",
      "For the ones that move, the strangler pattern does the work: put the new application in front, route one path at a time, keep both running until the old one has nothing left. It is slower than a rewrite on paper and it has the advantage of being reversible at every step.",
    ],
    [
      "Per-application assessment before any migration commitment",
      "Explicit recommendation to leave alone or retire, where that is the honest answer",
      "Strangler routing so each increment is shippable and reversible",
      "Tests around existing behaviour before it moves",
      "WCF replaced with an interface contract callers can adopt gradually",
    ],
  ),
  [
    {
      q: "Does .NET still mean Windows-only?",
      a: "No. Current .NET runs on Linux and in containers, and Linux is now a normal production target. Windows dependencies come from what an application uses — certain Framework libraries, COM interop, Windows authentication — not from the platform itself.",
    },
    {
      q: "How long does migrating off .NET Framework take?",
      a: "Weeks for a well-separated ASP.NET MVC application; substantially longer where Web Forms, WCF or Windows-specific dependencies are involved, because those are rewrites of a layer rather than upgrades. An assessment gives you a per-application answer, which is the only kind worth planning against.",
    },
    {
      q: "Is Blazor ready for production?",
      a: "For internal line-of-business applications where you want to stay in C#, yes. For public-facing experiences with demanding interaction and payload requirements, the JavaScript ecosystem still has more mature answers. Choose it because your team is stronger in C# than in TypeScript, not because it avoids JavaScript on principle.",
    },
    {
      q: "Can you work with our existing Azure setup?",
      a: "Yes, and we would work within it rather than proposing a rebuild. Where the configuration has grown organically we will point out what is costing you money or creating risk, and leave the decision to you.",
    },
  ],
);

/* ---------------------------------- Node.js --------------------------------- */

tech(
  "node-js-development-services",
  "Node.js & TypeScript",
  "Node.js and TypeScript Development | Maplecode",
  "Node services and TypeScript across the stack — with attention to the dependency surface, the single-threaded model, and shared types that actually stay in sync.",
  "Node's strongest argument is one language across client and server, which removes a whole class of duplicated model definitions. Its most underrated cost is that a modest application pulls in several hundred packages nobody has read.",
  prose("The dependency surface is the real risk", [
    "A Node project's supply chain is its largest attack surface and its most common source of unexpected breakage. Install a handful of direct dependencies and the tree runs to hundreds of transitive packages, some unmaintained, some with a single maintainer, any of which can change behaviour in a patch release.",
    "We treat that as an engineering constraint rather than an inevitability. Fewer dependencies, chosen deliberately, with a lockfile that is actually committed and automated auditing in the pipeline. Where a small utility package can be replaced by twenty lines we control, that is usually the better trade.",
  ]),
  items("What we build with it", [
    {
      title: "Backend services and APIs",
      text: "HTTP and GraphQL services in TypeScript, structured so the framework is a detail rather than the architecture.",
    },
    {
      title: "Full-stack applications",
      text: "Next.js or Remix applications where server rendering is chosen for a reason, not by default.",
    },
    {
      title: "Shared types across the stack",
      text: "Contracts defined once and enforced at both ends, so a breaking change fails the build rather than a user's request.",
    },
    {
      title: "Real-time features",
      text: "WebSocket and event-driven work, where Node's model genuinely fits the problem.",
    },
    {
      title: "Integration and BFF layers",
      text: "Aggregating several backends behind one interface shaped for the client rather than for the org chart.",
    },
    {
      title: "Adding types to JavaScript",
      text: "Incremental TypeScript adoption in an existing codebase, boundaries first, without a big-bang conversion.",
    },
  ]),
  prose(
    "Single-threaded is a design constraint",
    [
      "One event loop per process handles concurrent I/O extremely well and CPU-bound work extremely badly. A synchronous JSON parse of a large payload, an expensive template render or an image operation blocks every other request in that process — and the symptom is unrelated endpoints getting slow, which sends people looking in the wrong place.",
      "So CPU-bound work goes to worker threads, a queue, or a different service. We also set explicit timeouts on outbound calls, because a hung upstream with no timeout exhausts the loop and turns one slow dependency into a total outage.",
    ],
    [
      "Direct dependencies minimised and reviewed; lockfile committed",
      "Automated vulnerability auditing in the pipeline, not quarterly",
      "TypeScript strict mode from the start; `any` treated as a defect",
      "CPU-bound work moved off the event loop deliberately",
      "Explicit timeouts on every outbound call",
    ],
  ),
  [
    {
      q: "Is Node.js suitable for enterprise backends?",
      a: "For I/O-bound services, yes, and it is widely used for exactly that. The caveats are real: you need dependency discipline and an answer for CPU-bound work. Where the workload is computational or the team has no JavaScript depth, another runtime will serve you better.",
    },
    {
      q: "Do we need TypeScript, or is JavaScript fine?",
      a: "TypeScript, for anything more than one person will maintain. The value is not catching type errors so much as making refactoring safe — a rename across a typed codebase is a compiler task rather than a careful search. Adoption can be incremental, starting at module boundaries.",
    },
    {
      q: "Which framework should we use?",
      a: "It matters less than keeping it at the edge of your code. Express and Fastify are both fine; Nest suits teams who want opinionated structure. The failure mode is letting framework idioms spread through the domain logic, which makes any future change a rewrite.",
    },
    {
      q: "How do you keep dependencies under control?",
      a: "By treating adding one as a decision. Fewer, better-maintained packages; a check on maintenance status and transitive weight before adoption; automated auditing; and a preference for writing small utilities ourselves rather than importing them. The goal is a tree someone could plausibly review.",
    },
  ],
);

/* -------------------------------- React Native ------------------------------ */

tech(
  "react-native-development-services",
  "React Native",
  "React Native Development Services | Maplecode",
  "Cross-platform mobile with a clear-eyed account of what shares well, what does not, and when two native apps is the cheaper answer.",
  "React Native genuinely shares most of a codebase across iOS and Android. It does not share the parts that tend to consume a mobile project: permissions, background execution, push behaviour, and whatever the platforms changed this year.",
  prose("What actually shares, and what does not", [
    "Business logic, state management, API layers and most screen composition share cleanly, and that is a real saving — typically the majority of the code. The claim that goes wrong is the implication that platform knowledge stops being necessary.",
    "Permissions flows differ. Background execution differs substantially, and Android's behaviour varies by manufacturer. Push notification semantics differ. Deep linking, keyboard handling and list performance at scale all need platform-specific attention. A team without iOS and Android experience will hit these and mistake them for framework problems.",
  ]),
  items("What we build with it", [
    {
      title: "Cross-platform applications",
      text: "Shared codebase with platform-specific work where the platforms genuinely differ, rather than an abstraction over both.",
    },
    {
      title: "Native module work",
      text: "Bridging to platform APIs and SDKs the ecosystem does not cover, written to be maintainable by your team.",
    },
    {
      title: "Offline-capable apps",
      text: "Local persistence and sync with conflict resolution, for apps used in warehouses, vehicles and basements.",
    },
    {
      title: "Performance work",
      text: "Diagnosing list jank, slow startup and memory growth with platform profilers rather than by guesswork.",
    },
    {
      title: "Adding React Native to a native app",
      text: "Brownfield integration, where new screens are shared and the existing native app stays intact.",
    },
    {
      title: "Release and update pipelines",
      text: "Build automation, store submission and over-the-air updates within what the store rules actually permit.",
    },
  ]),
  prose(
    "When we would advise against it",
    [
      "If the application's core value is a demanding platform capability — sustained camera processing, complex gestures, tight hardware integration, heavy graphics — the bridge becomes the constraint and native is the better answer. Same if you have one platform only: React Native's saving is cross-platform, and for a single target it adds a layer for nothing.",
      "It is also the wrong choice if your team is strong in Swift and Kotlin and has no React experience. The framework's cost is not writing it; it is debugging across a JavaScript and native boundary at two in the morning, which is much harder without both skill sets.",
    ],
    [
      "iOS and Android specifics treated as expected work, not surprises",
      "Native modules written to be readable by your team, not by us alone",
      "Performance measured with platform profilers, not framework metrics",
      "Store review constraints understood before shipping an update mechanism",
      "A clear recommendation for native when that is the right call",
    ],
  ),
  [
    {
      q: "React Native or Flutter?",
      a: "Both are credible. React Native if your team knows React and you want shared types with a TypeScript backend. Flutter for more consistent rendering across platforms and a more uniform widget model. Existing team skills should decide it; the frameworks are closer in capability than the debate implies.",
    },
    {
      q: "How much code is genuinely shared?",
      a: "Usually most of it, with platform-specific work concentrated in permissions, background tasks, notifications and a few UI details. We would rather set that expectation than quote a percentage, because it varies enormously with how much the app touches the device.",
    },
    {
      q: "Will performance match a native app?",
      a: "For typical application UI, close enough that users will not notice. For sustained animation, large complex lists or heavy media processing, native retains an advantage. Most performance complaints we investigate turn out to be architectural — over-rendering or unbatched work — rather than the framework's ceiling.",
    },
    {
      q: "Can you add React Native to our existing native app?",
      a: "Yes, and it is often the lower-risk path. New feature areas get built once and shared; the existing native app keeps working. The main cost is build complexity, since you now maintain both toolchains, which is worth knowing before starting.",
    },
  ],
);

/* ------------------------------------ AWS ----------------------------------- */

tech(
  "amazon-web-services",
  "AWS",
  "AWS Engineering Services | Maplecode",
  "AWS architecture, migration and cost control — with the account structure, IAM boundaries and spend discipline that decide whether the platform stays manageable.",
  "Most AWS problems are not technical. They are the compound result of decisions made quickly in the first year — one account, permissive IAM, resources created by hand — which are all far more expensive to fix at year three.",
  prose("The foundations decide everything after", [
    "The choices that matter most get made before anything interesting is built: how accounts are separated, how identity and permissions work, whether infrastructure is defined in code, and whether spend can be attributed to a team. None of them feel urgent early, and all of them are painful to retrofit once workloads depend on them.",
    "A single account holding production and development, with broad IAM policies because narrowing them was slow, is the most common inherited situation. It makes blast radius unbounded, cost attribution guesswork, and least privilege effectively unachievable. Fixing it later means moving live workloads between accounts, which is real work.",
  ]),
  items("What we do", [
    {
      title: "Landing zones and account structure",
      text: "Multi-account organisation with separation by environment and blast radius, and guardrails applied centrally.",
    },
    {
      title: "Migration to AWS",
      text: "Moving workloads in with a rollback path at each step, and an honest view of what should be rearchitected versus lifted.",
    },
    {
      title: "Infrastructure as code",
      text: "Terraform or CDK, with drift detection, so the console is for looking rather than for changing.",
    },
    {
      title: "Cost engineering",
      text: "Attribution by team and service first, then right-sizing, commitment purchases and removal of the spend nobody owns.",
    },
    {
      title: "IAM and security posture",
      text: "Least-privilege roles, boundaries that hold under pressure, and logging that would actually support an investigation.",
    },
    {
      title: "Serverless and container platforms",
      text: "Lambda, ECS or EKS chosen against your operational capacity rather than against a reference architecture.",
    },
  ]),
  prose(
    "Cost is an architecture output",
    [
      "AWS bills grow through architecture, not through pricing. Data transfer between availability zones, NAT gateway traffic, over-provisioned managed databases, and the storage of logs nobody queries typically account for more than any instance decision. Chasing per-instance savings while a cross-zone data path runs continuously is optimising the wrong line.",
      "So we start with attribution. Until spend can be traced to a team and a workload, every optimisation is guesswork and nobody owns the outcome. Tagging and account separation come first; commitment purchases come last, once the shape of steady-state usage is actually known.",
    ],
    [
      "Attribution before optimisation — tags and accounts that make spend ownable",
      "Data transfer and NAT paths reviewed, since they are usually mispriced by accident",
      "Right-sizing from observed usage, not from the original guess",
      "Commitments purchased after steady state is understood, not before",
      "Log retention tiered by whether anyone ever queries it",
    ],
  ),
  [
    {
      q: "Should we lift and shift or rearchitect?",
      a: "Usually lift and shift first, then rearchitect what the bill or the roadmap justifies. Rearchitecting during a migration means two hard problems at once and no clean rollback. Expect the lift-and-shift bill to exceed the data centre it replaced — that is normal, and it is what funds the next step.",
    },
    {
      q: "Lambda, ECS or EKS?",
      a: "By operational capacity as much as by workload. Lambda for event-driven and spiky work with minimal ops. ECS or Fargate for long-running services where you want containers without a control plane to run. EKS when you genuinely need Kubernetes and have someone to operate it — choosing it for portability you never exercise is a common and costly mistake.",
    },
    {
      q: "Can you reduce our AWS bill?",
      a: "Usually, and typically more from architecture than from purchasing. First we make spend attributable, then find the structural costs — cross-zone transfer, idle environments, oversized databases, log retention. We would rather show you what is causing spend than quote a percentage saving before looking.",
    },
    {
      q: "How do we avoid vendor lock-in?",
      a: "Partly by keeping business logic separate from provider APIs, and partly by accepting that some lock-in is a reasonable price for managed services that work. Avoiding every proprietary service usually means rebuilding it worse. The decision worth taking seriously is data gravity, which is what actually makes leaving expensive.",
    },
  ],
);

console.log("batch 3 (technologies) written");
