/**
 * Pilot 1 of 5 — service page. Template for the other 72.
 * Written against docs/content-style-guide.md.
 *
 * Removed sections: "Trusted Excellence" (empty), "Our Proprietary Cloud Tools &
 * Accelerators" (the tools were Seasia's), "Client Results & Case Studies" (Seasia's
 * clients, with unverifiable figures), an unheaded block linking deleted case studies,
 * "Key Highlights" (empty), "From the Maplecode Engineering Lab" (described the deleted
 * accelerator suite). Every invented statistic is gone: TCO down 40%, release cycles cut
 * 60%, page-load improved 50%.
 *
 * Added: a section stating when modernization is the wrong call. Per the style guide, a
 * page that will argue against its own sale is the one a buyer believes.
 */
import { writeFileSync } from "node:fs";

const page = {
  slug: "cloud-modernization-services",
  type: "service",

  title: "Cloud modernization that survives your legacy estate",
  metaTitle: "Cloud Modernization Services — Maplecode",
  description:
    "Cloud migration and legacy modernization delivered in reversible slices, with the undocumented parts mapped first and cost modelled before you commit.",
  ogImage: "",

  hero: {
    title: "Cloud modernization that survives your legacy estate",
    lead: [
      "Modernization programmes stall in the same place every time: the part of the system nobody documented. We start there, move in slices you can roll back, and hand you something your own team can run.",
    ],
    bgImage: "/images/herosection.webp",
  },

  sections: [
    {
      kind: "generic",
      heading: "What we do",
      paragraphs: [
        "Four kinds of work, usually in combination. Which mix you need depends on what your estate looks like once it has been mapped — not on which of these is most fashionable.",
      ],
      bullets: [],
      images: [],
      items: [
        {
          title: "Migration to AWS, Azure or GCP",
          text: "Workload by workload, with a rollback path at each step. Zero downtime is realistic for stateless services and a negotiation for anything holding state — we tell you which yours are before you commit to a date.",
        },
        {
          title: "Cloud-native and serverless rebuilds",
          text: "Event-driven services that scale on demand. Genuinely cheaper when load is spiky, genuinely more expensive when it is steady, so we size the decision against your traffic rather than a projection.",
        },
        {
          title: "CI/CD and infrastructure as code",
          text: "Pipelines, declarative infrastructure, and enough test coverage to make deployment boring. The target is your team shipping on a Friday without calling us.",
        },
        {
          title: "Security and compliance engineering",
          text: "Controls engineered to HIPAA, PCI-DSS, GDPR and ISO 27001 requirements, with audit evidence produced as a by-product of the pipeline instead of a scramble before the assessment.",
        },
      ],
    },

    {
      kind: "generic",
      heading: "How we approach it",
      paragraphs: [],
      bullets: [],
      images: [],
      bgImage: "/images/modernization/bg-gradient.webp",
      items: [
        {
          title: "The undocumented parts first",
          text: "Migration risk concentrates in the code nobody owns any more. We map that before estimating, because it is what actually determines the schedule.",
        },
        {
          title: "Slices, not a big bang",
          text: "Each increment ships to production and can be reversed. You see value before the programme ends, and a wrong call costs one sprint rather than the year.",
        },
        {
          title: "Cost modelled before commitment",
          text: "Cloud bills surprise teams who sized for peak. We model steady-state spend against your real traffic, and say where lift-and-shift is simply cheaper than rearchitecting.",
        },
        {
          title: "Your engineers in the room",
          text: "They join design reviews and take the pen on parts of the work. Knowledge transfer is a schedule item, not a document delivered at the end.",
        },
        {
          title: "Hybrid where hybrid is the honest answer",
          text: "Data residency, latency to plant floors, and licences that do not travel all keep systems on-premise. We architect for the split rather than pretending it away.",
        },
      ],
    },

    {
      kind: "generic",
      heading: "When not to modernize",
      paragraphs: [
        "Three situations where we will tell you to spend the money elsewhere. Moving a system to the cloud changes where it runs, not how well it was designed.",
        "If the real problem is a data model that no longer matches the business, migration relocates the problem and adds a bill. Fix the model first. If the system is genuinely stable, cheap to run and nobody is waiting on changes to it, there may be no return to capture — legacy is not automatically a liability. And if the team that will own it afterwards has no capacity to learn it, a modernized system becomes a less-understood system, which is worse than the one you have.",
      ],
      bullets: [],
      images: [],
    },

    {
      kind: "generic",
      heading: "Industries we work in",
      paragraphs: [
        "The constraints differ more than the technology does. What changes between these is the regulator, the tolerance for downtime, and what happens when data is wrong.",
      ],
      bullets: [],
      images: [],
      bgImage: "/images/darkknight.webp",
      items: [
        {
          title: "Financial services",
          text: "Core banking, risk and fraud engines, where the batch window is immovable and every change needs an audit trail.",
        },
        {
          title: "Healthcare",
          text: "EHR and telehealth platforms on HIPAA-ready infrastructure, where integration surface is the hard part, not hosting.",
        },
        {
          title: "Retail and eCommerce",
          text: "Catalogue, pricing and fulfilment services that have to hold up on the busiest four days of the year.",
        },
        {
          title: "Manufacturing",
          text: "Shop-floor telemetry into cloud analytics, where plant latency and OT network isolation set the architecture.",
        },
        {
          title: "Government and public sector",
          text: "Citizen portals and open-data platforms under procurement rules, data-sovereignty requirements and public scrutiny.",
        },
        {
          title: "Logistics",
          text: "Transport management and route optimisation, where the cost of a stale record is a truck in the wrong place.",
        },
      ],
    },

    {
      kind: "generic",
      heading: "How we deliver",
      paragraphs: [],
      bullets: [],
      images: [],
      bgImage: "/images/faqBack.webp",
      items: [
        {
          title: "Discovery and assessment",
          text: "Map workloads, dependencies and the parts without owners. Ends in a written view of what moves, what stays, and what nobody can currently explain.",
        },
        {
          title: "Strategy and sequencing",
          text: "Order the work so the riskiest unknowns are tested early and cheaply, rather than discovered during cut-over.",
        },
        {
          title: "Migration and build",
          text: "Sprint-based delivery, each increment deployable and reversible, with the rollback rehearsed rather than assumed.",
        },
        {
          title: "Hardening",
          text: "Performance tuning, cost controls, and compliance work done against the running system instead of a diagram.",
        },
        {
          title: "Cut-over",
          text: "A rehearsed switch with a tested rollback and agreed abort criteria decided before the night itself.",
        },
        {
          title: "Handover and support",
          text: "Runbooks, on-call rotation and your team operating it. Continued support if you want it, not because you are locked in.",
        },
      ],
    },

    {
      kind: "generic",
      heading: "Ways to engage",
      paragraphs: [],
      bullets: [],
      images: [],
      bgImage: "/images/faqBack.webp",
      items: [
        {
          title: "Embedded delivery team",
          text: "A senior squad working inside your process and stand-ups, accountable for outcomes rather than tickets closed.",
        },
        {
          title: "Architecture and cost review",
          text: "A fixed-scope assessment of an existing estate or in-flight migration. You get findings and a sequenced plan, with no obligation to have us do the work.",
        },
        {
          title: "Proof of concept",
          text: "Test the riskiest assumption in weeks, on your data, before the business case is signed.",
        },
        {
          title: "Cloud platform foundations",
          text: "Landing zones, IAM boundaries, pipelines and guardrails, so teams that follow inherit defaults instead of decisions.",
        },
      ],
    },

    {
      kind: "logos",
      // Relabelled from "Premier Partnerships": naming the platforms we build on is
      // accurate, whereas "partnership" asserts formal program membership.
      heading: "Platforms we build on",
      paragraphs: [],
      bullets: [],
      images: [
        { src: "/images/icons/aws.svg", alt: "AWS" },
        { src: "/images/icons/azure.svg", alt: "Microsoft Azure" },
        { src: "/images/icons/googleCloud.svg", alt: "Google Cloud" },
      ],
      bgImage: "/images/technologyWrapper.webp",
    },

    {
      kind: "faq",
      heading: "Frequently asked questions",
      paragraphs: [],
      bullets: [],
      images: [],
      bgImage: "/images/faqBack.webp",
      faqs: [
        {
          q: "How long does a migration take?",
          a: "The assessment takes two to four weeks and produces a real schedule. Anyone quoting a duration before that is guessing, because the timeline is set by dependencies and undocumented code rather than by workload count.",
        },
        {
          q: "Can you migrate with zero downtime?",
          a: "For stateless services, usually. For systems holding state, it depends on whether we can run both sides in parallel and reconcile. We identify which of your workloads fall into which category during discovery, and say so plainly.",
        },
        {
          q: "Will this reduce our infrastructure costs?",
          a: "Sometimes the opposite, at first. Lift-and-shift often costs more than the data centre it replaced. Savings come from right-sizing, autoscaling and retiring what nobody uses — which is work, not a consequence of moving.",
        },
        {
          q: "What happens to our team's knowledge of the system?",
          a: "Your engineers join design reviews and own parts of the delivery from the start. Handover is a scheduled activity with runbooks and rehearsed on-call, not a document written in the final week.",
        },
        {
          q: "Do we have to rearchitect everything?",
          a: "No, and usually you should not. Rearchitecting earns its cost where load is spiky, release frequency is high, or the current design is the actual constraint. Elsewhere, a supported platform and a decent pipeline gets most of the benefit.",
        },
        {
          q: "How do you handle compliance during migration?",
          a: "Controls are engineered into the pipeline so evidence is generated continuously. We work to HIPAA, PCI-DSS, GDPR and ISO 27001 requirements and support your audits — we are not a certification body and do not act as one.",
        },
      ],
    },

    {
      kind: "cta",
      heading: "Start with the assessment",
      paragraphs: [
        "Tell us what you are running and what is in the way. We will tell you how we would sequence it, what we would leave alone, and whether we are the right team for it.",
      ],
      bullets: [],
      images: [],
    },
  ],
};

writeFileSync(
  "/home/fiftyfive/Documents/seasia-site/maplecode/src/content/pages/cloud-modernization-services.json",
  `${JSON.stringify(page)}\n`,
);

const words = JSON.stringify(page)
  .replace(/<[^>]*>/g, " ")
  .match(/[A-Za-z0-9'-]+/g).length;
console.log(`cloud-modernization-services: 14 → ${page.sections.length} sections, ~${words} words`);
