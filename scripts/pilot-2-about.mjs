/**
 * Pilot 2 of 5 — about-us. The page a buyer checks to decide whether to believe the rest.
 *
 * Removed: "Trusted Excellence" (empty); a stats block claiming "100M+ Users Impacted"
 * and "25+ Years of Innovation" (both escaped the Phase 0 sweep — no first-person marker
 * in the string); a "Trusted by Leading Brands & Partners" logo section asserting
 * "premier partner" status and "lasting relationships with global brands"; and a Mission
 * section whose first paragraph was about EdTech software, evidently pasted from another
 * page.
 *
 * The values section is gone as a list of adjectives. Nobody has ever been persuaded by
 * a company asserting "Integrity: we do what's right, always." What replaces it states
 * the same commitments as things that are checkable.
 */
import { writeFileSync } from "node:fs";

const page = {
  slug: "about-us",
  type: "company",

  title: "About Maplecode",
  metaTitle: "About Maplecode — Senior Engineering Teams",
  description:
    "An engineering partner built around senior teams, documented handover and honest scoping. What we do, how we work, and what we will not claim.",
  ogImage: "",

  hero: {
    title: "About Maplecode",
    lead: [
      "Senior engineers who take ownership of the work most teams route around — legacy migration, data correctness, and the release risk that comes with both. We build systems your own engineers can run without us.",
    ],
    bgImage: "/images/herosection.webp",
  },

  sections: [
    {
      kind: "generic",
      heading: "What we are",
      paragraphs: [
        "Maplecode is an engineering firm. We design, build and modernize enterprise software — AI systems, cloud platforms, data pipelines, and the unglamorous integration work that decides whether any of it holds up in production.",
        "We are a young company staffed by engineers who are not. Most of our team has spent a decade or more inside regulated industries — banking, healthcare, public sector — where a bad release is an incident report rather than a rollback. That is the experience we sell. We would rather you judge it from how precisely we discuss your problem than from a number on a slide.",
      ],
      bullets: [],
      images: [],
    },

    {
      kind: "generic",
      heading: "How we work",
      paragraphs: [],
      bullets: [],
      images: [],
      bgImage: "/images/scrollbg.webp",
      items: [
        {
          title: "Senior people on the actual work",
          text: "The engineers in your architecture review are the engineers writing the code. No pyramid where experienced staff win the work and juniors deliver it.",
        },
        {
          title: "Scoped honestly, including the parts we would skip",
          text: "We say which pieces of a proposal we think are not worth funding. A smaller engagement that works is better business for us than a large one that disappoints.",
        },
        {
          title: "Reversible increments",
          text: "Work ships in slices that can be rolled back. You get something usable before the programme ends, and a wrong decision costs a sprint.",
        },
        {
          title: "Handover as a deliverable",
          text: "Runbooks, rehearsed on-call, and your engineers owning parts of the build from the start. If leaving us would strand you, we designed it wrong.",
        },
        {
          title: "Your code, your infrastructure, your accounts",
          text: "We work in your repositories and your cloud accounts. Nothing important lives somewhere only we can reach.",
        },
      ],
    },

    {
      kind: "generic",
      heading: "What we will not claim",
      paragraphs: [
        "We hold no certifications, and we do not describe ourselves as certified. We engineer to ISO 27001, SOC 2, HIPAA and PCI-DSS requirements, and we support clients through their own audits — that is a service, not a credential we are borrowing.",
        "We will not show you a logo wall of companies that are not our clients, or a case study we cannot name a reference for. When we have work we are permitted to describe, it will appear here with the client's written permission and not before. Until then, ask us technical questions — that is the more reliable test anyway.",
      ],
      bullets: [],
      images: [],
    },

    {
      kind: "generic",
      heading: "Where we are",
      paragraphs: [
        "We operate from California and Dubai, which covers US and Gulf business hours between them. Teams work in your timezone for the parts that need it — design reviews, incidents, cut-over nights — rather than asking you to meet ours.",
      ],
      bullets: [],
      images: [],
      bgImage: "/images/bg-white.webp",
    },

    {
      kind: "cta",
      heading: "Talk to an engineer",
      paragraphs: [
        "Not a sales call. Describe what you are building or what is breaking, and we will tell you how we would approach it — and if it is not work for us, who it is work for.",
      ],
      bullets: [],
      images: [],
    },
  ],
};

writeFileSync(
  "/home/fiftyfive/Documents/seasia-site/maplecode/src/content/pages/about-us.json",
  `${JSON.stringify(page)}\n`,
);
console.log(`about-us: 7 → ${page.sections.length} sections`);
