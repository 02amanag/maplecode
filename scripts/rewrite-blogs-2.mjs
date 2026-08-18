/**
 * Phase 3c, batch 2 — the next six inherited posts by filler density.
 *
 * Same conventions as batch 1. Slug, date and heroImage preserved; everything else
 * rewritten. See docs/content-style-guide.md.
 *
 *   node scripts/rewrite-blogs-2.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const path = (slug) => join(ROOT, "src/content/blog", `${slug}.json`);

function rewrite({ slug, title, description, category, body }) {
  const existing = JSON.parse(readFileSync(path(slug), "utf8"));
  const bodyHtml = body.trim().replace(/\n{2,}/g, "\n");
  const words = (bodyHtml.replace(/<[^>]*>/g, " ").match(/[A-Za-z0-9'-]+/g) ?? []).length;
  writeFileSync(
    path(slug),
    `${JSON.stringify({
      slug,
      title,
      description,
      date: existing.date,
      category,
      author: "Maplecode",
      ...(existing.heroImage ? { heroImage: existing.heroImage } : {}),
      readingTime: Math.max(1, Math.round(words / 220)),
      bodyHtml,
    })}\n`,
  );
  console.log(`  ${slug} — ${words} words`);
}

/* ------------------------------------------------------------------ */

rewrite({
  slug: "hospital-inventory-management-software",
  title: "Hospital Inventory: Why Consumption Data Is Always Wrong",
  description:
    "Par levels, expiry, consignment stock and the gap between what was scanned and what was used. Why hospital inventory systems drift, and what actually reduces the drift.",
  category: "Healthcare",
  body: `
<p>Hospital inventory software is usually specified as a stock control problem: know what you hold, reorder before it runs out, do not let anything expire. That framing is why so many implementations end up with a system nobody trusts.</p>
<p>The reason is that a hospital's consumption data is systematically incomplete, and it is incomplete for reasons that are entirely rational from the perspective of the people creating the gap. Understanding that is the difference between a system that improves over time and one that gets bypassed.</p>
<h2>The scan that does not happen</h2>
<p>In a procedure room, a nurse needs an item now. The correct process is to scan it out against a patient and a procedure. The actual process, when a patient is on the table and something is needed immediately, is to take the item.</p>
<p>This is not carelessness. It is a correct prioritisation of clinical need over administrative accuracy, and any system design that treats it as user error will fail. The consequence is that recorded consumption lags real consumption, unevenly, and concentrated in exactly the high-value areas — theatres, cath labs, emergency — where accuracy matters most.</p>
<p>Designs that reduce the gap all work by making capture cheaper rather than by insisting on compliance. Scanning at the point of restock rather than at the point of use. Weight-based or RFID-based cabinets that record removal passively. Reconciling against the procedure record afterwards, so an implant recorded in the operative note but never scanned out is flagged for correction rather than silently lost.</p>
<h2>Par levels are a moving target</h2>
<p>Most systems reorder against a par level — a target quantity per location. Setting those is treated as configuration, done once at implementation, and then rarely revisited.</p>
<p>Consumption changes constantly. A new consultant with a preference for a different suture. A seasonal shift in case mix. A supply disruption that pushed everyone to a substitute they then kept using. Par levels set at go-live are wrong within months, and the symptom is not obvious — it appears as stockouts in some places and expiry write-offs in others, which get attributed to staff behaviour rather than to configuration drift.</p>
<p>A system that recalculates suggested par levels from observed consumption, and surfaces the ones that have drifted furthest, addresses more real cost than most forecasting features. It is unglamorous and it is where the money is.</p>
<h2>Expiry management is a picking problem</h2>
<p>Expiry write-offs are usually blamed on over-ordering. Frequently the stock quantity was correct and the wrong units were picked, because the newest arrivals were at the front of the shelf.</p>
<p>First-expiry-first-out only happens if the system tells someone which specific unit to take, and if the physical storage makes taking that unit as easy as taking any other. Software can do the first part. The second is a storage design question, and a system that instructs staff to retrieve a specific lot from the back of a crowded shelf will be ignored in favour of whatever is reachable.</p>
<p>Where lot-level tracking genuinely earns its cost is recall scope. A recall on a lot number, in a system tracking which patient received which lot, is a short query. Without it, the recall covers every patient who might plausibly have received the product, which is a materially different clinical and administrative exercise.</p>
<h2>Consignment stock breaks the ownership model</h2>
<p>High-value implants are often held on consignment: physically in your hospital, financially the vendor's until used. Most inventory data models assume you own what you hold, and consignment violates that assumption in a way that causes persistent reconciliation problems.</p>
<p>Consumption of a consignment item is simultaneously a clinical event, a stock movement and the trigger for a purchase. If those three are recorded in different systems at different times, they will disagree, and the resulting disputes with vendors are recurring and expensive. Modelling ownership explicitly on the stock record — rather than inferring it from location — is the fix, and it is much easier decided at design time.</p>
<h2>Integration determines whether any of it works</h2>
<p>An inventory system that cannot see the surgical schedule cannot anticipate demand. One that cannot see the procedure record cannot reconcile what was used. One that does not reach the purchasing system produces reorder suggestions somebody retypes.</p>
<p>These integrations are where the implementation time goes, and they are usually underestimated because the interfaces exist and therefore look straightforward. The difficulty is semantic rather than technical: matching a catalogue item to a charge code to a vendor part number, when three systems have three different identifiers and no authoritative mapping. That mapping work is the project, and it is worth scoping honestly at the start.</p>
<h2>What to build first</h2>
<p>Start where value density is highest — theatres and interventional areas — rather than attempting hospital-wide coverage. Make capture passive wherever the budget allows. Reconcile against clinical records instead of trusting scan discipline. Recalculate par levels continuously. Model consignment ownership explicitly.</p>
<p>A system covering three high-value locations accurately is worth considerably more than one covering everywhere with data staff have learned to distrust.</p>
`,
});

/* ------------------------------------------------------------------ */

rewrite({
  slug: "voice-commerce-in-ecommerce-website-development",
  title: "Voice Commerce: Where It Works and Where It Does Not",
  description:
    "Voice is good at reordering known items and bad at browsing. A look at what the interaction model can actually carry, and the accessibility case that is stronger than the novelty one.",
  category: "Retail",
  body: `
<p>Voice commerce has been described as the next channel for most of a decade, and adoption has stayed narrow. That is not a technology failure — speech recognition is genuinely good now — it is a mismatch between what voice is good at and what shopping mostly involves.</p>
<p>Understanding the mismatch tells you where voice earns its build cost, which is a much shorter list than the enthusiasm suggests, and a real one.</p>
<h2>Voice cannot carry comparison</h2>
<p>Most purchasing is comparative. You are choosing between options on several attributes at once — price, size, reviews, delivery date — and a visual layout lets you scan those in parallel. Speech is serial. Reading out five products with four attributes each is thirty seconds of audio that nobody retains.</p>
<p>This is a hard limit rather than a design problem to be solved. It means voice works for purchases where the decision is already made and fails for purchases where the decision is the point. That single distinction explains most of what has succeeded and most of what has not.</p>
<h2>Where it does work</h2>
<p>Reordering a known item is the clearest case. "Order more of the coffee I usually get" is faster spoken than navigated, the decision requires no comparison, and the failure mode is mild. Any category with routine replenishment fits.</p>
<p>Status queries work well too. "Where is my order" is a single question with a short answer, and it is one of the highest-volume support contacts in most retail operations. Answering it without a human is worth real money and needs no comparison at all.</p>
<p>Adding to a list rather than buying is underrated. Voice captures intent when the user's hands are busy — in a kitchen, in a car — and defers the actual selection to a screen later. This sidesteps the comparison problem entirely instead of fighting it.</p>
<h2>The accessibility case is stronger than the novelty case</h2>
<p>For users with visual impairments or motor difficulties, voice is not a convenience feature. It can be the difference between using your product independently and not.</p>
<p>This case is more compelling than the hands-free-kitchen scenario that usually drives these projects, and it changes the requirements. An accessibility-motivated voice interface needs to cover the whole journey, not just reordering, and it needs to work reliably rather than impressively. It also overlaps heavily with plain screen-reader support, which is cheaper, benefits more users, and is frequently a legal obligation — so it is worth doing that first and well before building anything voice-specific.</p>
<h2>Confirmation design decides whether users trust it</h2>
<p>The distinctive risk in voice commerce is that a misrecognition spends money. A visual interface shows what will happen before it happens; a voice interface has to say it, and users do not listen carefully to confirmations they have heard many times.</p>
<p>What works is proportionality. Low-value reorders of a previously purchased item can complete with a brief spoken confirmation. Anything unusual — a new item, an unusual quantity, a materially different price — should require explicit confirmation, and ideally move to a screen. Reading a fourteen-digit order number aloud is not confirmation; it is a formality that trains people to say yes.</p>
<p>A generous, obvious cancellation window matters more here than in any other channel, because the error rate is inherently higher and the user often does not discover the error until a package arrives.</p>
<h2>What the build actually involves</h2>
<p>Most voice commerce projects are not speech projects. Recognition and synthesis are commodity services. The work is in intent handling — mapping messy natural phrasing onto a product catalogue, resolving "the usual" against purchase history, and handling the very common case where the request is ambiguous.</p>
<p>Ambiguity resolution is where these systems succeed or fail. "Order milk" against a catalogue with forty milk products needs a strategy: most recently purchased, most frequently purchased, or a clarifying question. Whichever you choose, it needs to be consistent, because users learn the behaviour and rely on it.</p>
<p>If you have a good product search, the intent layer is a moderate piece of work. If your search is weak, voice will expose that immediately, because a spoken query has none of the visual affordances that let users recover from poor search results.</p>
<h2>A reasonable place to start</h2>
<p>Order status, then reordering for customers with purchase history, then list-building. Skip open-ended browsing. Treat accessibility as the primary justification if it applies to your users, and if it does, invest in screen-reader support first.</p>
<p>Voice as a complete replacement for a storefront has been attempted repeatedly and has not worked, for reasons that are structural rather than temporary.</p>
`,
});

/* ------------------------------------------------------------------ */

rewrite({
  slug: "nlp-applications-for-enterprises",
  title: "Enterprise NLP: Which Problems Are Actually Solved",
  description:
    "Classification and extraction are reliable enough to build on. Summarisation and open-ended question answering need an evaluation story before they need a model. A practical division.",
  category: "AI Engineering",
  body: `
<p>Language models have made a wide range of text tasks look equally achievable, which is misleading. Some are genuinely solved and safe to build products on. Others work impressively in a demo and produce failures that are hard to detect, which is a different and more dangerous category.</p>
<p>The distinction that matters is not difficulty. It is whether you can tell, at scale and automatically, that the output is wrong.</p>
<h2>Reliably solved: classification and routing</h2>
<p>Assigning a document, ticket or message to a category is the most dependable thing in this space. It has been workable for years and is now very good, including with limited training data.</p>
<p>The reason it is safe is measurement. Classification has a ground truth, so you can hold out a labelled set, compute accuracy per class, and know what you have. When it degrades — because incoming language shifted — your metrics move and you find out.</p>
<p>The mistake teams make is over-specifying the taxonomy. Forty categories with overlapping definitions produce a model that appears poor when the real problem is that human annotators do not agree either. If two people cannot reliably assign the same label, no model will.</p>
<h2>Reliably solved: structured extraction</h2>
<p>Pulling specific fields out of documents — invoice totals, contract dates, names, quantities — is dependable when the field has a definite answer and you can validate it. Invoice totals must match line items. Dates must parse and fall in a plausible range. Identifiers must match a known format.</p>
<p>Those validations are what make extraction safe to automate, because they catch a large share of errors without human review. Where a field has no validation and no downstream consistency check, extraction is far riskier, and the honest design is to route low-confidence cases to a person rather than to accept silent errors.</p>
<p>What makes this valuable is that the alternative is usually manual data entry, so even partial automation with human review of uncertain cases has a clear return.</p>
<h2>Harder than it looks: summarisation</h2>
<p>Summaries read well and are difficult to evaluate. A summary that omits the single most important clause looks exactly as fluent as one that captures it. There is no equivalent of a total that must reconcile.</p>
<p>Automatic metrics are weak proxies for whether a summary is useful, which means evaluation requires human review, which means you cannot cheaply detect degradation. That is a serious operational problem: a summarisation feature can get worse after a model update and nobody notices for weeks.</p>
<p>Where summarisation is genuinely fine is as a navigational aid — a preview a human uses to decide what to read fully, where the original is one click away. Where it is dangerous is as a replacement for reading, particularly if the output feeds a decision. If a summary is the only thing anyone reads, you have built a system whose errors are invisible.</p>
<h2>Hardest: open-ended question answering</h2>
<p>Answering arbitrary questions over a corpus is the most requested capability and the least tractable, because the failure mode is a confident, fluent, wrong answer that is indistinguishable from a correct one without checking the source.</p>
<p>Retrieval-augmented generation improves this considerably by grounding answers in retrieved passages and enabling citation. It does not eliminate it — the model can still misread a retrieved passage, or answer from parameters when retrieval finds nothing relevant.</p>
<p>The practical requirement is an evaluation set before a production launch: real questions, with correct answers, that you can run on every change. Teams that skip this cannot tell whether a prompt adjustment helped or hurt, which means they are tuning blind. Our note on <a href="/blog/what-rag-costs-in-production">what RAG costs in production</a> covers the rest of that picture.</p>
<h2>How to choose what to build</h2>
<p>Ask what happens when the output is wrong, and how you would find out. If there is a validation, a reconciliation or a labelled test set, you are in solved territory and can automate with confidence. If the only detector is a human noticing, keep a human in the loop and design for their attention rather than assuming it.</p>
<p>Almost every disappointing enterprise NLP project we see began with a task from the second group, treated as though it belonged to the first.</p>
`,
});

/* ------------------------------------------------------------------ */

rewrite({
  slug: "augmented-connected-workforce",
  title: "Connected Frontline Tools: What Deskless Software Gets Wrong",
  description:
    "Software for technicians, drivers and floor staff fails on assumptions borrowed from office applications — reliable connectivity, both hands free, and a user who can afford to read.",
  category: "Engineering Strategy",
  body: `
<p>Software built for frontline workers has a poor adoption record, and the usual explanation — resistance to change — is mostly wrong. The tools are frequently built on assumptions that hold in an office and fail in a plant, a vehicle or a customer's loft.</p>
<p>Those assumptions are worth naming, because each one has a design consequence that is cheap to get right up front and expensive to retrofit.</p>
<h2>Assumption one: connectivity</h2>
<p>Office applications assume the network. Frontline work happens in basements, lift shafts, warehouses with metal racking, and rural sites with one bar. Connectivity is intermittent, and the periods without it are exactly when the work is happening.</p>
<p>Building offline-first is a different architecture, not a feature flag. The device holds a working copy, actions queue locally, and synchronisation reconciles later. Every write needs an idempotency key so a retry after a dropped connection cannot double-submit, and every conflict needs a resolution rule decided in advance — most usefully, last-write-wins for simple fields and explicit human resolution for anything consequential.</p>
<p>What teams do instead is add a spinner and a retry. The result is a technician standing in a plant room waiting for a form to submit, and then writing on paper.</p>
<h2>Assumption two: attention and hands</h2>
<p>An office user has both hands, a stable surface and a few seconds to read. A technician may have one hand, gloves, poor light and a customer watching. Anything requiring careful reading or precise tapping will be done badly or skipped.</p>
<p>The consequences are specific. Large touch targets, because gloves reduce accuracy. High contrast, because the light is either dim or direct sunlight. Very few required fields, because each one is a reason to abandon the form. Defaults that are right most of the time, so the common case needs no input at all. And critically, the ability to save incomplete work, because being interrupted mid-task is normal rather than exceptional.</p>
<p>The single highest-return design choice is usually reducing what must be captured. Every field should have to justify itself against the probability it gets filled in accurately.</p>
<h2>Assumption three: the user benefits from the data</h2>
<p>Most frontline data capture serves someone else — a manager's report, a compliance record, a planning system. The person entering it gets nothing back, so their incentive is to finish quickly rather than accurately.</p>
<p>This is the root of most data quality problems in these systems, and it is not solvable by training. What changes it is giving the person entering data something they want from it: the history of this asset before they arrive, the part number that worked last time, the note the previous technician left. Once the app is useful to them, accuracy improves as a side effect because the data is theirs too.</p>
<h2>What connected tooling is genuinely good for</h2>
<p>Asset history at the point of work, so someone arriving at a machine can see what was done before rather than diagnosing from scratch. Guided procedures for infrequent tasks, where the alternative is recalling a process performed twice a year. Remote assistance, where a specialist can see what the on-site person sees instead of interpreting a description over the phone.</p>
<p>Each of these makes the worker's job easier, which is why they get adopted. Features that only make reporting easier tend not to be.</p>
<h2>Where wearables and AR actually fit</h2>
<p>Head-mounted displays make sense in the narrow case where the work genuinely requires both hands and continuous reference to information — some assembly, some inspection, some remote-assisted repair. That case is real and it is not most frontline work.</p>
<p>The failure pattern is deploying wearables for tasks a phone handles perfectly well, which adds cost, charging logistics, hygiene questions in shared-device environments, and a device people forget. A phone that works offline reliably beats a headset that works impressively in a pilot.</p>
<h2>A sequence that tends to work</h2>
<p>Start by watching the work rather than gathering requirements in a meeting — the gap between the documented process and the actual one is where the design lives. Build offline-first from the first line of code. Reduce required capture aggressively. Give the frontline user something back. Add wearables only for tasks that genuinely need hands free.</p>
<p>Pilots that succeed and then fail to scale have almost always solved for the pilot's conditions: good connectivity, motivated participants, and an observer present. Design for a wet Tuesday with no signal instead.</p>
`,
});

/* ------------------------------------------------------------------ */

rewrite({
  slug: "how-smart-cities-shape-the-future-of-urban-living",
  title: "Smart City Projects: Why the Pilots Rarely Scale",
  description:
    "Sensors are cheap and pilots are easy to fund. Procurement structure, data ownership and the cost of maintaining a deployed estate are what decide whether anything survives past year two.",
  category: "Public Sector",
  body: `
<p>Municipal technology programmes have an unusual failure pattern: the pilot succeeds, produces a positive evaluation, and then nothing scales. That happens often enough to be structural rather than a sequence of unlucky projects.</p>
<p>The causes are mostly not technical. Sensing and connectivity are solved, cheap and improving. What is unresolved is who maintains the deployment, who owns the data, and how the second phase gets bought.</p>
<h2>Pilot conditions do not resemble operations</h2>
<p>A pilot has favourable properties that are easy to overlook. Dedicated staff attention. A vendor motivated to make a reference case succeed. A small enough estate that individual failures get noticed and fixed by hand. Grant funding that covers cost without needing an operational budget line.</p>
<p>None of those persist. At scale, nobody is watching individual devices, and the vendor's incentive has changed from proving the concept to servicing a contract. A deployment of fifty sensors where three fail is a phone call; five thousand sensors with three hundred failed is an operational function that needs staff, budget and a process — and that function is almost never costed in the pilot business case.</p>
<h2>Maintenance is the real cost</h2>
<p>Sensor hardware is cheap enough that it distorts planning. Devices in public space get wet, get vandalised, get painted over, lose power, drift out of calibration, and have batteries that die in a few years. Someone has to visit each one.</p>
<p>The realistic annual maintenance cost of a deployed estate is frequently a substantial fraction of the original capital cost, and it never appears in the press release. Programmes that scale are the ones where that number was known and budgeted before phase two. Programmes that quietly decay are the ones where devices failed, nobody had the budget to replace them, and the dashboard slowly became fiction.</p>
<p>That last state is worse than having no system, because decisions get made from data that looks current and is not. A deployment needs to know which of its devices are healthy, and to show missing data as missing rather than as zero.</p>
<h2>Procurement shapes what is possible</h2>
<p>Buying a complete vendor system for a pilot is the fastest route to a working pilot and frequently the reason there is no phase two. If the data lives in the vendor's platform in the vendor's format, extending means either buying more from them at whatever price they choose, or starting again.</p>
<p>The requirements that preserve options are unexciting and worth insisting on: data in documented open formats, an API you can use without the vendor's involvement, the right to export everything, and no clause making the data theirs. These are contract terms rather than technical features, and they are much easier to obtain before signing than after.</p>
<p>This matters more here than in most sectors, because a municipality's procurement cycle will outlast several vendors, and public money spent twice on the same capability is a political problem as well as a financial one.</p>
<h2>Data ownership and public trust</h2>
<p>Sensing in public space raises questions that are reasonable and that projects often meet defensively. Camera-based systems in particular attract scrutiny that is entirely warranted, and a programme that cannot explain what it collects, why, how long it keeps it and who can see it will eventually face that question in a less comfortable setting.</p>
<p>The design responses are known. Process at the edge and transmit derived counts rather than images where the use case allows. Publish what is collected and the retention period before deployment rather than after a complaint. Be specific about which purposes the data may be used for, because "smart city data" repurposed for enforcement is where trust is lost and difficult to recover.</p>
<h2>What tends to survive</h2>
<p>Projects that scale usually share three properties. They solve a problem an operational department already had a budget line for — waste collection routing, gully maintenance, parking enforcement — rather than creating a new category of spend. They own their data in open formats. And they were costed with maintenance included, so phase two is a budget decision rather than a fundraising exercise.</p>
<p>Projects that stall tend to be those whose value was the demonstration itself. That is worth knowing at the point of writing the business case, because the honest question is not whether the pilot will work. It is who pays to run it in year three.</p>
`,
});

/* ------------------------------------------------------------------ */

rewrite({
  slug: "edtech-solutions-with-advanced-cross-platform-technologies",
  title: "Cross-Platform in Education: What Actually Constrains the Choice",
  description:
    "Institutional device estates, offline requirements and accessibility obligations narrow the options more than framework capability does. A practical look at choosing for education.",
  category: "Education",
  body: `
<p>The cross-platform decision in education gets debated as though it were the same choice as in consumer software. It is not, because the constraints are different: you are often deploying to a device estate you do not control, for users who may have no connectivity at home, under accessibility obligations that are not optional.</p>
<p>Those three factors narrow the field considerably, and they matter more than any comparison of framework performance.</p>
<h2>You are deploying to someone else's device estate</h2>
<p>A consumer app targets recent devices and accepts losing the tail. An institutional deployment cannot. The estate is whatever was bought over the last six years — ageing tablets in one year group, a mix of personal phones in another, Chromebooks in a computer suite, and desktops in the library running a browser version nobody chose.</p>
<p>This tends to push toward the web rather than native, for an unglamorous reason: distribution. Getting a native app onto managed institutional devices requires the IT team's involvement per update, and their queue is long. A web application updates without asking anyone. For anything used by students on institution-managed hardware, that difference is often decisive regardless of technical merit.</p>
<p>Where native genuinely earns its place is offline use and device capability — camera-based work, reliable background sync, storing substantial content locally. If those are core, the distribution cost is worth paying.</p>
<h2>Offline is a real requirement, not a nice-to-have</h2>
<p>A meaningful proportion of students have unreliable connectivity at home. If homework requires a stable connection, the tool is only usable by some of the class, which is an equity problem rather than a technical limitation.</p>
<p>Designing for it means content available locally before it is needed, work saved locally as it is produced, and submission that queues and completes when a connection returns. Progressive web applications handle much of this now, and the gap with native has narrowed considerably — though background sync remains more dependable in a native app, which matters if a submission must complete without the student reopening the app.</p>
<h2>Accessibility is an obligation with a shorter path in some frameworks than others</h2>
<p>Education providers generally carry legal accessibility duties, and they apply to what students actually use. This is where framework choice has a concrete consequence, because frameworks differ in how much they give you for free.</p>
<p>The web platform has the most mature accessibility model: semantic elements carry meaning to assistive technology by default, and browsers and screen readers have decades of accumulated interoperability. Cross-platform native frameworks vary — some map cleanly onto platform accessibility APIs, others require explicit annotation of every component, and a team unaware of that ships something that passes visual review and is unusable with a screen reader.</p>
<p>Whichever you choose, testing with an actual screen reader and keyboard before release is the only way to know. Automated checks catch missing labels and contrast failures; they do not catch a focus order that makes a form impossible to complete.</p>
<h2>Deadline load is the other constraint</h2>
<p>Academic traffic is synchronised in a way commercial traffic is not. Everyone submits before the same deadline, enrols in the same window, checks results the same hour. Capacity planned against averages will be wrong by more than an order of magnitude at precisely the moment failure is most visible.</p>
<p>The design response is to make the submission path itself as simple and durable as possible — accept, persist, acknowledge — and move everything else behind it. File conversion, similarity checking, notifications and analytics can all happen afterwards. A student who has received an acknowledgement is safe; one waiting on a synchronous pipeline at five to midnight is a support incident and possibly an academic appeal.</p>
<h2>A defensible default</h2>
<p>For most educational software: a well-built progressive web application, tested against the oldest devices in the estate, working offline for the student-facing paths that matter, and verified with assistive technology. Add native only for specific capability needs, and expect the distribution overhead when you do.</p>
<p>The framework debate is largely downstream of these constraints. Teams that start from the constraints usually find the shortlist is already short.</p>
`,
});

console.log("blog batch 2 written");
