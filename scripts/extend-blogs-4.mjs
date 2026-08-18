/**
 * All seven batch-4 posts landed under the 900-word floor. One more section each.
 *
 *   node scripts/extend-blogs-4.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const path = (slug) => join(ROOT, "src/content/blog", `${slug}.json`);

function extend(slug, beforeHeading, addition) {
  const post = JSON.parse(readFileSync(path(slug), "utf8"));
  const marker = `<h2>${beforeHeading}</h2>`;
  if (!post.bodyHtml.includes(marker)) throw new Error(`${slug}: marker missing`);
  post.bodyHtml = post.bodyHtml.replace(marker, `${addition.trim()}\n${marker}`);
  const words = (post.bodyHtml.replace(/<[^>]*>/g, " ").match(/[A-Za-z0-9'-]+/g) ?? []).length;
  post.readingTime = Math.max(1, Math.round(words / 220));
  writeFileSync(path(slug), `${JSON.stringify(post)}\n`);
  console.log(`  ${slug} — ${words} words${words < 900 ? "  ** STILL UNDER **" : ""}`);
}

extend(
  "website-development-cost",
  "How to get comparable quotes",
  `
<h2>Fixed price and time-and-materials price different risks</h2>
<p>A fixed price includes a contingency for everything the supplier cannot see, and on an underspecified brief that contingency is large. You are paying for their uncertainty, and if the project turns out to be simple you do not get the difference back.</p>
<p>Time and materials removes the contingency and moves the risk to you. It works when you trust the supplier and can supervise scope. It works badly when neither is true, because there is no natural brake.</p>
<p>The middle position that usually serves clients best is a paid discovery phase — a week or two producing a specification detailed enough to quote against — followed by a fixed price on that specification. You can take the specification elsewhere, which keeps the quote honest.</p>
<h2>Ask what happens when you disagree with a design</h2>
<p>Revision rounds are where budget disputes concentrate. A quote including "two rounds of revision" is meaningless without a definition of what a round is: a batch of comments, a wholesale direction change, or anything the client says after seeing it.</p>
<p>Worth agreeing up front what constitutes a change of scope versus a refinement, and what happens if the direction is wrong after the first presentation. Suppliers who have been doing this a while will have a clear answer, and the clarity of that answer tells you something about how the project will run.</p>
`,
);

extend(
  "telemedicine-apps",
  "Where to start",
  `
<h2>Scheduling is harder than a calendar</h2>
<p>Telemedicine scheduling has to reconcile clinician availability, licensing by patient location, appointment type, duration that varies by consultation reason, and buffer time for notes — while handling cancellations and no-shows, which run higher than in-person because the friction of not attending is lower.</p>
<p>Overbooking policies used in physical clinics do not transfer cleanly, because a video appointment cannot absorb a wait in the same way. What works better is short-notice fill from a waiting list, which requires a notification path and a patient willing to attend within the hour.</p>
<p>Timezone handling deserves specific attention. A patient booking while travelling, a clinician in another region, and daylight saving transitions between booking and appointment together produce a class of bugs that are embarrassing and entirely avoidable if times are stored with offsets from the start.</p>
<h2>Payment and coverage vary by jurisdiction</h2>
<p>Whether a remote consultation is reimbursed, at what rate, and under which conditions differs by payer and jurisdiction, and has changed repeatedly in recent years. Some require specific documentation of the consultation modality; some require the patient to be at a defined originating site.</p>
<p>That makes coverage rules configuration with an owner rather than logic in code, and it makes the claim record dependent on details — modality, duration, patient location — that must be captured during the consultation rather than reconstructed afterwards.</p>
`,
);

extend(
  "mvp-in-mobile-app-development",
  "The question the MVP should answer",
  `
<h2>Cross-platform is usually right for an MVP</h2>
<p>For a product whose purpose is to test demand, React Native or Flutter is generally the better trade. You reach both platforms for close to the cost of one, and if the answer is that nobody wants it, you have spent less finding out.</p>
<p>The exception is a product whose core value depends on a demanding platform capability — sustained camera processing, complex gestures, tight hardware integration. There the cross-platform layer becomes the constraint precisely where the product needs to be strongest, and you would be testing the wrong thing.</p>
<p>The other exception is team fluency. A team strong in Swift and Kotlin with no React experience will ship a native MVP faster than a cross-platform one, whatever the theoretical saving.</p>
<h2>Plan the second version before shipping the first</h2>
<p>An MVP that succeeds creates immediate pressure to add everything that was cut, usually on a codebase written for speed. That is the point at which teams either pay down deliberately incurred debt or build on top of it.</p>
<p>The useful discipline is recording what was cut and why, as you cut it — a short list of known shortcuts with a note on which will become expensive. It costs nothing during the build and turns an argument in month four into a prioritisation exercise.</p>
`,
);

extend(
  "best-javascript-frameworks",
  "A reasonable default",
  `
<h2>Build tooling changes more often than the framework</h2>
<p>Most upgrade pain in JavaScript projects arrives through the build pipeline rather than the framework. Bundlers, transpilers, test runners and their plugin ecosystems move quickly, and a project pinned to an old toolchain becomes progressively harder to update.</p>
<p>Choosing a framework with an official, maintained toolchain reduces this considerably. A hand-assembled build configuration is more flexible and becomes one person's specialist knowledge, which is a liability when that person moves on.</p>
<p>Worth budgeting a small amount of continuous time for dependency currency rather than allowing a two-year gap to accumulate. The gap is what turns routine updates into a project.</p>
<h2>TypeScript is effectively the default now</h2>
<p>All the major frameworks have good TypeScript support, and for anything more than one person will maintain it is the right choice. The value is less in catching type errors than in making refactoring tractable — a rename across a typed codebase is a compiler operation rather than a careful search.</p>
<p>Where frameworks differ is in how well their types express the framework's own behaviour. Some produce clear errors when you misuse an API; others produce inference failures that are difficult to read. That is worth five minutes of hands-on evaluation, because you will be reading those messages daily.</p>
`,
);

extend(
  "your-complete-guide-to-programming-frameworks",
  "The decision in one line",
  `
<h2>The build-your-own temptation</h2>
<p>Experienced teams periodically conclude that existing frameworks carry too much they do not need, and that a thin internal one shaped to their domain would be better. Sometimes that is correct. More often it underestimates what the framework was doing.</p>
<p>The parts that get rebuilt badly are the unglamorous ones: request lifecycle edge cases, security defaults, error handling, the hundred small behaviours a mature framework has accumulated from bugs reported by thousands of users. An internal framework starts clean and acquires those behaviours the hard way.</p>
<p>The other cost is documentation and onboarding. A mainstream framework has tutorials, answered questions and a hiring pool. An internal one has whoever wrote it, and their availability becomes a project risk.</p>
<h2>Longevity is a selection criterion</h2>
<p>Software outlives the enthusiasm that produced it. A framework choice is a bet on the project still being maintained, and still having a community, in five years.</p>
<p>The signals worth checking are unexciting: whether releases are regular rather than sporadic, whether there is more than one maintainer, whether it is backed by an organisation with a reason to keep funding it, and how previous major version transitions were handled. A framework that broke everything at version two without a migration path will probably do it again.</p>
<p>Popularity is a weak proxy for these but not a useless one, because a large user base makes abandonment less likely and makes your specific problem more likely to have been solved already.</p>
`,
);

extend(
  "credit-card-fraud-detection-with-machine-learning",
  "Explaining a decline",
  `
<h2>Regulatory context constrains the design</h2>
<p>Fraud decisions sit inside a regulatory frame that varies by market. Strong customer authentication requirements in some jurisdictions mandate additional verification for certain transactions, with defined exemptions that a risk-based system can claim — but claiming an exemption means being able to demonstrate the risk assessment that justified it.</p>
<p>Liability rules also shape the economics. Where liability shifts between issuer, acquirer and merchant depending on how a transaction was authenticated, the cost of a missed fraud is not uniform, and a model tuned on transaction value alone is optimising the wrong quantity.</p>
<p>This is worth establishing with your compliance function before setting thresholds, because the right operating point depends on who bears the loss.</p>
<h2>Feedback loops distort the training data</h2>
<p>A model in production shapes the data used to train its successor. Transactions it declines never complete, so you never learn whether they would have been fraudulent. Over successive retraining cycles the model becomes increasingly confident about a region of the input space it no longer observes.</p>
<p>The standard mitigation is to allow a small random sample through below the decline threshold, accepting some loss in exchange for unbiased labels. It feels wrong to approve transactions you believe are fraudulent, and it is what keeps the model honest over time.</p>
<p>Where that is commercially unacceptable, the alternative is to at least record what the model would have done under alternative thresholds, so future analysis can reason about the counterfactual rather than ignoring it.</p>
`,
);

extend(
  "healthcare-app-development-cost",
  "Where to spend and where not to",
  `
<h2>Operating cost continues after launch</h2>
<p>Healthcare applications carry ongoing costs that consumer software does not. Compliance evidence has to keep being produced. Interfaces break when the connected system upgrades, and you do not control that schedule. Access reviews and audit log retention continue indefinitely.</p>
<p>Clinical content — care pathways, drug information, coding sets — needs updating as guidance changes, and stale clinical content is a safety issue rather than a freshness one. If your product depends on it, someone has to own that update cycle.</p>
<p>A reasonable planning assumption is that annual running cost is a substantial fraction of the original build, higher than for comparable non-healthcare software. Budgets that treat launch as the end of spending tend to be the ones where interfaces quietly stop working.</p>
<h2>Procurement lengthens the timeline more than engineering does</h2>
<p>Selling into healthcare organisations involves information governance review, security assessment, clinical safety review and often a formal procurement process. Each has its own queue, and they frequently run in sequence rather than in parallel.</p>
<p>The engineering consequence is that evidence needs to exist before the review rather than being produced in response to it. Security documentation, data flow diagrams, a data protection impact assessment and a clinical safety case are all artefacts that take time and are best produced alongside the build.</p>
<p>Teams that plan for a launch date without accounting for these are usually the ones whose product is finished for months before anyone can use it.</p>
`,
);

console.log("batch 4 extensions applied");
