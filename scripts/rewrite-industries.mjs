/**
 * Phase 3b, batch 2 — the seven industry pages other than financial-services.
 *
 * An industry page only earns its place if it says something a generic services page
 * cannot. So each one leads with the constraint that actually distinguishes the domain:
 * what breaks, who regulates it, and what happens when the data is wrong.
 *
 *   node scripts/rewrite-industries.mjs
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

const industry = (slug, title, metaTitle, description, lead, s1, s2, s3, faqs) =>
  write({
    slug,
    type: "industry",
    title,
    metaTitle,
    description,
    hero: { eyebrow: "Industries", title, lead: [lead] },
    sections: [s1, s2, s3, faq(faqs)],
  });

/* -------------------------------- healthcare -------------------------------- */

industry(
  "healthcare",
  "Healthcare",
  "Software Engineering for Healthcare | Maplecode",
  "Clinical and patient-facing systems where integration surface, not hosting, is the hard part — built for HIPAA obligations and for clinicians who cannot wait for a spinner.",
  "Healthcare software is judged in the few seconds a clinician has between patients. A system that is correct but slow gets worked around, and a workaround in a clinical setting is a safety problem rather than an adoption metric.",
  prose("Integration is the hard part", [
    "Teams new to the domain usually budget for building the product and are surprised by the interfaces. A patient record is scattered across an EHR, a lab system, an imaging archive, a scheduling tool and a billing platform, connected by HL7 v2 messages, FHIR APIs of varying completeness, and occasionally a nightly file drop nobody will admit to owning.",
    "None of it is conceptually difficult. It is simply where the schedule goes. We would rather map your actual interfaces during discovery — including which fields are reliably populated in practice, as opposed to which are theoretically supported — than discover in integration testing that a required identifier is optional in your instance.",
  ]),
  items("Where we work", [
    {
      title: "EHR and clinical system integration",
      text: "HL7 v2 and FHIR interfaces built for the messiness of real feeds, including partial messages and fields that are optional in practice.",
    },
    {
      title: "Patient-facing platforms",
      text: "Portals, intake and telehealth designed for people who are unwell, distracted or using a borrowed device.",
    },
    {
      title: "Clinical workflow tools",
      text: "Software used between patients, where a saved click is worth more than a redesigned dashboard.",
    },
    {
      title: "Claims and revenue cycle",
      text: "Coding, eligibility and claims pipelines where a rejection has to be explainable and correctable, not just logged.",
    },
    {
      title: "Analytics on clinical data",
      text: "Cohorting, quality measures and reporting built so a number can be traced back to the encounter that produced it.",
    },
    {
      title: "Medical device and remote monitoring",
      text: "Ingesting device telemetry with the gap-handling and ordering guarantees that intermittent connectivity forces on you.",
    },
  ]),
  prose(
    "Privacy is an architecture decision",
    [
      "HIPAA obligations are easier to meet when the system is arranged so that most components never touch protected health information. Segmenting identifiers from clinical detail, keeping PHI out of logs and analytics events by construction, and making the audit trail a first-class table are all cheaper decided early than retrofitted.",
      "We engineer to HIPAA requirements and support your audits and assessments. We are not an auditor and do not certify anything — where you need a formal attestation, that comes from a qualified assessor, and we make sure the evidence they will ask for already exists.",
    ],
    [
      "PHI minimised by design, and kept out of logs and telemetry",
      "Access controls tied to clinical role, with break-glass recorded",
      "Immutable audit trail of who saw which record, and when",
      "De-identification for analytics that survives a re-identification review",
      "Business associate obligations understood before the build, not after",
    ],
  ),
  [
    {
      q: "Can patient data run in public cloud?",
      a: "Yes, and it is now standard practice, provided the business associate agreement is in place and the configuration matches it. The engineering questions have been settled for years; the work is in the evidence and the discipline of not letting PHI leak into places nobody classified — logs, analytics, support tooling.",
    },
    {
      q: "How do you handle HL7 versus FHIR?",
      a: "Both, usually simultaneously, because most estates run FHIR at the edges and HL7 v2 in the interior. We would not push a rip-and-replace to FHIR as a goal in itself; we translate at a boundary and let the older interfaces retire when there is a reason to touch them.",
    },
    {
      q: "Do you build FDA-regulated software?",
      a: "We work on systems adjacent to regulated devices — data ingestion, monitoring, analytics. If your product is itself a regulated medical device, that requires a quality management system and a regulatory pathway, and you should engage a partner whose process is already built for it. We will say so rather than learn on your submission.",
    },
    {
      q: "How do you test clinical software safely?",
      a: "Against synthetic and de-identified data that reproduces the awkward shapes of the real thing — duplicate patients, merged records, corrected results arriving after the original. Testing only against tidy sample data is how systems pass QA and fail in a clinic.",
    },
  ],
);

/* ------------------------------- manufacturing ------------------------------ */

industry(
  "manufacturing",
  "Manufacturing",
  "Software Engineering for Manufacturing | Maplecode",
  "Shop-floor and supply chain systems built around OT network realities, plant latency and the fact that a line stopping costs money by the minute.",
  "On a plant floor, the constraint is rarely the software. It is that the line cannot stop, the network was designed for isolation rather than convenience, and the equipment predates most of the protocols you would prefer to use.",
  prose("The plant sets the architecture", [
    "Consumer-scale patterns assume reliable connectivity and tolerance for a retry. A production line assumes neither. If a control decision depends on a round trip to a cloud region, then a fibre cut is an outage on the line, and no amount of resilience engineering in the cloud changes that.",
    "So the useful question is where each decision has to be made. Latency-sensitive and safety-adjacent logic stays local, near the equipment. Aggregation, analytics and planning go upstream, where scale is cheap. Getting that split right early avoids the far more expensive discovery that a feature cannot work where it was built.",
  ]),
  items("Where we work", [
    {
      title: "Shop-floor data collection",
      text: "Telemetry from PLCs, sensors and older equipment over OPC UA, Modbus and whatever the machine actually speaks.",
    },
    {
      title: "MES and production visibility",
      text: "Order, batch and throughput tracking that reconciles with what the line physically produced rather than what was planned.",
    },
    {
      title: "Predictive and condition-based maintenance",
      text: "Models with an honest false-positive cost, because an unnecessary teardown is not a free outcome.",
    },
    {
      title: "Quality and traceability",
      text: "Genealogy from raw material to shipped unit, complete enough to scope a recall narrowly instead of broadly.",
    },
    {
      title: "Supply chain and planning integration",
      text: "Connecting ERP planning to actual plant state, so the schedule reflects the constraint rather than the forecast.",
    },
    {
      title: "OT/IT boundary engineering",
      text: "Getting data out of segmented networks without turning the segmentation into decoration.",
    },
  ]),
  prose(
    "Security without breaking segmentation",
    [
      "OT networks are isolated for good reason, and the pressure to expose them for analytics is where a lot of industrial risk now originates. The answer is not to flatten the network so the dashboard is easier to build.",
      "Data should leave the plant through a narrow, one-directional path that cannot be used to reach back in. That constrains what is possible — some appealing remote-control features simply should not be built — and we would rather have that argument during design than after an incident.",
    ],
    [
      "One-way data egress by default; inbound control treated as exceptional",
      "Local buffering so a network loss does not lose production history",
      "Time synchronisation and ordering handled explicitly, not assumed",
      "Changes staged and rehearsed against planned downtime windows",
      "Failure modes agreed with plant engineering, not just with IT",
    ],
  ),
  [
    {
      q: "Can you work with our legacy equipment?",
      a: "Usually, though sometimes only by reading what it emits rather than talking to it properly. Machines without a modern interface can often be instrumented externally. Where the only option is a protocol converter of uncertain reliability, we will say that the data quality will reflect it.",
    },
    {
      q: "Does this require downtime to implement?",
      a: "Data collection generally does not. Anything that touches control paths does, and should — commissioning changes on a running line is not a risk worth taking to save a maintenance window. We plan around your shutdowns rather than asking you to create one.",
    },
    {
      q: "Should analytics run at the edge or in the cloud?",
      a: "Both, split by latency and consequence. Anything the line depends on within seconds runs locally. Cross-site comparison, model training and long-horizon analysis run centrally where compute is cheap. The mistake is choosing one for architectural tidiness.",
    },
    {
      q: "How do you handle multiple sites with different equipment?",
      a: "By normalising at the boundary rather than pretending the sites are identical. Each plant gets a local adapter producing a common shape; the differences are contained where they exist instead of leaking into every downstream consumer.",
    },
  ],
);

/* --------------------------------- logistics -------------------------------- */

industry(
  "logistics",
  "Logistics",
  "Software Engineering for Logistics | Maplecode",
  "Transport, warehouse and visibility systems built for a world where the physical event has already happened and your data is catching up.",
  "In logistics the software is always behind reality. The truck has already left, the pallet has already moved, the scan happened four minutes ago in a yard with no signal. Systems that assume otherwise produce confident answers that are wrong.",
  prose("Your data is a lagging, incomplete record", [
    "A consignment's state arrives from carrier APIs of varying honesty, driver devices that were offline, EDI messages in inconsistent dialects, and scans that occasionally happen out of order. Treating any of it as the authoritative present tense is the root of most logistics data problems.",
    "What works is modelling events rather than current state — an append-only record of what was reported and when, with current position derived from it. That makes late and out-of-order arrivals a normal case instead of a corruption, and it means you can answer what you knew at the time, which is the question that matters in a dispute.",
  ]),
  items("Where we work", [
    {
      title: "Transport management",
      text: "Planning, tendering and execution across carriers, including the exception handling that is most of the operational day.",
    },
    {
      title: "Route optimisation",
      text: "Constraint-aware routing that accounts for time windows, vehicle limits and driver hours, and degrades sensibly under a tight deadline.",
    },
    {
      title: "Warehouse systems",
      text: "Receiving, picking and inventory accuracy, designed for handheld use in cold, noisy places by people wearing gloves.",
    },
    {
      title: "Track and trace",
      text: "Shipment visibility that reconciles conflicting carrier reports rather than displaying whichever arrived last.",
    },
    {
      title: "Freight settlement",
      text: "Rating, audit and invoice reconciliation, where the disagreement is usually about which accessorial applied.",
    },
    {
      title: "Carrier and EDI integration",
      text: "Onboarding carriers whose interfaces range from a clean REST API to a fixed-width file at 2am.",
    },
  ]),
  prose(
    "Exceptions are the product",
    [
      "Almost every logistics interface is designed around the shipment that goes to plan, and almost every hour of operational effort goes to the ones that do not. A screen that shows a green path beautifully and buries the failed delivery three clicks deep has optimised for the wrong case.",
      "We design the exception path first: what an operator sees when a scan is missing, a carrier contradicts itself, or an address will not geocode. Getting that right is worth more than any amount of dashboard polish, because it is where the labour actually is.",
    ],
    [
      "Event-sourced shipment state, so late data is normal rather than corrupting",
      "Exception queues designed as the primary workflow, not an afterthought",
      "Conflicting carrier reports reconciled with a visible, explainable rule",
      "Offline-tolerant mobile capture, syncing without duplicate events",
      "Time zones and daylight saving handled once, properly, at the boundary",
    ],
  ),
  [
    {
      q: "Can you integrate with any carrier?",
      a: "Practically, yes, though effort varies enormously. A modern REST API is days; a carrier with a bespoke EDI dialect and no sandbox is weeks, most of it spent discovering undocumented behaviour. We size each one individually rather than quoting an average that will be wrong in both directions.",
    },
    {
      q: "Should we build or buy a TMS?",
      a: "Buy, for the great majority of operations. The category is mature and your differentiation is rarely in tendering mechanics. Building is defensible when your model genuinely does not fit — unusual multi-leg flows, or optimisation that is itself the commercial advantage. We will tell you which case you are in.",
    },
    {
      q: "How accurate can estimated arrival times be?",
      a: "More accurate than most carriers publish, and less than customers want. Useful predictions need historical performance on that lane, with that carrier, at that time of year. The honest deliverable is a confidence range; a single reassuring timestamp trains people to distrust the system.",
    },
    {
      q: "How do you handle devices that go offline?",
      a: "By treating offline as the expected state. Capture is local first, queued, and synced with idempotent event identifiers so a retry cannot double-count a scan. Designs that assume connectivity produce duplicate or missing movements in exactly the yards and basements where scanning happens.",
    },
  ],
);

/* -------------------------- government-public-sector ------------------------ */

industry(
  "government-public-sector",
  "Public Sector",
  "Software Engineering for the Public Sector | Maplecode",
  "Citizen services and internal systems built for accessibility obligations, procurement reality, records retention and the certainty of public scrutiny.",
  "Public sector software has a user base it cannot choose and cannot ask to upgrade a browser. That single fact rules out a lot of otherwise reasonable engineering decisions.",
  prose("You do not get to pick your users", [
    "A commercial product can accept that some proportion of visitors will not manage to use it. A statutory service cannot. If someone must renew a licence or claim a benefit, then an interface that fails on an old device, a slow connection, or with a screen reader is not a conversion problem — it is a person unable to access something they are entitled to.",
    "That makes accessibility and progressive enhancement requirements rather than preferences, and it usually means less client-side complexity than a comparable commercial build. Server-rendered pages that work without JavaScript are not a nostalgic choice here; they are the only way to reach everyone who has to be reached.",
  ]),
  items("Where we work", [
    {
      title: "Citizen-facing services",
      text: "Applications, renewals and payments built to work on old devices, poor connections and assistive technology.",
    },
    {
      title: "Case management",
      text: "Caseworker tools with the audit trail, delegation and retention that public accountability requires.",
    },
    {
      title: "Legacy modernisation",
      text: "Replacing systems that have run for decades, incrementally, without a cutover weekend that ends up in the press.",
    },
    {
      title: "Open data and transparency",
      text: "Publishing datasets with schemas and provenance stable enough that third parties can build on them.",
    },
    {
      title: "Identity and eligibility",
      text: "Verification and entitlement checking with a documented path for people whose circumstances the rules did not anticipate.",
    },
    {
      title: "Internal platforms",
      text: "Shared infrastructure and standards so individual departments stop solving the same problem separately.",
    },
  ]),
  prose(
    "Built to be handed over",
    [
      "A procurement cycle will eventually move the work to another supplier, or in-house. Software that only its original vendor can maintain converts that transition into a rebuild, at public expense. This is the strongest argument for boring technology and thorough documentation, and it is why we make handover a deliverable rather than a phase.",
      "In practice that means widely known languages and frameworks over interesting ones, infrastructure defined in code, and architecture decisions recorded with their reasoning. A future team should be able to understand why the system is shaped this way without finding anyone who was there.",
    ],
    [
      "WCAG 2.2 AA verified with assistive technology, not just automated checks",
      "Works without JavaScript for anything statutory",
      "Widely known technology chosen deliberately over novel technology",
      "Records retention and disposal designed in, per your schedule",
      "Architecture decision records, so the next supplier inherits the reasoning",
    ],
  ),
  [
    {
      q: "Can you work within our procurement framework?",
      a: "Generally yes, and we would rather understand the constraints early than design something the framework cannot buy. Tell us the route and the evaluation criteria at the outset; they often shape sensible architecture as much as the requirements do.",
    },
    {
      q: "How do you handle data residency and sovereignty?",
      a: "As a hard design constraint rather than a deployment detail. It determines which regions and managed services are available, and therefore the architecture. We establish your specific obligations with your information governance function before choosing anything, because the rules differ by jurisdiction and by data class.",
    },
    {
      q: "Our system is decades old. Where do you start?",
      a: "By reconstructing what it does, which is rarely written down and often lives with a small number of people. Then new capability alongside it, read traffic first, shrinking its responsibilities over years. Single-cutover replacements of long-lived public systems have a poor and well-documented record.",
    },
    {
      q: "Do you meet accessibility regulations?",
      a: "We build to WCAG 2.2 AA and test with keyboard and screen reader before release. We will also tell you where an existing service currently fails, and prioritise by who is actually blocked rather than by the raw number of automated violations, which is a much better use of a limited budget.",
    },
  ],
);

/* ------------------------------ retail-ecommerce ---------------------------- */

industry(
  "retail-ecommerce",
  "Retail & eCommerce",
  "Software Engineering for Retail and eCommerce | Maplecode",
  "Commerce platforms, inventory accuracy and pricing systems built to hold up on the few days of the year when the traffic actually arrives.",
  "Retail systems are sized for a handful of days a year. The rest of the time capacity is a rounding error, and on those days every weakness in the inventory model becomes a customer-service problem.",
  prose("Inventory accuracy is the real constraint", [
    "Most visible commerce failures trace back to stock. Overselling, phantom availability, items reserved by abandoned carts that nobody released — all of it is one problem: the number in the database and the number on the shelf have diverged, and the system was designed as though they could not.",
    "Reservations with expiry, an explicit and auditable reconciliation with physical counts, and a considered answer to what happens when two customers want the last unit at the same moment. That last case is a business decision about which channel wins, not something to leave to whichever transaction commits first.",
  ]),
  items("Where we work", [
    {
      title: "Commerce platform engineering",
      text: "Extending or replacing storefront and checkout systems, including the integrations that make a replatform expensive.",
    },
    {
      title: "Inventory and order management",
      text: "Availability across channels and locations, with reservations that expire and counts that reconcile.",
    },
    {
      title: "Pricing and promotions",
      text: "Rules engines where an unexpected discount stack is caught before it reaches customers rather than after.",
    },
    {
      title: "Fulfilment integration",
      text: "Warehouse, courier and store-fulfilment flows including returns, which are usually scoped last and cost the most.",
    },
    {
      title: "Search and merchandising",
      text: "Relevance tuned against your catalogue and actual queries, not against a benchmark from someone else's data.",
    },
    {
      title: "Customer data and personalisation",
      text: "Segmentation and recommendations built on a consent model that survives a privacy review.",
    },
  ]),
  prose(
    "Peak is a design constraint, not a capacity setting",
    [
      "Autoscaling handles a busy day. It does not handle a system whose slowest component is a synchronous call to a third party that has also had a busy day. Peak failures are usually structural — a dependency that cannot be scaled, a lock held too long, a queue with no back pressure — and no instance count fixes them.",
      "The productive exercise is deciding in advance what degrades. If the recommendation service is slow, the page should render without it. If tax calculation times out, checkout needs a defined answer. Choosing those behaviours in October is much cheaper than discovering them in November.",
    ],
    [
      "Load tested against realistic catalogue and cart shapes, not synthetic uniformity",
      "Non-essential features degrade independently rather than blocking a page",
      "Third-party dependencies wrapped in timeouts and circuit breakers",
      "Idempotent order handling, so a retried payment cannot double-charge",
      "A rehearsed freeze and rollback plan for the peak window",
    ],
  ),
  [
    {
      q: "Should we replatform or extend what we have?",
      a: "Extend, unless the platform is genuinely the constraint. Replatforms are dominated by the integrations nobody documented — tax, fulfilment, loyalty, the report finance depends on — rather than by the storefront. We would audit what actually touches your current system before recommending a migration.",
    },
    {
      q: "Headless or a monolithic platform?",
      a: "Headless buys presentation flexibility and costs you an entire tier to build and operate. Worth it when you have several channels or genuinely bespoke experience needs; a poor trade when you have one web storefront and a small team, where the platform's built-in front end will serve you better.",
    },
    {
      q: "How do you prevent overselling?",
      a: "Reservations at the point of intent with expiry, a single authority for availability rather than per-channel caches, and reconciliation against physical counts on a defined cadence. Then an explicit rule for genuine contention. Eliminating it entirely means holding stock nobody buys, so the goal is a chosen trade rather than zero.",
    },
    {
      q: "Can you help with peak readiness on an existing system?",
      a: "Yes, and it is a well-bounded piece of work: load test against realistic data, find the components that cannot scale, add timeouts and graceful degradation, rehearse the rollback. Most of the value comes from deciding what is allowed to fail, which is a business conversation as much as an engineering one.",
    },
  ],
);

/* ---------------------------------- telecom --------------------------------- */

industry(
  "telecom",
  "Telecom & Media",
  "Software Engineering for Telecom and Media | Maplecode",
  "Network, billing and streaming systems engineered for volumes where per-event cost dominates and a small correctness error becomes a large refund.",
  "Telecom systems fail differently from most software. The volumes are high enough that a fractional error rate is a material sum of money, and the events keep arriving whether or not your pipeline is healthy.",
  prose("At this volume, small errors are expensive", [
    "A rating rule that is wrong in one case per hundred thousand is a rounding error in a test suite and a regulatory problem at production volume. The same arithmetic applies to duplicate event processing, to timestamps that drift between network elements, and to any reconciliation that runs monthly rather than continuously.",
    "So the engineering emphasis sits on idempotency, ordering and reconciliation rather than on features. Every event needs an identity that makes reprocessing safe, and the pipeline needs to reconcile against source counts often enough that a discrepancy is a small correction instead of a restatement.",
  ]),
  items("Where we work", [
    {
      title: "Mediation and rating",
      text: "Usage collection and charging where duplicate or out-of-order records are routine and must not become billing errors.",
    },
    {
      title: "Billing and revenue assurance",
      text: "Reconciliation between network usage, rated events and invoices, designed to surface leakage continuously.",
    },
    {
      title: "OSS/BSS integration",
      text: "Connecting provisioning, inventory and customer systems that were each built to be the system of record.",
    },
    {
      title: "Network data and observability",
      text: "High-volume telemetry pipelines where retention cost and query latency are the design drivers.",
    },
    {
      title: "Streaming and content delivery",
      text: "Delivery, DRM and playback analytics, where quality of experience matters more than aggregate bandwidth.",
    },
    {
      title: "Customer platforms",
      text: "Self-service, activation and support tooling that reflects network state accurately enough to reduce calls.",
    },
  ]),
  prose(
    "Pipelines that survive being behind",
    [
      "A streaming pipeline's real test is not steady state; it is recovery. When a consumer has been down for two hours, the backlog arrives compressed, out of order, and alongside current traffic. Systems designed only for the steady case fall further behind at exactly the moment they need to catch up.",
      "That means back pressure rather than unbounded buffering, replay that cannot double-count, and watermarks that make late data a defined case. It also means load testing at the burst rate you get after an outage, not the average rate you get on a Tuesday.",
    ],
    [
      "Idempotent event identity, so replay is safe by construction",
      "Explicit watermarks and a defined policy for late-arriving records",
      "Back pressure instead of unbounded queues",
      "Continuous reconciliation against source counts, not month-end",
      "Retention tiers decided by query pattern rather than by default",
    ],
  ),
  [
    {
      q: "Can you work with our existing BSS stack?",
      a: "Yes, and replacing it is rarely the first recommendation. These systems encode years of commercial rules that exist nowhere else. The usual productive path is building alongside them and narrowing their responsibilities, rather than a migration whose main risk is the undocumented pricing logic.",
    },
    {
      q: "How do you approach revenue assurance?",
      a: "By reconciling counts at every hop — network element to mediation, mediation to rating, rating to invoice — and alerting on divergence rather than on absolute thresholds. Leakage is usually a small persistent gap rather than a dramatic failure, so the detection has to be continuous to be worth anything.",
    },
    {
      q: "What volumes have you designed for?",
      a: "We would rather discuss your volumes than quote ours, because the architecture turns on your event rate, cardinality and retention needs. Bring those three numbers to a first conversation and the design constraints become clear quickly.",
    },
    {
      q: "Batch or streaming for usage processing?",
      a: "Streaming for anything customers or fraud controls see quickly; batch remains perfectly reasonable for settlement and reporting. Converting everything to streaming because it is more modern usually adds operational cost without shortening the cycle that actually matters.",
    },
  ],
);

/* ---------------------------------- edtech ---------------------------------- */

industry(
  "edtech",
  "Education",
  "Software Engineering for Education | Maplecode",
  "Learning platforms and institutional systems built for term-time load spikes, student data protection, and the accessibility obligations education carries.",
  "Education software has a load profile unlike almost anything else: near-idle for weeks, then every student in the institution submitting within the same twenty minutes because the deadline is the same for all of them.",
  prose("The load is synchronised, and that changes everything", [
    "Commercial traffic arrives spread across a day. Academic traffic is deliberately synchronised — enrolment opens, a deadline closes, results publish. Capacity planned against averages will be wrong by more than an order of magnitude at exactly the moment failure is most visible and least forgivable.",
    "The practical consequences are unglamorous: submission has to be durable and idempotent so a student retrying on a failing connection does not lose work or duplicate it, and the queue behind it must accept the spike even when processing lags. A submission lost at a deadline is an academic dispute, not a support ticket.",
  ]),
  items("Where we work", [
    {
      title: "Learning platforms",
      text: "Course delivery, assessment and progress tracking, including the offline and low-bandwidth cases.",
    },
    {
      title: "Student information systems",
      text: "Enrolment, records and timetabling, integrated with the finance and identity systems already in place.",
    },
    {
      title: "Assessment and integrity",
      text: "Submission, grading workflows and plagiarism handling, with an appeals trail that holds up.",
    },
    {
      title: "Institutional integration",
      text: "LTI, SIS and identity federation, so a new tool does not mean another set of credentials.",
    },
    {
      title: "Learning analytics",
      text: "Progress and at-risk indicators built with explicit care about what a prediction is allowed to trigger.",
    },
    {
      title: "Accessibility remediation",
      text: "Bringing existing platforms up to standard, prioritised by which students are currently excluded.",
    },
  ]),
  prose(
    "Student data deserves more caution than it usually gets",
    [
      "Education data is disproportionately about minors, and the sector has a pattern of collecting engagement telemetry far beyond what any pedagogical purpose requires. The safest position is to collect less, and to be able to explain the purpose of every field you do collect.",
      "Where analytics identify students as at risk, the design question is not only accuracy but consequence. A model that quietly influences how a student is treated, without a human decision and a route to challenge it, is a governance problem regardless of how good the model is.",
    ],
    [
      "Data minimisation as a design rule — a purpose for every field collected",
      "WCAG 2.2 AA verified with assistive technology; content authoring included",
      "Durable, idempotent submission so a deadline retry cannot lose work",
      "Predictions surfaced to humans with reasons, never acting autonomously",
      "Retention and deletion aligned to institutional policy and law",
    ],
  ),
  [
    {
      q: "Can you integrate with our existing LMS?",
      a: "Yes — LTI for tool integration, plus whatever the platform exposes for rosters and grades. The friction is usually in grade passback and identity mapping rather than in launching the tool, so we would test those two paths early rather than at the end.",
    },
    {
      q: "How do you handle deadline load spikes?",
      a: "By making submission the durable part and everything after it asynchronous. Accept, persist and acknowledge quickly; process, convert and check afterwards. Then load test at the spike rate rather than the average, because the average tells you nothing about the only hour that matters.",
    },
    {
      q: "What about student data protection?",
      a: "Collect less than you can, document a purpose for each field, and keep analytics telemetry separate from records with an educational purpose. Specific obligations vary by jurisdiction and by student age, so we establish yours with your data protection lead before designing rather than assuming.",
    },
    {
      q: "Do you build proctoring or surveillance features?",
      a: "We build assessment integrity tooling — submission provenance, similarity detection, audit trails. We are cautious about invasive monitoring of students in their homes, and where you want it we will set out the accessibility and equity problems it creates before building, so the decision is made with those in view.",
    },
  ],
);

console.log("batch 2 (industries) written");
