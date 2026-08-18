/**
 * Batch 2 posts all landed under the 900-word floor in docs/content-style-guide.md.
 * Each gains one more substantive section — an additional real point, not padding.
 *
 *   node scripts/extend-blogs-2.mjs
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
  console.log(`  ${slug} — ${words} words`);
}

extend(
  "hospital-inventory-management-software",
  "What to build first",
  `
<h2>Substitutions break the catalogue</h2>
<p>Supply disruption is routine, and the operational response is substitution: a different manufacturer's equivalent arrives and gets used in place of the usual item. Inventory systems generally model catalogue items as distinct, unrelated records, so a substitution looks like the original stockpiling out while an unfamiliar item appears.</p>
<p>The consequences compound. Consumption history splits across two records, so forecasting for both is wrong. Par levels for the original keep triggering reorders for something unavailable. Reporting on usage by category undercounts, because the substitute was never mapped to the category.</p>
<p>Modelling equivalence explicitly — a clinical equivalence group above the catalogue item — fixes all three at once. It also gives purchasing something useful: the ability to see what was actually consumed for a clinical purpose regardless of which manufacturer supplied it that month.</p>
<h2>Counting is a control, and it needs to be cheap</h2>
<p>Every inventory system drifts, so every one needs physical verification. The usual approach is a full annual count, which is disruptive, expensive, and produces a single large correction that tells you nothing about when the drift happened.</p>
<p>Cycle counting — small, frequent counts of a rotating subset, weighted toward high-value and high-movement locations — catches drift while it is still small and identifies where it originates. It is also more likely to actually happen, because counting one shelf is a task somebody can fit into a shift.</p>
<p>The software requirement is modest: generate the count list, accept the result on a mobile device, record the variance rather than silently overwriting, and trend variance by location. That last part is what turns counting from an accounting exercise into a diagnostic.</p>
`,
);

extend(
  "voice-commerce-in-ecommerce-website-development",
  "A reasonable place to start",
  `
<h2>Privacy expectations are different for audio</h2>
<p>Voice interfaces raise concerns text interfaces do not, and users are right to have them. Audio is captured in a home or a car, may include other people who never consented, and can carry information the user did not intend to share.</p>
<p>The design responses are straightforward and worth doing before anyone asks. Convert speech to text as early as possible and discard the audio unless you have a stated reason to keep it. If you retain recordings for quality improvement, say so plainly and provide a way to review and delete them. Do not use voice data for advertising profiles without explicit, separate consent — this is precisely the surprise that produces regulatory attention.</p>
<p>Where the interface runs on a third-party assistant platform, understand what that platform retains, because your customers will attribute it to you regardless of who processed it.</p>
<h2>Multilingual and accented speech is where quality varies</h2>
<p>Recognition quality is not uniform across speakers. Accuracy for accented English, code-switching between languages mid-sentence, and languages with less training data is measurably worse than for the accents these systems were predominantly evaluated on.</p>
<p>For a retailer with a diverse customer base this is not a minor quality issue; it means the feature works better for some customers than others. Worth measuring across your actual customer base rather than accepting a vendor's aggregate accuracy figure, and worth designing the fallback carefully — a graceful handoff to a screen when confidence is low serves those customers better than a confident misinterpretation.</p>
`,
);

extend(
  "nlp-applications-for-enterprises",
  "How to choose what to build",
  `
<h2>The data work is most of the project</h2>
<p>Model selection consumes disproportionate discussion and rarely determines the outcome. What determines it is whether you have text in a usable state, and in most enterprises you do not — not because the text is missing, but because it is trapped.</p>
<p>Scanned documents need optical character recognition, and its errors propagate into everything downstream. Text in a legacy application may only be reachable through an export nobody has run in years. Emails sit in mailboxes with retention rules and access constraints. Documents exist in several near-identical versions with no indication of which is current.</p>
<p>Budget for this honestly. A project where the text arrives clean and structured is a different size of project from one that starts with a folder of scans, and mistaking the second for the first is the most common estimating error in this area.</p>
<h2>Domain language defeats general models more often than expected</h2>
<p>General-purpose models handle general language well and specialised vocabulary less predictably. Clinical abbreviations, legal terms of art, internal product codenames and industry shorthand are all places where a model produces something plausible and wrong.</p>
<p>The fix is rarely a bigger model. It is usually retrieval — giving the model the definitions and context it needs at inference time — or a modest amount of domain-specific fine-tuning on examples that are cheap to produce because your experts already generate them as a by-product of their work. Both approaches beat hoping a general model has absorbed your jargon.</p>
`,
);

extend(
  "augmented-connected-workforce",
  "A sequence that tends to work",
  `
<h2>Device management is a bigger commitment than the app</h2>
<p>The software is often the smaller half of a frontline deployment. Behind it sits a fleet of devices that need provisioning, updating, locating when they go missing, wiping when they are lost, and replacing on a cycle.</p>
<p>Shared devices add more. Sign-in has to be fast enough to happen at shift change without a queue — a full password entry on a touchscreen with gloved hands will be circumvented by shared credentials, which defeats the audit trail. Badge or PIN sign-in exists for this reason. Hygiene matters in clinical and food environments, and a device that cannot be wiped down is a device that gets left behind.</p>
<p>Battery life decides whether the tool is used at all. A device that will not last a full shift means someone carries a charger or the tool goes unused for the last two hours, which is often when the interesting work happens.</p>
<h2>Measure adoption honestly, per site</h2>
<p>Aggregate adoption figures hide the pattern that matters. A rollout at eighty percent usage overall is frequently three sites at near-total adoption and two at almost none, and the average conceals the useful question: what is different about the sites where it failed.</p>
<p>Usually it is one of a small set of things — a supervisor who does not use it, connectivity worse than anyone measured, a workflow difference the design did not anticipate, or devices that were never distributed properly. All are fixable once identified, and none are visible in a company-wide number.</p>
`,
);

extend(
  "how-smart-cities-shape-the-future-of-urban-living",
  "What tends to survive",
  `
<h2>Interoperability is what makes a second project cheaper</h2>
<p>The value of municipal sensing rarely comes from a single deployment. It comes from combining sources — traffic counts against air quality, footfall against waste volumes — and that combination is only possible if the data shares identifiers, time bases and geography.</p>
<p>That is harder than it sounds. Two systems recording location, one in a national grid reference and one in latitude and longitude, cannot be joined without a transformation somebody has to write and validate. Timestamps in local time with no offset become ambiguous twice a year. Asset identifiers that differ between the maintenance system and the sensing platform mean nobody can reliably say which bin is which.</p>
<p>Agreeing these conventions across departments before the second deployment is dull, political, and the single highest-leverage thing a programme can do. Retrofitting them costs more than the sensors.</p>
<h2>Connectivity choices are long-term commitments</h2>
<p>Low-power wide-area networks, cellular, and mesh options each carry different trade-offs in battery life, bandwidth, coverage and ongoing cost. The relevant point is that this decision is close to irreversible once devices are installed in street furniture, because changing it means visiting every device.</p>
<p>Two questions are worth resolving before committing. What is the cost per device per year at full deployment scale, not pilot scale — some tariffs that are negligible for fifty devices are a substantial line item for five thousand. And what happens if the network operator withdraws the service or changes pricing, which has happened to municipal deployments before and left estates stranded.</p>
`,
);

extend(
  "edtech-solutions-with-advanced-cross-platform-technologies",
  "A defensible default",
  `
<h2>Integration with institutional systems is the deciding factor</h2>
<p>An educational tool that does not connect to the systems an institution already runs creates work rather than removing it. Teachers will not maintain a second roster, and students will not remember a separate password.</p>
<p>In practice that means Learning Tools Interoperability for launching from the existing platform, single sign-on against the institution's identity provider, and roster synchronisation so class lists are not maintained twice. Grade passback — writing results into the platform's gradebook — is the integration that most reliably decides whether teachers adopt something, and it is also the one most often deferred to a later phase.</p>
<p>Test these paths first rather than last. They involve another party's system, another party's timetable, and a sandbox that may not behave like production, and discovering a problem there in the final week is how launch dates move.</p>
<h2>Data protection is stricter here than teams expect</h2>
<p>Education data is disproportionately about minors, which raises the obligations and narrows what is defensible. Engagement telemetry that would be unremarkable in a consumer product — detailed interaction tracking, third-party analytics, advertising identifiers — is frequently not acceptable in a classroom tool, and in some jurisdictions is prohibited outright.</p>
<p>The safe position is to collect less than you technically can, have a stated educational purpose for every field, and keep any analytics separate from the records that serve that purpose. Third-party software development kits deserve particular scrutiny, since one embedded analytics library can quietly transmit more than your privacy notice describes — and the institution, not just you, carries the consequence.</p>
`,
);

console.log("batch 2 extensions applied");
