/**
 * Phase 3b, batch 4 — company pages, and about-us aligned to the canonical shape.
 *
 * The two location pages were previously the same page with the city name swapped, which
 * is both weak content and a duplicate-content problem. Each now says what is actually
 * specific to operating there — working week, regulator, data residency, timezone overlap.
 *
 * about-us gets hero.eyebrow and loses its cta section: PageTemplate renders CTASection
 * itself, so an in-content cta produced two calls to action stacked together.
 *
 *   node scripts/rewrite-company.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const pagePath = (slug) => join(ROOT, "src/content/pages", `${slug}.json`);

const write = (page) => {
  writeFileSync(pagePath(page.slug), `${JSON.stringify(page)}\n`);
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

/* ---------------------------- about-us alignment ---------------------------- */

{
  const doc = JSON.parse(readFileSync(pagePath("about-us"), "utf8"));
  doc.hero.eyebrow = "Company";
  const before = doc.sections.length;
  doc.sections = doc.sections.filter((s) => s.kind !== "cta");
  writeFileSync(pagePath("about-us"), `${JSON.stringify(doc)}\n`);
  console.log(
    `  about-us — added hero.eyebrow, dropped in-content cta (${before} → ${doc.sections.length} sections)`,
  );
}

/* ----------------------------- engagement-models ---------------------------- */

write({
  slug: "engagement-models",
  type: "company",
  title: "How we engage",
  metaTitle: "Engagement Models | Maplecode",
  description:
    "Fixed price, time and materials, embedded team or managed service — what each model rewards, what it costs you, and which one we would recommend.",
  hero: {
    eyebrow: "Company",
    title: "How we engage",
    lead: [
      "A commercial model is not an administrative detail. It decides what both sides are rewarded for, and most disappointing engagements can be traced back to a structure that quietly paid someone for the wrong thing.",
    ],
  },
  sections: [
    prose("The model shapes the behaviour", [
      "Fixed price rewards a supplier for narrowing scope and resisting change. Time and materials rewards duration. Per-ticket support rewards recurring tickets. None of this requires bad faith — it is simply what the incentive is, and over a long engagement incentives win against good intentions.",
      "The useful response is to pick the model that fits the shape of the uncertainty, and to say out loud what it will push us toward. Where a model's incentive works against you, that is worth naming in the contract rather than discovering in month four.",
    ]),

    items("The four we use", [
      {
        title: "Fixed price",
        text: "Suits genuinely well-defined work — a migration with a known inventory, a bounded integration. Requires enough discovery to price honestly, and makes change requests adversarial by design. We will decline fixed price on work that is not actually specified.",
      },
      {
        title: "Time and materials",
        text: "Suits work where the requirements will move, which is most product development. Needs a cap or a review cadence so it does not become open-ended, and it puts the estimating risk on you rather than on us.",
      },
      {
        title: "Embedded team",
        text: "A monthly rate for named people working inside your process, managed by your leads. Best when the work is continuous and priorities shift week to week. Predictable cost, and you carry the direction.",
      },
      {
        title: "Managed service",
        text: "A fixed monthly fee for operating something to agreed measures, rather than per ticket. Priced so that eliminating a recurring failure is in our interest too.",
      },
    ]),

    prose(
      "How we choose one with you",
      [
        "The question we ask first is how much is genuinely unknown. High uncertainty and fixed price is a trap for both sides — we pad the estimate, you pay for the padding, and every discovery becomes a negotiation. Low uncertainty and time and materials means you carry a risk you did not need to.",
        "Where uncertainty is high but a fixed cost is genuinely required, the honest structure is a paid discovery phase that ends in a real estimate, with no obligation to continue with us. That is usually two to four weeks and it is the only way a fixed price on unfamiliar work means anything.",
      ],
      [
        "Discovery phase priced separately, with no obligation to continue",
        "Named people, not a rotating pool",
        "Change handled by an agreed cadence rather than by exception",
        "Notice period and handover scope agreed at the start",
        "Your repositories, your accounts, your infrastructure throughout",
      ],
    ),

    faq([
      {
        q: "Will you do fixed price?",
        a: "For genuinely specified work, yes. For product development with moving requirements we will usually decline, because pricing it fixed means either padding the number or arguing about scope later. Where you need cost certainty on unfamiliar work, we would propose paid discovery first, then a fixed price on what that produces.",
      },
      {
        q: "What is the smallest engagement you take?",
        a: "A two-to-four week assessment or discovery piece. Below that we cannot learn enough about your system to be useful, and you would be paying for our ramp-up. If you need a few hours of advice, ask — that conversation is usually free and sometimes ends with us saying you do not need us.",
      },
      {
        q: "Can we change models partway?",
        a: "Yes, and it is common — discovery on time and materials, then a fixed-price build, then a managed service. We would rather restructure at a natural boundary than keep a model that has stopped fitting the work.",
      },
      {
        q: "What happens if we want to stop early?",
        a: "You give the agreed notice and we run the agreed handover. Because work lives in your systems and your engineers review it throughout, there is no extraction project. If leaving us would be difficult, we designed the engagement badly.",
      },
    ]),
  ],
});

/* -------------------------------- partnership -------------------------------- */

write({
  slug: "partnership",
  type: "company",
  title: "Partnerships",
  metaTitle: "Partnerships | Maplecode",
  description:
    "How we work alongside agencies, software vendors and consultancies — delivery capacity, joint bids and white-label engineering, with clear rules on client ownership.",
  hero: {
    eyebrow: "Company",
    title: "Partnerships",
    lead: [
      "Partner with a team that builds what it sells. Joint delivery, shared roadmaps, and engineers who show up to your architecture reviews rather than sending a summary afterwards.",
    ],
  },
  sections: [
    prose("What we are useful for", [
      "Most partnerships that work are simple: one side has the client relationship and the domain understanding, the other has engineering capacity that can be trusted in front of that client. Problems start when the boundary is vague — when it is unclear who owns the relationship, who carries delivery risk, and who the client thinks they are buying from.",
      "So we would rather agree that explicitly and early. We are comfortable being invisible behind your brand, and comfortable being named. What we will not do is use your client relationship as a route to our own, and that is a term in the agreement rather than an assurance.",
    ]),

    items("How partnerships work", [
      {
        title: "Delivery capacity",
        text: "You hold the client and the scope; we supply engineers who work to your standards and your process. Named people, and continuity across the engagement.",
      },
      {
        title: "White-label engineering",
        text: "We deliver under your brand and stay out of client-facing communication entirely. Documentation and code are written to be handed to you, not to require us.",
      },
      {
        title: "Joint bids",
        text: "We contribute the technical response, estimates and architecture to work you are pursuing, on an agreed basis whether or not it is won.",
      },
      {
        title: "Specialist support",
        text: "You lead delivery and bring us in for a specific problem — a migration, a performance issue, a security remediation — for a bounded period.",
      },
      {
        title: "Referral, in both directions",
        text: "Work arrives that is not ours to do, and we would rather send it somewhere good than take it. We expect the same in return, and neither direction is conditional on the other.",
      },
    ]),

    prose(
      "What we ask for, and what we commit to",
      [
        "The two things that make a technical partnership work are access and honesty about capacity. We need to talk to whoever understands the client's actual constraints, because working from a filtered brief is how technically correct and practically useless gets delivered. And we will tell you when we do not have the right people available, rather than taking the work and staffing it thinly.",
        "In return we do not approach your clients, we do not reuse client-specific code across engagements, and we say early when we think a piece of work is wrong rather than after it has been sold.",
      ],
      [
        "Client relationships stay yours — a contractual term, not a courtesy",
        "Direct access to whoever holds the real constraints",
        "An honest answer on availability, including no",
        "No reuse of client-specific work between partners",
        "Concerns about scope raised before a bid, not during delivery",
      ],
    ),

    faq([
      {
        q: "Do you work under our brand?",
        a: "Yes, entirely, if that is what the relationship needs. We can stay out of client-facing communication, deliver into your repositories, and write documentation in your voice. We can equally be named as a subcontractor where the client prefers transparency — your call.",
      },
      {
        q: "Will you approach our clients?",
        a: "No, and it is a term in the agreement with a defined period rather than a verbal assurance. A partnership where the delivery partner is a competitive risk is not worth either side's time.",
      },
      {
        q: "How quickly can you staff a project?",
        a: "Two to four weeks for most requests, longer for scarce specialisms. If we cannot staff something properly we will say so at the point you ask, because a partner discovering that after committing to a client has a much worse problem than a declined request.",
      },
      {
        q: "Are you a reseller for cloud or software vendors?",
        a: "No. We hold no reseller agreements and take no commission on licences or cloud spend, which means our architecture recommendations are not influenced by what we would earn on them. Where a vendor's product is genuinely the right answer we will say so, and you buy it directly.",
      },
    ]),
  ],
});

/* ----------------------------------- Dubai ---------------------------------- */

write({
  slug: "custom-software-development-company-dubai",
  type: "company",
  title: "Software engineering in Dubai",
  metaTitle: "Software Development Company in Dubai, UAE | Maplecode",
  description:
    "Engineering teams working from Dubai — GCC business hours, UAE data residency, Arabic and RTL support, and the regulatory context that shapes regional builds.",
  hero: {
    eyebrow: "Company",
    title: "Software engineering in Dubai",
    lead: [
      "Our Dubai office covers Gulf business hours, which matters more than it sounds: a design decision that needs your team and ours in the same conversation is the difference between a same-day answer and a three-day round trip.",
    ],
  },
  sections: [
    prose("What being here actually changes", [
      "Plenty of firms list a Dubai address. The parts that make a practical difference are unglamorous: overlapping working hours, awareness that the regional working week does not always match the calendar your offshore team uses, and having sat in a room with a UAE regulator's requirements rather than reading about them.",
      "It also changes what we assume about the build. Arabic support is not a late localisation task — right-to-left layout affects component design, iconography and data entry from the first wireframe, and retrofitting it is disproportionately expensive. If your users include Arabic speakers, that is a design constraint rather than a translation step.",
    ]),

    items("What we work on regionally", [
      {
        title: "Financial services and fintech",
        text: "Payments and lending platforms built for regional schemes and the reporting obligations that come with a UAE licence.",
      },
      {
        title: "Government and semi-government",
        text: "Citizen and enterprise systems where data residency and procurement rules shape the architecture before anything is designed.",
      },
      {
        title: "Logistics and trade",
        text: "Freight, customs and port-adjacent systems, where the integration surface is regional and the documents are unforgiving.",
      },
      {
        title: "Retail and hospitality",
        text: "Commerce and booking platforms with multi-currency, multi-language and regional payment method support.",
      },
      {
        title: "Bilingual product work",
        text: "Arabic and English interfaces where RTL is designed in rather than bolted on, including mixed-direction content.",
      },
      {
        title: "Cloud with residency constraints",
        text: "Architectures constrained to UAE regions, including the exit and oversight evidence regulators expect.",
      },
    ]),

    prose(
      "Working across the region",
      [
        "The practical constraint on a Gulf engagement is usually the working week rather than the timezone. Where your organisation runs a Sunday-to-Thursday week and part of a delivery team does not, Thursday afternoon and Friday become a scheduling problem, and it is better resolved as a working agreement at the start than absorbed as friction for a year.",
        "We also plan for Ramadan and the Eid holidays as fixed constraints rather than surprises, because pace and availability genuinely change and a schedule that ignores them is a schedule that slips.",
      ],
      [
        "Gulf business hours covered from Dubai, with US hours from California",
        "Working-week overlap agreed explicitly at engagement start",
        "Ramadan and Eid planned into the schedule, not discovered in it",
        "Arabic and RTL treated as a design constraint from the first wireframe",
        "Data residency established with your compliance function before design",
      ],
    ),

    faq([
      {
        q: "Do you have people in Dubai, or just an address?",
        a: "People. It is one of our two locations, alongside California. For work with UAE regulatory or residency constraints, having engineers in the timezone who have dealt with those requirements is the substantive part — an address on a website is not.",
      },
      {
        q: "Can data stay inside the UAE?",
        a: "Yes, using UAE cloud regions, and for regulated workloads it is often mandatory. The constraint reaches further than storage location — it narrows which managed services are available and therefore the architecture. We establish your specific obligations with your compliance function before designing.",
      },
      {
        q: "Do you build Arabic-language applications?",
        a: "Yes, with right-to-left layout treated as a design constraint from the start. Adding RTL to a finished left-to-right product is substantially more work than designing for both, because it affects layout, components, iconography and input handling rather than just text.",
      },
      {
        q: "Can you work with clients elsewhere in the GCC?",
        a: "Yes — Saudi Arabia, Qatar, Bahrain, Oman and Kuwait are all within a workable distance and timezone. Each has its own data and licensing rules, so we would confirm the specifics for your jurisdiction rather than assuming UAE requirements transfer.",
      },
    ]),
  ],
});

/* --------------------------------- California -------------------------------- */

write({
  slug: "software-development-company-california",
  type: "company",
  title: "Software engineering in California",
  metaTitle: "Software Development Company in California | Maplecode",
  description:
    "Engineering teams working from California — US business hours, CCPA and CPRA obligations designed in, and senior engineers available for the whole working day.",
  hero: {
    eyebrow: "Company",
    title: "Software engineering in California",
    lead: [
      "Our California office exists so that US clients get senior engineers during their own working day, rather than a handover note written eight hours earlier by someone who has since gone to bed.",
    ],
  },
  sections: [
    prose("Overlap is the whole point", [
      "The recurring complaint about distributed engineering is not quality. It is latency — a question asked at eleven in the morning that gets answered overnight, so a day's progress becomes two. For work where requirements are still moving, that compounds into weeks.",
      "Being in-timezone removes it for the things that need synchrony: design decisions, incident response, cut-over nights, and the conversation where someone realises the requirement was misunderstood. Everything else genuinely works asynchronously, and we would rather use overlap for the parts that need it than hold status meetings with it.",
    ]),

    items("What we work on here", [
      {
        title: "Product engineering",
        text: "Building and scaling software products, including the unglamorous platform work that becomes urgent after growth.",
      },
      {
        title: "AI systems in production",
        text: "Moving models and retrieval systems from a working prototype to something with evaluation, cost control and failure handling.",
      },
      {
        title: "Cloud and platform work",
        text: "AWS, Azure and GCP architecture, migration and cost engineering, with spend made attributable before it is optimised.",
      },
      {
        title: "Healthcare and life sciences",
        text: "Systems under HIPAA obligations, where the integration surface across clinical systems is the hard part.",
      },
      {
        title: "Financial services",
        text: "Payments, lending and reporting systems where correctness and auditability are not negotiable.",
      },
      {
        title: "Modernising what already exists",
        text: "Incremental replacement of systems that work but cannot be changed safely, without a cutover weekend.",
      },
    ]),

    prose(
      "Privacy law is an architecture input",
      [
        "California's privacy regime gives residents rights to know what is held about them, to have it deleted, and to opt out of its sale or sharing. Those are engineering requirements, not policy documents. A system that cannot enumerate everywhere a person's data has been copied cannot honour a deletion request, however well-intentioned the privacy notice is.",
        "That is much cheaper designed in than retrofitted. Knowing where personal data lives, keeping it out of logs and analytics by construction, and having a deletion path that reaches derived datasets and backups are all straightforward decisions early and awkward projects later.",
      ],
      [
        "Personal data inventoried by design, so deletion requests can be honoured",
        "Deletion paths that reach derived data, caches and backups",
        "Personal data kept out of logs and telemetry by construction",
        "Consent and opt-out state stored as data, not scattered in code",
        "Obligations confirmed with your counsel — we are engineers, not lawyers",
      ],
    ),

    faq([
      {
        q: "What hours do your California engineers work?",
        a: "Pacific business hours, with the flexibility any engineering team needs around releases and incidents. Between California and Dubai we cover US and Gulf hours; if your team is in Europe we will say honestly how much genuine overlap you would get rather than claiming continuous coverage.",
      },
      {
        q: "Do you help with CCPA and CPRA compliance?",
        a: "We build the engineering capability the obligations require — data inventory, deletion that actually reaches derived data, consent state that is queryable, and audit evidence. What constitutes compliance for your business is a question for your counsel, and we work to what they determine.",
      },
      {
        q: "Are you only working with California clients?",
        a: "No. It is where part of the team is, not a restriction on who we work with. It happens to make US engagements easier, which is why the office exists.",
      },
      {
        q: "How do the two locations work together on one project?",
        a: "Usually one team with a single tech lead, not two teams with a handover. Where a project spans both, we keep ownership of any given component in one place — splitting a component across a large timezone gap is how context gets lost.",
      },
    ]),
  ],
});

console.log("batch 4 (company) written");
