/**
 * Phase 3b, batch 1 — the three service pages outside the canonical six.
 *
 * Structure matches the already-rewritten pages exactly: hero.eyebrow, four sections
 * (an opening argument, "Where we work" items, a second argument with bullets, FAQ),
 * and no cta section — PageTemplate renders CTASection itself per page type.
 *
 *   node scripts/rewrite-services.mjs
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

const faq = (heading, faqs) => ({
  kind: "faq",
  heading,
  paragraphs: [],
  bullets: [],
  images: [],
  faqs,
});

const items = (heading, items) => ({
  kind: "generic",
  heading,
  paragraphs: [],
  bullets: [],
  images: [],
  items,
});

const prose = (heading, paragraphs, bullets = []) => ({
  kind: "generic",
  heading,
  paragraphs,
  bullets,
  images: [],
});

/* ------------------------------ it-outsourcing ------------------------------ */

write({
  slug: "it-outsourcing",
  type: "service",
  title: "Team Extension",
  metaTitle: "Team Extension & IT Outsourcing | Maplecode",
  description:
    "Senior engineers embedded in your team, with the context-transfer and documentation discipline that decides whether outsourced work outlives the contract.",
  hero: {
    eyebrow: "Services",
    title: "Team Extension",
    lead: [
      "Outsourced engineering rarely fails on skill. It fails on context — the accumulated knowledge of why a system is shaped the way it is, which lives in your team's heads and does not travel in a statement of work.",
    ],
  },
  sections: [
    prose("The problem is context, not capability", [
      "Most disappointing engagements were staffed by capable people. What went wrong earlier: the vendor was given tickets rather than problems, could not see the constraint that made the obvious solution wrong, and produced work that was technically complete and practically unusable. Nobody was incompetent. The information was never transferred.",
      "So the first weeks matter more than the rate card. We spend them reading your code, sitting in your incidents, and asking why decisions were made — and we would rather bill you for that than skip it and guess. If a vendor is productive on day three, they are working on something that did not need understanding.",
    ]),

    items("How teams use us", [
      {
        title: "Embedded engineers",
        text: "Individuals joining your existing team, your stand-ups and your review process. Managed by your leads, not by ours.",
      },
      {
        title: "A complete squad",
        text: "A self-contained team owning a service or workstream end to end, with its own tech lead accountable for delivery.",
      },
      {
        title: "Specialist for a specific problem",
        text: "Short, bounded work where you need someone who has done this particular thing before — a migration, a performance problem, a compliance deadline.",
      },
      {
        title: "Overflow during a push",
        text: "Extra capacity for a fixed period, on work parallel enough that adding people genuinely helps rather than slowing the team down.",
      },
      {
        title: "Taking over an inherited system",
        text: "Adopting software whose original team has gone. Starts with reconstructing how it works, which is the part most handovers skip.",
      },
      {
        title: "Covering a gap",
        text: "Holding a service while you recruit, with the explicit goal of handing it to your permanent hire rather than becoming the permanent answer.",
      },
    ]),

    prose(
      "How we keep the work yours",
      [
        "An outsourcing relationship that becomes hard to leave was designed badly, whether or not that was deliberate. The mechanics of avoiding it are unglamorous and mostly about where knowledge is allowed to accumulate.",
        "We work in your repositories, your cloud accounts and your ticketing system. Decisions get written down where your team can find them. Your engineers review our pull requests — which is slower than reviewing each other's, and is the point.",
      ],
      [
        "Your repositories, your infrastructure, your accounts — nothing important only we can reach",
        "Architecture decisions recorded in your repo, not in our project notes",
        "Your engineers on our pull requests, from the first week",
        "Named people, not a rotating pool — continuity is most of the value",
        "Notice period and handover scope agreed at the start, not negotiated at the end",
      ],
    ),

    faq("Common questions", [
      {
        q: "How do you handle timezone differences?",
        a: "We overlap with your working hours for the things that need synchrony — design discussions, incidents, cut-overs — and work asynchronously for the rest. Operating from California and Dubai covers US and Gulf hours. If your team is elsewhere, we say honestly how much overlap you would actually get rather than promising follow-the-sun coverage.",
      },
      {
        q: "What happens if we want to stop?",
        a: "You give notice, we run the handover we agreed at the start, and you keep everything. Because the work already lives in your systems and your engineers have been reviewing it, there is no extraction project. A vendor who needs one has been accumulating knowledge in the wrong place.",
      },
      {
        q: "Who owns the code and the IP?",
        a: "You do, from the moment it is written, in your repository. We do not retain licences to work produced for you, and we do not reuse client-specific code elsewhere. Anything we bring that is genuinely ours is named in the contract before it goes near your codebase.",
      },
      {
        q: "How long before a new engineer is productive?",
        a: "Two to four weeks for meaningful contribution on a system of ordinary complexity, longer on a large undocumented estate. We would rather quote that honestly than have someone shipping in week one against constraints they have not learned yet.",
      },
      {
        q: "Is this cheaper than hiring?",
        a: "Per hour, often not. What it changes is commitment and time to start — you get senior capacity in weeks without a permanent headcount decision, and you can stop. For a long-term core capability, hiring is usually the better answer and we will say so.",
      },
    ]),
  ],
});

/* -------------------------- ui-ux-design-services -------------------------- */

write({
  slug: "ui-ux-design-services",
  type: "service",
  title: "Product Design",
  metaTitle: "UI/UX and Product Design | Maplecode",
  description:
    "Interface and interaction design for software people use all day — complex workflows, real data volumes, and accessibility treated as a requirement rather than a phase.",
  hero: {
    eyebrow: "Services",
    title: "Product Design",
    lead: [
      "Design debt does not show up as ugly screens. It shows up as support tickets, abandoned workflows, and a training document that exists because the interface could not explain itself.",
    ],
  },
  sections: [
    prose("Design that survives implementation", [
      "A design that ignores the constraints of the system behind it gets redesigned by whichever engineer is closest to the deadline. That is where consistency actually dies — not in the design review, but at five o'clock on the Thursday before release, when a screen needs an empty state nobody drew.",
      "So we design the states that make software real: loading, empty, partial, error, too-much-data, permission-denied. They are most of the work and almost none of the portfolio, and getting them wrong is what makes an otherwise good product feel unreliable.",
    ]),

    items("Where we work", [
      {
        title: "Complex internal tools",
        text: "Software operators use for hours a day, where keyboard efficiency and information density matter more than a first impression.",
      },
      {
        title: "Design systems",
        text: "Components, tokens and rules built alongside the code that implements them, so the library and the product do not drift apart within two releases.",
      },
      {
        title: "Workflow and process design",
        text: "Multi-step, multi-role flows with approvals and exceptions, where the hard part is the path that goes wrong rather than the happy one.",
      },
      {
        title: "Data-heavy interfaces",
        text: "Tables, filters, dashboards and reporting designed against realistic volumes, because a layout that works with twelve rows often fails with twelve thousand.",
      },
      {
        title: "Accessibility remediation",
        text: "Auditing an existing product against WCAG and fixing what is found, prioritised by who is actually blocked rather than by rule count.",
      },
      {
        title: "Research when the answer is not obvious",
        text: "Interviews and usability testing where a decision is expensive and genuinely contested. Not as a formality when everyone already agrees.",
      },
    ]),

    prose(
      "Accessibility is a requirement, not a phase",
      [
        "Treated as a late audit, accessibility becomes a list of contrast failures and missing labels bolted onto finished screens. Treated as a constraint from the first wireframe, it costs very little and produces better software for everyone — keyboard navigation and clear focus order help your power users as much as your screen-reader users.",
        "We design to WCAG 2.2 AA and test with keyboard and screen reader before handover rather than after. Where a genuine tension exists between an accessible pattern and a visual intention, we will name it and let you decide, rather than quietly choosing the visual.",
      ],
      [
        "WCAG 2.2 AA as the working standard, not the stretch goal",
        "Every interactive state designed: focus, hover, disabled, error, loading",
        "Keyboard and screen-reader testing before handover",
        "Components handed over as design and implementation together",
        "Copy written with the design — placeholder text hides real problems",
      ],
    ),

    faq("Common questions", [
      {
        q: "Do you design marketing websites?",
        a: "Rarely, and it is not what we are best at. Our work is software people use repeatedly — internal tools, operator consoles, complex product surfaces. A brand site has different priorities and a specialist studio will serve you better.",
      },
      {
        q: "Can you work with our existing design system?",
        a: "Yes, and usually that is the right call. Extending a system your team already knows beats introducing a second vocabulary. If it has structural problems we will say what they are and what fixing them costs, then work within it if you would rather not.",
      },
      {
        q: "How do you hand designs over to engineers?",
        a: "As component specifications with states, behaviour and edge cases, alongside the design files. Our designers and engineers work in the same team, so ambiguity gets resolved in conversation during the build rather than guessed at from a file.",
      },
      {
        q: "Do you do user research?",
        a: "When the decision warrants it. Research that confirms what everyone already believes is expensive theatre. Research that settles a genuine, costly disagreement — which of two models matches how people actually work — earns its cost several times over.",
      },
      {
        q: "What if we only need design, not engineering?",
        a: "That is fine and fairly common. The one thing we would ask for is access to whoever will implement it, so the handover is a conversation rather than a document thrown over a wall.",
      },
    ]),
  ],
});

/* --------------------------- managed-it-services --------------------------- */

write({
  slug: "managed-it-services",
  type: "service",
  title: "Managed Services",
  metaTitle: "Managed Services and Application Support | Maplecode",
  description:
    "Ongoing operation of software we or others built — on-call, patching, cost control and incident response, priced so that fixing root causes is in our interest too.",
  hero: {
    eyebrow: "Services",
    title: "Managed Services",
    lead: [
      "Most support contracts are priced on ticket volume or headcount, which quietly pays the vendor for the problem to persist. Worth understanding how yours is structured before asking why the same incident keeps recurring.",
    ],
  },
  sections: [
    prose("Incentives decide whether support improves anything", [
      "A team paid per ticket has no reason to eliminate the ticket. A team paid for a fixed roster has no reason to reduce the roster. Neither is dishonest; both produce operations that stay busy and never get better, because the arrangement rewards throughput rather than the absence of work.",
      "We would rather agree what good looks like — incident rate, time to recovery, change failure rate — and be measured on it. That makes eliminating a recurring failure our problem rather than a reduction in our billing, and it makes the numbers a shared artefact instead of something we report about ourselves.",
    ]),

    items("What we operate", [
      {
        title: "Application support",
        text: "Owning running software, including systems we did not build. Starts with reconstructing how it actually works, since that is usually undocumented.",
      },
      {
        title: "Cloud operations",
        text: "Infrastructure, scaling and platform maintenance across AWS, Azure and GCP, with changes made through pipelines rather than by hand in a console.",
      },
      {
        title: "On-call and incident response",
        text: "A rotation with defined severities and escalation. Every significant incident gets a written review that names causes rather than people.",
      },
      {
        title: "Patching and upgrades",
        text: "Dependency and runtime currency handled continuously. Deferred upgrades do not disappear; they turn into a forced migration at the worst possible moment.",
      },
      {
        title: "Cost management",
        text: "Finding and removing the spend nobody owns — idle environments, oversized instances, storage tiers nobody revisited since launch.",
      },
      {
        title: "Monitoring that means something",
        text: "Alerts tied to user-visible symptoms rather than to every metric a dashboard can emit. An alert nobody acts on is training people to ignore alerts.",
      },
    ]),

    prose(
      "What we ask for in return",
      [
        "Operating software well needs authority to change it. A support arrangement where the vendor can restart a service but cannot fix the bug causing the restarts produces exactly the treadmill both sides complain about.",
        "So we ask for the ability to raise and ship fixes, and a budgeted share of capacity spent on reducing future work rather than servicing today's. Without that second thing, an operations engagement only ever absorbs load.",
      ],
      [
        "Agreed severity levels and response targets, in writing",
        "Written incident reviews, shared, focused on cause",
        "A standing share of capacity for prevention, not just response",
        "Access to fix root causes, not only to restart things",
        "Runbooks kept current in your repository, so you can leave",
      ],
    ),

    faq("Common questions", [
      {
        q: "Will you support software you did not build?",
        a: "Yes, and it is a large part of this work. It starts with a discovery period to establish how the system behaves, what its failure modes are, and what is undocumented — before we accept an availability target. Committing to numbers for a system we have not read would be guessing.",
      },
      {
        q: "What response times can you commit to?",
        a: "That depends on severity definitions and the hours you need covered, and it is a contractual conversation rather than a marketing number. We will not quote a blanket figure here, because a response target detached from what counts as severity one is meaningless.",
      },
      {
        q: "How is this priced?",
        a: "A fixed monthly fee for an agreed scope, rather than per ticket. Per-ticket pricing pays us to leave the cause in place. Where volume genuinely varies we agree a band and revisit it, instead of quietly billing more when your system misbehaves.",
      },
      {
        q: "Do we lose control of our systems?",
        a: "No. Access is yours to grant and revoke, changes go through your review process, and runbooks live in your repository. The test we hold ourselves to: if you moved to another provider next quarter, they should be able to pick it up from what is written down.",
      },
      {
        q: "Can you take over from an existing provider?",
        a: "Yes. Expect a transition period where both arrangements overlap — attempting a clean switch on a system you have not yet operated is how outages happen. We will map what the outgoing provider knows before, not after, they leave.",
      },
    ]),
  ],
});

console.log("batch 1 (services) written");
