/**
 * Company pages. `about-us` had three sections and no FAQ, which made it the
 * thinnest page on the site despite being the one people read before writing
 * to you. Each company page gains the shape it was missing.
 *
 * Nothing here asserts tenure, team size, certifications or client counts —
 * see the confirmed-facts table in docs/HANDOFF.md. Where a question invites a
 * claim Maplecode cannot make, the answer says so.
 *
 * Idempotent — re-running replaces the sections it owns, matched by heading.
 *
 *   node scripts/content-company.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIR = new URL("../src/content/pages/", import.meta.url).pathname;

const gen = (heading, extra) => ({
  kind: "generic",
  heading,
  paragraphs: [],
  bullets: [],
  images: [],
  ...extra,
});

const faq = (faqs) => ({
  kind: "faq",
  heading: "Common questions",
  paragraphs: [],
  bullets: [],
  images: [],
  faqs,
});

const CONTENT = {
  "about-us": {
    insert: [
      gen("Ground rules we work to", {
        items: [
          { title: "Your accounts", text: "Repositories, infrastructure and credentials stay yours throughout. Nothing important lives in ours, so ending the engagement is an administrative act rather than a migration." },
          { title: "No proprietary framework", text: "We do not build on a delivery platform of our own that you would have to keep licensing. Everything we leave behind runs on tools you can hire for." },
          { title: "Named people", text: "The engineers who scope the work do the work. No handoff from a sales team to a delivery team you have not met." },
          { title: "Written decisions", text: "Architecture decisions are recorded in your repository, with the options rejected and why. It is the cheapest thing we do and the one that ages best." },
        ],
      }),
      gen("When not to hire us", {
        paragraphs: [
          "We are a small senior team with no bench. If you need a large number of engineers quickly, or fixed scope against a fixed date against a fixed budget, we are the wrong shape and we would rather say so on the first call than discover it in month three.",
          "We also hold no certifications — not ISO 27001, not SOC 2, not CMMI. Where procurement requires them, that is a hard stop. We will not imply otherwise, and if a supplier tells you a penetration test report is equivalent, get a second opinion.",
        ],
      }),
    ],
    faq: faq([
      { q: "How big is the team?", a: "Small and senior, by design. We staff engagements with the people who scoped them, which limits how many we can run at once. If a supplier's answer to this question is a headcount number, ask how many of those people would be on your project." },
     { q: "What happens to the code and the infrastructure?", a: "They are yours from the first commit, in your accounts. Handover is a deliverable with a date, not a phase we get to if the budget survives — and it includes a week where your engineers ship a real change while we watch." },
      { q: "Can you take over a system somebody else built?", a: "Often, yes, and it is a large part of what we do. The first two weeks are reading, running and writing down what is actually there. If the honest conclusion is that the system should be replaced rather than inherited, we will say so before you commit to a year of maintenance." },
    ]),
  },

  "engagement-models": {
    insert: [
      gen("How an engagement runs", {
        items: [
          { title: "A call, not a deck", text: "You describe the system and the constraint. We say what we would do first, what we would not do at all, and whether we are the right people. Sometimes the answer is no, and that call is free." },
          { title: "Discovery, if it is warranted", text: "Two to four weeks, paid, ending in a written plan with a shape and a number. If the plan concludes the project should not go ahead, the engagement can end there and you have saved a great deal more than it cost." },
          { title: "A small first slice", text: "Something real, deployed to your infrastructure inside the first few weeks. It proves the pipeline, the access and the working relationship while the stakes are still low." },
          { title: "Cycles in the open", text: "Weekly, against real data, with your engineers reviewing our pull requests from the first one. Nothing is demonstrated on a branch that has not been deployed." },
          { title: "A handover with a date", text: "Agreed at the start, not negotiated at the end. Your team runs a change end to end while we are still available to answer questions." },
        ],
      }),
    ],
  },

  partnership: {
    insert: [
      gen("Ground rules we work to", {
        items: [
          { title: "Your client stays your client", text: "We do not approach your clients during an engagement or after it. If that needs to be contractual, we will sign it." },
          { title: "Visible or invisible, your call", text: "We can work under your brand or alongside it. What we will not do is claim credit for work delivered under yours." },
          { title: "One escalation path", text: "A named person on each side. Partnerships fail on ambiguity about who decides, far more often than on engineering." },
          { title: "Written scope boundaries", text: "Where our responsibility ends and yours begins, agreed before delivery starts, because that is the seam every dispute forms along." },
        ],
      }),
    ],
  },

  "engineering-from-california": {
    insert: [
      gen("Ground rules we work to", {
        items: [
          { title: "Working hours", text: "Pacific business hours, with the overlap that makes a design decision a conversation rather than a next-day email." },
          { title: "Data residency", text: "Where regional storage is a requirement, it is settled in the architecture at the start rather than discovered at a compliance review." },
          { title: "Your infrastructure", text: "Work happens in your accounts and your repositories, under your access policies, wherever the engineer sits." },
          { title: "One team", text: "The office decides the working hours, not the standard of the work or who is accountable for it." },
        ],
      }),
    ],
  },

  "engineering-from-dubai": {
    insert: [
      gen("Ground rules we work to", {
        items: [
          { title: "Working hours", text: "Gulf business hours, including a working week that matches the region's rather than fighting it." },
          { title: "Data residency", text: "In-region storage requirements are treated as an architecture input from day one, not as a late constraint on a finished design." },
          { title: "Your infrastructure", text: "Your accounts, your repositories, your access policies — the location changes the hours, not the arrangement." },
          { title: "Language of record", text: "Documentation and decision records in English, with the interface language decided by who uses the software." },
        ],
      }),
    ],
  },
};

const OWNED = ["Ground rules we work to", "When not to hire us", "How an engagement runs"];

let touched = 0;
for (const [slug, spec] of Object.entries(CONTENT)) {
  const file = join(DIR, `${slug}.json`);
  const page = JSON.parse(readFileSync(file, "utf8"));

  const base = page.sections.filter((s) => !OWNED.includes(s.heading));
  const faqAt = base.findIndex((s) => s.kind === "faq");
  const existingFaq = faqAt > -1 ? base.splice(faqAt) : [];
  const tail = spec.faq ? [spec.faq] : existingFaq;

  page.sections = [...base, ...spec.insert, ...tail];
  writeFileSync(file, JSON.stringify(page, null, 2) + "\n");
  touched++;
}

console.log(`company pages restructured: ${touched}`);
