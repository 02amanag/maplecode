/**
 * Gives the eight sector pages their own architecture. Each gains a spec sheet
 * of the constraints that actually shape engineering in that sector, and a
 * dark slab naming a failure pattern we keep meeting there.
 *
 * Sector pages are where generic marketing copy is most tempting. The test
 * applied to every line here: could it appear on a competitor's page for a
 * different sector? If yes, it was cut.
 *
 * Idempotent — re-running replaces the sections it owns, matched by heading.
 *
 *   node scripts/content-industries.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIR = new URL("../src/content/pages/", import.meta.url).pathname;

const spec = (items) => ({
  kind: "generic",
  heading: "Constraints that shape the work",
  paragraphs: [],
  bullets: [],
  images: [],
  items,
});

const slab = (heading, paragraphs) => ({
  kind: "generic",
  heading,
  paragraphs,
  bullets: [],
  images: [],
});

const CONTENT = {
  healthcare: [
    spec([
      { title: "Interfaces you do not control", text: "HL7 v2 feeds with site-specific quirks, FHIR endpoints at different maturity levels, and vendors whose release schedule is not yours." },
      { title: "Downtime is clinical", text: "A maintenance window that inconveniences an office is a patient safety event in a ward. Migrations are designed around this, not scheduled around it." },
      { title: "Audit as a first-class feature", text: "Who saw which record, when, and why. Retrofitting this after go-live means reworking every data path that touches identifiable information." },
      { title: "Consent is structural", text: "Purpose limitation and revocation have to be modelled in the schema. A consent flag checked at the UI is a policy, not a control." },
    ]),
    slab("When not to hire us", [
      "We hold no healthcare certifications and we are not a HIPAA-covered entity. Where your programme needs a supplier with an accredited compliance posture, we are not that supplier, and we will say so before you spend time on us.",
      "The pattern we most often decline: an integration project scoped without the clinical staff who will use the result. Software that is technically correct and clinically unusable gets routed around within a month, and no amount of engineering rescues it.",
    ]),
  ],

  "financial-services": [
    spec([
      { title: "Reconciliation is the acceptance test", text: "If the ledger does not tie out against the source of truth on every cycle, nothing else about the system matters. This is the first test we write." },
      { title: "Idempotency everywhere", text: "Payment paths get retried by networks, users and operators. Every write has to be safe to repeat, and that constrains the design from day one." },
      { title: "Immutable history", text: "Corrections are new entries, never edits. Systems that update rows in place cannot answer the questions an auditor will eventually ask." },
      { title: "Change control is real", text: "Release windows, segregation of duties and evidence. The pipeline has to generate that evidence, or a human will assemble it by hand under deadline." },
    ]),
    slab("When not to hire us", [
      "Maplecode holds no financial services certifications or regulatory permissions. We build systems for regulated firms; we are not a regulated firm ourselves, and we will not stand behind a control we do not own.",
      "We also decline work where the deadline is a regulatory date and the scope is still moving three weeks out. Money systems fail loudly and in public. That combination needs a decision about scope, not a supplier willing to promise both.",
    ]),
  ],

  manufacturing: [
    spec([
      { title: "The equipment predates the software", text: "Machines with twenty-year service lives, protocols that were never designed for a network, and vendors who consider the interface a support risk." },
      { title: "The network is deliberately segmented", text: "OT and IT separation exists for good reasons. Data crosses that boundary in one direction through a broker, never by opening a firewall for convenience." },
      { title: "The line does not stop for a deploy", text: "Rollouts happen in planned maintenance windows measured in hours, with a rollback that has been rehearsed on a rig rather than argued about in a document." },
      { title: "Local first, cloud second", text: "Edge collection has to keep working through a broken uplink and reconcile afterwards. Any design that assumes connectivity will lose data on the first outage." },
    ]),
    slab("When not to hire us", [
      "We do not touch control systems. PLC logic, safety instrumented systems and anything that can move a machine belongs to your controls engineers and their vendors, and we stay firmly on the read side of that boundary.",
      "The project we most often turn down is a predictive maintenance programme where no historical failure data exists. Without labelled failures there is nothing to learn from, and a model trained on assumptions will fail quietly and expensively.",
    ]),
  ],

  logistics: [
    spec([
      { title: "Every carrier disagrees", text: "Status codes, timestamps and event granularity differ by partner and by lane. Normalisation is the system; the tracking screen is the easy part." },
      { title: "Events arrive late and out of order", text: "A scan uploaded six hours after it happened is normal. Anything that assumes ordered, timely events will show customers a confidently wrong status." },
      { title: "Exceptions are the workload", text: "The happy path is a small fraction of operator time. Design for the delayed, split, damaged and re-routed consignment or you have automated the easy part only." },
      { title: "Settlement follows the data", text: "Freight invoices are disputed against the same event stream. If tracking and billing disagree, someone reconciles it by hand, every week, forever." },
    ]),
    slab("When not to hire us", [
      "If your operation runs on a carrier portal and a spreadsheet and it works, a custom transport system is unlikely to pay for itself. We would rather tell you that than build it.",
      "We also avoid route optimisation projects scoped without the dispatchers. They carry constraints that never appear in the data — which driver knows which site, which customer will refuse a late delivery — and a solver that ignores those produces plans nobody follows.",
    ]),
  ],

  "retail-ecommerce": [
    spec([
      { title: "Stock accuracy sets the ceiling", text: "Oversell rate, not page speed, is what turns customers away. Every architecture decision here is downstream of how reliably you know what you have." },
      { title: "Peak is a different system", text: "The behaviour that matters happens in four hours a year. Capacity, caching and queueing are designed for that window, then proved by load testing against it." },
      { title: "Promotions collide", text: "Stacking rules, exclusions and edge cases are business logic, not configuration. They need tests, because they will be changed under time pressure by someone who is not an engineer." },
      { title: "Fulfilment is asynchronous", text: "Warehouse and courier systems answer late and sometimes not at all. Order state has to be recoverable when a downstream system loses a message." },
    ]),
    slab("When not to hire us", [
      "If you are on a hosted platform and your problems are merchandising and margin, replatforming is an expensive way to avoid a commercial decision. We will say so in the first call.",
      "We are also the wrong choice for a rebuild scheduled to launch inside your peak trading window. Nobody should be finding out how a new checkout behaves under real load on the busiest day of the year.",
    ]),
  ],

  telecom: [
    spec([
      { title: "Volume turns rounding into money", text: "A one per cent error in rating is not a bug report, it is a revenue assurance incident. Correctness at the record level is the whole job." },
      { title: "Pipelines must survive being behind", text: "Backlogs happen. The system has to catch up without double-counting, reordering, or dropping records — and that has to be tested by deliberately falling behind." },
      { title: "OSS and BSS speak different languages", text: "Provisioning and billing disagree about what a customer has. Reconciliation between them is continuous work, not a migration task." },
      { title: "Retention is regulated and expensive", text: "How long records are kept, and in what form, is set by law and by storage cost. Both push in opposite directions and the design has to hold the line." },
    ]),
    slab("When not to hire us", [
      "We do not work on network elements or anything in the signalling path. Our work sits on the data that comes out of the network, not inside it.",
      "The engagement we decline most often is a billing migration with no parallel run. Running old and new against live traffic until they agree is the only credible way to find the discrepancies, and it has to be in the plan from the start.",
    ]),
  ],

  edtech: [
    spec([
      { title: "The load arrives all at once", text: "Nine on Monday, and every deadline evening. Average capacity is meaningless here; the system is sized for a synchronised spike or it fails in public." },
      { title: "Accessibility is a legal floor", text: "Public institutions have statutory obligations. WCAG conformance is a requirement of the build, with evidence, not a remediation project scheduled for later." },
      { title: "Rostering is nobody's favourite", text: "SIS integrations, mid-term enrolment changes and identity across systems generate most of the support load in any learning platform." },
      { title: "Minors change the rules", text: "Data minimisation, retention and parental consent are structural constraints on the schema, and they differ by jurisdiction." },
    ]),
    slab("When not to hire us", [
      "We do not build proctoring or surveillance features — camera monitoring, keystroke analysis, or behavioural flagging of students. The evidence for their effectiveness is weak and the harm to students is not.",
      "We also decline platform builds scoped without teaching staff. Learning tools designed around administrative reporting rather than around a lesson get quietly abandoned by the people meant to use them.",
    ]),
  ],

  "government-public-sector": [
    spec([
      { title: "You do not get to pick your users", text: "Old devices, poor connections, assistive technology, and people using the service once under stress. The service has to work at the bottom of that range." },
      { title: "Procurement shapes the architecture", text: "Contract boundaries become system boundaries. Anything that only works while one supplier is engaged is a lock-in risk with a public cost." },
      { title: "The record is disclosable", text: "Decisions, data and sometimes the code itself can be requested. That is a reason to write things down well, not a reason to write less." },
      { title: "Open standards are not optional", text: "The next supplier has to be able to take over. Proprietary formats and undocumented interfaces transfer cost to the public purse." },
    ]),
    slab("When not to hire us", [
      "If your procurement requires certifications, cleared personnel or a national framework listing, we do not hold them. That is a hard constraint and no relationship changes it.",
      "We also will not take work that depends on a proprietary framework of ours remaining in place after we leave. Public systems should be transferable to the next supplier without a negotiation, and that principle is worth more than the revenue.",
    ]),
  ],
};

const OWNED = ["Constraints that shape the work", "When not to hire us"];

let touched = 0;
for (const [slug, [specSection, slabSection]] of Object.entries(CONTENT)) {
  const file = join(DIR, `${slug}.json`);
  const page = JSON.parse(readFileSync(file, "utf8"));

  const base = page.sections.filter((s) => !OWNED.includes(s.heading));
  const faqAt = base.findIndex((s) => s.kind === "faq");
  const tail = faqAt > -1 ? base.splice(faqAt) : [];

  // constraints sit after "Where we work"; the slab closes before the FAQ
  page.sections = [...base.slice(0, 2), specSection, ...base.slice(2), slabSection, ...tail];
  writeFileSync(file, JSON.stringify(page, null, 2) + "\n");
  touched++;
}

console.log(`sector pages restructured: ${touched}`);
