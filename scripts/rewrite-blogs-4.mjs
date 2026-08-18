/**
 * Phase 3c, batch 4 — seven more inherited posts.
 *
 *   node scripts/rewrite-blogs-4.mjs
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
  console.log(`  ${slug} — ${words} words${words < 900 ? "  ** UNDER 900 **" : ""}`);
}

/* ------------------------------------------------------------------ */

rewrite({
  slug: "website-development-cost",
  title: "Why Website Quotes Differ by 10x for the Same Brief",
  description:
    "The same requirements return wildly different numbers because the brief is underspecified in four predictable places. What to pin down before comparing prices.",
  category: "Engineering Strategy",
  body: `
<p>Send the same website brief to five suppliers and the quotes will not be close. That is not usually dishonesty or wildly different margins. It is that a website brief is almost always underspecified, and each supplier has silently filled the gaps with different assumptions.</p>
<p>Finding out which assumptions were made is more useful than negotiating on price, because the cheapest quote is frequently the one that assumed the least.</p>
<h2>Content is the first hidden variable</h2>
<p>A brief that says "about twelve pages" leaves open who writes them. Writing and editing twelve pages of copy is real work, often weeks of it, and it is regularly assumed away by both sides — the client expecting it included, the supplier assuming it arrives ready.</p>
<p>The same applies to images. Stock photography is cheap and looks it. Commissioned photography is neither. Diagrams, product shots and video each carry their own budget.</p>
<p>This single ambiguity explains a surprising share of quote variance, and it is also the most common cause of a project stalling after build, because the site is technically complete and there is nothing to put in it.</p>
<h2>Design from scratch versus design from a system</h2>
<p>"Custom design" covers a range from adapting an existing theme to originating a visual identity, and the cost difference between those endpoints is large.</p>
<p>A supplier quoting low is often planning to configure a template, which is a legitimate and sometimes correct choice. A supplier quoting high may be planning original design work including a component system, states, responsive behaviour and accessibility. Both can be right for different situations; they are not the same purchase.</p>
<p>Worth asking directly whether the price includes original design, how many rounds of revision, and what happens when you want something the underlying system does not do.</p>
<h2>Integrations are where the estimate actually lives</h2>
<p>A brochure site is a well-understood, fairly predictable build. A site that connects to a CRM, a payment provider, a booking system, a stock feed and an email platform is a different project wearing the same description.</p>
<p>Each integration carries its own uncertainty, and the variance is enormous: a modern documented API is a day, while a legacy system with no sandbox and undocumented behaviour can be weeks, most of it spent discovering how it actually responds rather than writing code.</p>
<p>If integrations are in scope, they should be listed individually in the quote. A single line saying "integrations" is a number someone guessed.</p>
<h2>Who edits it afterwards</h2>
<p>A site your marketing team can change without a developer costs more to build than one where every change is a code change. Content modelling, editor interfaces, preview, and guardrails that prevent someone accidentally breaking a layout are all work.</p>
<p>Skipping it is a defensible decision if the site genuinely will not change. It is a poor one if it will, because the saving converts into a support cost and a queue.</p>
<p>This is worth deciding on the evidence of how often you actually changed your last site, rather than on the intention to keep it fresh.</p>
<h2>Performance and accessibility are scope, not qualities</h2>
<p>Both are frequently assumed and rarely specified. A site can be built to load quickly on a mid-range phone over a poor connection, or it can be built to look right on the developer's laptop. The first involves image strategy, script discipline and measurement; the second does not.</p>
<p>Accessibility likewise. Building to WCAG 2.2 AA and testing with a screen reader is a real activity. If it is not in the brief, assume it is not in the quote, and if you have a legal obligation, that is a problem you will discover at the worst time.</p>
<h2>What ongoing costs look like</h2>
<p>The build is a one-off; the site is not. Hosting, domain, certificates, third-party service subscriptions, dependency updates, security patches and content changes all continue.</p>
<p>Dependency maintenance is the one most often ignored. A site left unpatched for two years is a security problem and an expensive upgrade, because the gap has grown large enough that updating is no longer routine. Budgeting a modest amount continuously is considerably cheaper than a rescue project later.</p>
<h2>How to get comparable quotes</h2>
<p>Specify who writes the copy and provides images. State whether design is original or template-based. List each integration by name and system. Say whether non-technical staff must be able to edit, and what. State performance and accessibility requirements explicitly. Ask for ongoing costs separately from build cost.</p>
<p>Do that and the quotes converge, because the suppliers are finally pricing the same thing. The remaining spread tells you something real about their approach rather than about their assumptions.</p>
`,
});

/* ------------------------------------------------------------------ */

rewrite({
  slug: "telemedicine-apps",
  title: "Telemedicine: The Requirements That Are Not About Video",
  description:
    "Video calling is a solved commodity. Licensing boundaries, clinical documentation, prescribing rules and triage safety are what make telemedicine software difficult.",
  category: "Healthcare",
  body: `
<p>Telemedicine products are frequently scoped around the video call, which is the part that is already solved. Managed services handle the connection, the encryption, the network traversal and the mobile clients, and a working consultation is achievable in days.</p>
<p>What makes these products difficult is everything the call sits inside: who is permitted to treat whom, what has to be recorded, what can be prescribed, and what happens when the patient should not be on a video call at all.</p>
<h2>Licensing follows the patient, not the clinician</h2>
<p>A clinician is generally licensed to practise in a specific jurisdiction, and the relevant jurisdiction is usually where the patient is located at the time of consultation, not where the clinician sits.</p>
<p>For a platform, that turns into routing logic. You need to know where the patient currently is, know where each clinician is licensed, and prevent bookings that would place a clinician outside their permitted scope. Patients travel, which means a booking valid when made can be invalid at the appointment.</p>
<p>Getting this wrong exposes the clinician personally, which makes it one of the requirements they care most about. It is also frequently discovered late, because it is invisible in a single-region pilot.</p>
<h2>Documentation is the clinical record</h2>
<p>A consultation produces a medical record, with the retention, amendment and access rules that come with it. That is not application logging, and it cannot be a free-text note in a database with no history.</p>
<p>Practically: notes need to be attributable and timestamped, amendments need to preserve the original rather than overwrite it, and access needs an audit trail. If the record is to be shared with the patient's regular provider — which is usually the clinically correct outcome — it needs to be exportable in a form their system accepts, which returns you to the integration problem that dominates healthcare software.</p>
<h2>Prescribing is heavily constrained and varies</h2>
<p>Remote prescribing rules differ substantially by jurisdiction and by drug class. Some medications cannot be prescribed without an in-person examination. Controlled substances carry additional identity verification and reporting requirements. Some jurisdictions require a pre-existing clinical relationship.</p>
<p>Building prescribing means encoding rules that change, so they belong in configuration with an owner rather than in code. It also means integrating with pharmacy systems and, in many places, a prescription monitoring programme with its own interface and its own reporting obligations.</p>
<p>Products that treat prescribing as a later phase often find it reshapes the earlier phases, because identity verification requirements flow back into onboarding.</p>
<h2>Triage is the safety-critical part</h2>
<p>The most important thing a telemedicine product does is recognise when a patient should not be using it. Chest pain, stroke symptoms, severe breathing difficulty and several other presentations need emergency care, not a video appointment in forty minutes.</p>
<p>That makes intake a clinical safety feature rather than a form. It needs escalation paths that are obvious and fast, and it needs to fail safe — when the answers are ambiguous, escalate rather than proceed.</p>
<p>It also needs to work for someone who is unwell, anxious and possibly using a borrowed device. Intake designed for the median user will fail the users it matters most for, which is an argument for simplicity over comprehensive data capture at the front door.</p>
<h2>Connectivity is a clinical constraint</h2>
<p>Patients in rural areas, in poor housing, or on limited mobile data are disproportionately likely to need remote care and least likely to have a good connection. A product that only works on good bandwidth serves the people who need it least.</p>
<p>The design responses are known: audio-only fallback that is a first-class path rather than a degraded error state, asynchronous consultation for cases that do not need real time, and clear guidance when quality drops. Audio-only in particular is worth treating as a legitimate consultation mode, since it works nearly everywhere and is clinically sufficient for a large share of cases.</p>
<h2>Identity verification cuts both ways</h2>
<p>Patients need confidence that the clinician is who they claim and is qualified. Clinicians need confidence about who they are treating, both for record accuracy and for prescribing.</p>
<p>Credential verification against professional registers, ideally re-checked periodically rather than once at onboarding, addresses the first. The second is a balance: heavy verification suppresses access for exactly the populations that benefit most from remote care, while none at all is unacceptable for prescribing. Most workable products verify proportionally, with more required as the clinical stakes rise.</p>
<h2>Where to start</h2>
<p>Establish the jurisdictions and their prescribing rules before designing, because they determine the routing and the identity requirements. Build the clinical record properly, since retrofitting immutability and audit is painful. Treat triage as safety-critical and design it for someone who feels unwell. Make audio-only a real path.</p>
<p>The video call, which is where the product demo focuses, will be the least of the work.</p>
`,
});

/* ------------------------------------------------------------------ */

rewrite({
  slug: "mvp-in-mobile-app-development",
  title: "What Belongs in a Mobile MVP, and What Cannot Be Deferred",
  description:
    "Cutting scope is the point of an MVP, but app stores, updates and permissions make some decisions irreversible. Which corners are safe to cut and which are not.",
  category: "Engineering Strategy",
  body: `
<p>The purpose of a minimum viable product is to learn something before committing further, which means cutting scope aggressively. On mobile, some things cannot be cut without consequences that outlast the experiment.</p>
<p>The distinction is whether a decision can be revised later at reasonable cost. On the web almost everything can. On mobile, several cannot, because your users have to choose to install an update and the store has to approve it.</p>
<h2>You cannot fix it silently</h2>
<p>A web bug is fixed and everyone has the fix. A mobile bug is fixed, submitted for review, approved, published, and then adopted gradually as users update — with a meaningful tail who do not update for months.</p>
<p>That changes what an MVP can tolerate. A crash affecting a subset of devices is not a same-day fix; it is a week before most users have the correction. Basic crash reporting and a remote configuration mechanism are therefore not gold-plating — they are what lets you respond to a problem without shipping a build.</p>
<p>A remote kill switch for a risky feature is cheap to add up front and impossible to add once you need it.</p>
<h2>Permissions asked badly are hard to recover</h2>
<p>When a user declines a permission, many platforms will not prompt again, and re-enabling requires navigating system settings. A first-launch request for location, notifications and camera before the user understands the product produces exactly that outcome.</p>
<p>Requesting each permission at the moment it is needed, with the reason visible, is not a polish item. It is the difference between a feature that works and one that is permanently unavailable to a segment of your users because of a decision they made in the first ten seconds.</p>
<h2>Account and data model are effectively permanent</h2>
<p>Deciding an MVP does not need accounts, and storing everything locally, is a legitimate simplification with a serious catch: users accumulate data on a device. Adding accounts later means migrating that data, handling a user who has installed on two devices with different local state, and doing so without losing anything.</p>
<p>If it is plausible that accounts will be needed, an anonymous identity from the first version — a server-side record the device holds a token for — costs little and turns a migration into an upgrade.</p>
<h2>Store review is a schedule dependency you do not control</h2>
<p>Review takes days, sometimes longer, and can reject for reasons that are unrelated to your code. Incomplete metadata, a privacy declaration that does not match observed behaviour, a login wall with no demo account, or a payment mechanism the store considers its own.</p>
<p>The last is worth checking early. Platforms have specific rules about what must go through their payment system, and a business model that assumes external payment can be rejected after the app is built. That is not a scope decision; it is a commercial one that needs settling before development.</p>
<h2>What is genuinely safe to cut</h2>
<p>Onboarding polish. Settings screens beyond the essential. Deep customisation. Offline support, unless offline is the point. Tablet-specific layouts. Localisation, provided the strings are externalised so it is an addition rather than a rewrite. Analytics beyond a small number of events that answer your actual question.</p>
<p>Also worth cutting: platform parity. Launching on one platform first halves the work and gives you a cleaner signal. Choose the platform your target users actually use rather than the one that is cheaper to build for.</p>
<h2>What is not safe to cut</h2>
<p>Crash reporting. Remote configuration. Sensible permission timing. An identity model that can grow. A privacy policy and store declarations that match what the app really does. A way to contact you from inside the app, because an unhappy user with no route to support writes a review instead.</p>
<p>None of these are large. Together they are perhaps a week, and each one is expensive to add after launch.</p>
<h2>The question the MVP should answer</h2>
<p>Before building, write down what you expect to learn and what result would change your plan. An MVP that ships and produces a vague sense that people quite liked it has cost you months and told you nothing.</p>
<p>Usually the question is whether people will do the core action repeatedly. That is answerable with a small, unpolished product, provided you instrumented the core action — which is why the small amount of analytics that survives the cut should be exactly that, and not a general-purpose tracking implementation.</p>
`,
});

/* ------------------------------------------------------------------ */

rewrite({
  slug: "best-javascript-frameworks",
  title: "Choosing a JavaScript Framework in 2026",
  description:
    "React, Vue, Angular and Svelte are all capable enough that the framework is rarely the constraint. Rendering strategy, hiring and upgrade burden matter more.",
  category: "Engineering Strategy",
  body: `
<p>Framework comparisons usually rank on features and benchmarks, both of which have converged to the point of being poor decision inputs. All the major options are fast enough, componentised, and reactive. Very few projects fail because of the framework.</p>
<p>The decisions that do matter sit around the framework rather than in it.</p>
<h2>Rendering strategy is the real choice</h2>
<p>Whether your pages render on the server, in the browser, or are generated at build time affects performance, search visibility, infrastructure cost and complexity far more than which library draws the components.</p>
<p>Static generation is fastest and cheapest, and works when content changes on a schedule you control. Server rendering suits content that is personalised or frequently updated, at the cost of running servers and handling the hydration mismatch problems that come with it. Client rendering is simplest to reason about and worst for first load and for anything needing search indexing.</p>
<p>Most real applications need a mixture, which is why the meta-frameworks — Next, Nuxt, SvelteKit, Angular's own tooling — matter more than the underlying libraries. Choosing one of those is the consequential decision.</p>
<h2>Hiring is a legitimate technical input</h2>
<p>React has the largest pool of developers by a wide margin. That is not a statement about quality; it is a practical consideration if you need to hire, replace someone, or bring in short-term help.</p>
<p>Smaller ecosystems can be excellent choices when you have a stable team who know them. They become a constraint when that team changes. Weighing this is not conservatism, it is accounting for a real cost that appears later.</p>
<h2>Upgrade burden differs more than the docs suggest</h2>
<p>Every framework releases breaking changes eventually, and how much work that creates varies considerably.</p>
<p>Angular ships on a predictable schedule with automated migrations that genuinely work for most codebases. React changes less at the library level, but its ecosystem moves constantly, and the churn tends to arrive through routing, state management and build tooling rather than React itself. Vue's major version transition was disruptive and is behind it. Svelte is younger, with a shorter track record of long-term maintenance to judge from.</p>
<p>The question worth asking is not which is most stable in the abstract, but who will do the upgrade work in three years and how much of it there will be.</p>
<h2>Bundle size matters where your users are</h2>
<p>Framework overhead differences are real and usually smaller than the application code and dependencies on top. Svelte compiles away much of its runtime and produces the smallest output; the others are within a similar range of each other.</p>
<p>Whether that difference matters depends entirely on your users. On desktop broadband it is imperceptible. On a mid-range Android device over a congested mobile network it is the difference between usable and not. If a meaningful share of your traffic is the latter, measure on that hardware rather than on a development machine, because the gap is larger than most teams expect.</p>
<h2>State management is where complexity actually accumulates</h2>
<p>Applications rarely become unmaintainable because of the view layer. They become unmaintainable because state is spread across component-local state, a global store, a data-fetching cache and the URL, with no consistent rule about which owns what.</p>
<p>Deciding that rule early is worth more than any framework choice. A common and effective default: server data lives in a query cache, navigational state lives in the URL, and genuinely global client state is kept small and explicit. Most applications need far less global state than they end up with.</p>
<h2>Accessibility is not equal by default</h2>
<p>All of these frameworks can produce accessible applications and none of them do it automatically. Where they differ is in what their component ecosystems give you: some widely used component libraries handle keyboard interaction and screen reader semantics properly, and others look correct while being unusable without a mouse.</p>
<p>If you have accessibility obligations, evaluate the component library rather than the framework. That is where the difference is, and it is cheaper to check before adopting than to remediate afterwards.</p>
<h2>A reasonable default</h2>
<p>If your team has an existing preference and it is one of the mainstream options, use it. If starting fresh with hiring in mind, React with a meta-framework is the lowest-risk choice for reasons of ecosystem depth rather than technical superiority. If your team is small, stable and values simplicity, Svelte or Vue will likely make them more productive.</p>
<p>Then spend the time you saved on rendering strategy and state ownership, which are the decisions you will actually live with.</p>
`,
});

/* ------------------------------------------------------------------ */

rewrite({
  slug: "your-complete-guide-to-programming-frameworks",
  title: "When a Framework Helps and When It Gets in the Way",
  description:
    "Frameworks trade flexibility for convention. A practical way to judge that trade, and the warning signs that you have outgrown the one you chose.",
  category: "Engineering Strategy",
  body: `
<p>A framework is a bargain: it makes common things easy in exchange for making unusual things harder. That bargain is excellent when your application is mostly common things, and it degrades as the proportion of unusual things rises.</p>
<p>Most framework regret comes from making that trade without noticing it was a trade.</p>
<h2>What you are actually buying</h2>
<p>A framework provides decisions already made — project structure, request handling, data access, configuration, testing conventions. The value is not that these are better decisions than you would make. It is that they are made, consistent, documented, and shared with everyone else using the framework.</p>
<p>That last part is underrated. A new engineer joining a conventional framework project is productive quickly because the structure is familiar. On a bespoke architecture, however elegant, they have to learn something that exists nowhere else.</p>
<h2>The cost appears at the edges</h2>
<p>Framework friction is rarely felt in the middle of the application. It appears when you need something the framework did not anticipate: a request lifecycle that does not fit, a data access pattern the ORM handles badly, a deployment target the tooling assumes away.</p>
<p>At that point you have three options, and it is worth recognising which you are choosing. Work within the framework and accept a worse solution. Work around it, which usually means fighting the framework and losing the benefit of convention. Or step outside it for that component, which is often the right answer and needs to be a deliberate decision rather than a quiet exception.</p>
<h2>Full-stack versus assembled</h2>
<p>Opinionated full-stack frameworks — Rails, Django, Laravel, Spring Boot — provide most of what an application needs and expect you to work their way. Minimal frameworks provide routing and little else, leaving you to assemble the rest.</p>
<p>The full-stack option is usually correct for products that are recognisably CRUD-shaped, which is more products than engineers like to admit. The assembled approach suits genuinely unusual architectures and teams with the capacity to own the decisions they are taking on — including the ones they will make badly and discover in two years.</p>
<p>Choosing minimal and then rebuilding the full-stack framework's features one at a time is a well-trodden and expensive path.</p>
<h2>Signs you have outgrown it</h2>
<p>The clearest signal is a growing set of workarounds that everyone knows about and nobody wants to touch. A second is when framework upgrades become dangerous because of how much you have reached into its internals. A third is when new engineers are confused not by your domain but by the divergence between how the framework works and how your codebase uses it.</p>
<p>None of these mean rewrite. They usually mean extracting the parts that no longer fit into separate services or modules, and letting the framework keep doing what it is good at for the rest.</p>
<h2>Keep the framework at the edge</h2>
<p>The most valuable structural habit is keeping business logic independent of framework types. Domain code that does not import the framework can be tested without booting it, reasoned about without knowing it, and carried forward if you ever replace it.</p>
<p>This is not architectural purity for its own sake. It is the difference between a framework migration that touches a boundary layer and one that touches everything, and the cost of maintaining the discipline is low compared with the cost of not having it.</p>
<h2>Evaluate the ecosystem, not the framework</h2>
<p>Most day-to-day experience is determined by the libraries around a framework rather than the framework itself: the ORM, the authentication library, the background job system, the testing tools.</p>
<p>Worth checking before committing whether those libraries are actively maintained, whether the framework's own release cadence is one your team can absorb, and how it handles the specific awkward requirement you already know you have. That last question is the most informative and the one most often skipped, because it is easier to compare features than to test the thing you are worried about.</p>
<h2>The decision in one line</h2>
<p>Choose the most conventional framework that can accommodate your genuinely unusual requirements, keep your domain logic out of it, and revisit the choice when workarounds start accumulating rather than when a newer option becomes fashionable.</p>
`,
});

/* ------------------------------------------------------------------ */

rewrite({
  slug: "credit-card-fraud-detection-with-machine-learning",
  title: "Card Fraud Models: Optimising for the Right Error",
  description:
    "Extreme class imbalance, a false positive that costs a customer, and adversaries who adapt. Why accuracy is the wrong metric and what to use instead.",
  category: "Financial Services",
  body: `
<p>Card fraud detection is one of the clearest wins for machine learning in financial services, and it is also where naive modelling produces the most confidently wrong results.</p>
<p>The reason is the base rate. Fraud is rare — a fraction of a percent of transactions — so a model that approves everything achieves better than 99% accuracy. Any evaluation using accuracy will rank that model highly, which is why the first thing to fix is the metric.</p>
<h2>Measure precision and recall, at a chosen operating point</h2>
<p>What matters is how many genuine frauds you catch (recall) and what proportion of your declines are actually fraud (precision). These trade against each other, and where you sit on that curve is a business decision rather than a modelling one.</p>
<p>The two errors have very different costs. A missed fraud costs the transaction value plus handling. A false positive declines a legitimate customer, which costs the sale, the support contact, and some probability that the customer stops using the card — a cost that is real, delayed and rarely measured properly.</p>
<p>Precision-recall curves rather than a single threshold are the right way to present model performance to the people making that decision, because the question they are answering is where on the curve to operate.</p>
<h2>Validate across time, not at random</h2>
<p>Random train-test splits leak information in fraud data. Fraud arrives in bursts — a compromised merchant, a stolen card tested rapidly, a campaign against one issuer — and a random split places transactions from the same burst on both sides, so the model has effectively seen the answer.</p>
<p>The result is validation performance that does not survive production. Splitting by time, training on earlier data and validating on later, gives a realistic picture and is usually a sobering one.</p>
<h2>Features carry more of the signal than the algorithm</h2>
<p>A single transaction contains little that distinguishes fraud. Amount and merchant category on their own are weak. The signal is in context: how this transaction compares with this cardholder's history, and how the card's recent activity compares with its own normal pattern.</p>
<p>Velocity features are the workhorses — count and value in the last hour, day and week, distinct merchants, distinct countries, time since the previous transaction, whether the merchant category is one this card has ever used. Geographic implausibility, where two transactions occur further apart than travel permits, is a strong signal.</p>
<p>All of this must be computed as it would have been at decision time. Using aggregates that include the transaction being scored is leakage, and it inflates offline results while producing nothing in production.</p>
<h2>The infrastructure constraint is latency</h2>
<p>An authorisation decision has a budget measured in tens of milliseconds. That constrains everything: the features must be retrievable in that window, which means precomputed and stored rather than calculated on demand, and the model must be small enough to score quickly.</p>
<p>This is why online and offline feature consistency is a recurring source of production defects. A feature computed one way in training and another way at serving time produces a model that behaves differently in production, and the discrepancy is difficult to detect because both pipelines look correct in isolation.</p>
<h2>Fraud adapts, so the model decays</h2>
<p>Unlike most prediction problems, this one has an adversary. When a pattern stops working, the people behind it change it. That means degradation is not gradual drift but a step change when a new technique appears.</p>
<p>Monitoring therefore needs to look at more than aggregate performance. Score distribution shifts, approval rate changes by segment, and the emergence of clusters of similar declined transactions all indicate something has changed before the outcome data confirms it.</p>
<p>Label delay compounds this. Confirmed fraud can take weeks to arrive through chargebacks, so recent performance is always partly unknown. Building the monitoring around leading indicators rather than confirmed labels is what makes it useful.</p>
<h2>Rules and models are complementary</h2>
<p>Replacing a rules engine with a model is usually the wrong ambition. Rules are immediate, explainable and adjustable within minutes — genuinely valuable when a specific attack is running right now and you need it stopped before retraining is possible.</p>
<p>Models generalise to patterns nobody has written a rule for. Most effective systems run both: rules for known patterns and for hard limits, a model for everything else, and a way for analysts to add a rule quickly when something new appears.</p>
<h2>Explaining a decline</h2>
<p>Analysts investigating a case, and support staff talking to a declined customer, both need to know why. A score with no reasons makes investigation slow and customer conversations impossible.</p>
<p>Feature attribution per decision addresses this, and it needs designing in rather than bolted on. It also feeds back into model improvement, because the cases where the stated reason looks wrong to an experienced analyst are the most informative examples you have.</p>
`,
});

/* ------------------------------------------------------------------ */

rewrite({
  slug: "healthcare-app-development-cost",
  title: "What Drives the Cost of a Healthcare Application",
  description:
    "Integration surface, compliance evidence and clinical validation account for most of the difference between a healthcare app and an ordinary one. Where the money goes.",
  category: "Healthcare",
  body: `
<p>Healthcare applications cost more than comparable consumer software, and the difference is not padding. It comes from three specific areas that ordinary applications do not have, each of which is straightforward to explain and easy to underestimate.</p>
<h2>Integration is the largest single factor</h2>
<p>A consumer app owns its data. A healthcare app almost never does — the patient record lives in an electronic health record system, results come from a laboratory system, images from an archive, appointments from a scheduling platform.</p>
<p>Connecting to these is where the schedule goes. FHIR has improved matters considerably, but coverage varies by vendor and by installation, and organisations frequently run older HL7 v2 interfaces alongside. The technical work is manageable; the discovery is not. Which fields are actually populated in this instance, as opposed to theoretically supported, is a question only answerable by looking at real data.</p>
<p>The cost driver is therefore the number of systems and how modern their interfaces are, not the number of screens. Two applications with identical user-facing scope can differ by a factor of three on this alone.</p>
<h2>Compliance is evidence, and evidence is work</h2>
<p>HIPAA and equivalent regimes require controls and the ability to demonstrate them. Access control tied to clinical role, audit trails of who viewed which record, encryption in transit and at rest, defined retention and disposal, and business associate agreements with every processor in the chain.</p>
<p>Most of these are not difficult individually. What costs is producing evidence continuously rather than assembling it before an assessment, and designing so that protected health information does not leak into places nobody classified — logs, analytics events, error reports, support tooling.</p>
<p>Building that in adds meaningfully to the initial cost and is far cheaper than retrofitting. Applications that treat compliance as a pre-launch checklist typically discover architectural problems at the least convenient point.</p>
<h2>Clinical safety and validation</h2>
<p>If the application influences clinical decisions, it needs clinical involvement in design and testing, which is a cost most software budgets do not include. Clinicians' time is expensive and scarce, and their review is not optional if the product is going to be safe.</p>
<p>Where the product meets the definition of a medical device — which is broader than most teams expect, and can include software that interprets data rather than merely displays it — the regulatory pathway adds substantially more: a quality management system, documented risk management, and a submission process measured in months.</p>
<p>Establishing early whether you are inside or outside that boundary is the single most valuable thing you can do for the budget, because the two answers describe different projects.</p>
<h2>Testing costs more because the data is harder</h2>
<p>You cannot test with production data. You need synthetic or de-identified data that reproduces the awkward shapes of real records — duplicate patients, merged records, corrected results arriving after the original, values outside expected ranges, and free-text fields containing things nobody anticipated.</p>
<p>Generating that data well is a real piece of work, and skipping it produces the familiar outcome of software that passes QA and fails in a clinic. De-identification itself needs care, since a dataset that permits re-identification is a disclosure.</p>
<h2>Accessibility is not optional here</h2>
<p>Patient-facing healthcare software is used by people who are unwell, elderly, distracted, in pain, or using assistive technology — disproportionately so compared with a general consumer product.</p>
<p>Building to WCAG 2.2 AA and testing with a screen reader is a genuine line item. It is also frequently a legal requirement, and in this domain the ethical argument is strong enough to stand on its own.</p>
<h2>Where costs are commonly underestimated</h2>
<p>Interface discovery, because the specification and the instance rarely match. Manual review paths for identity verification and data quality exceptions, which need operational staff as well as software. Ongoing compliance work, which does not stop at launch. And the integration testing window with the client's IT department, whose availability is not within your control.</p>
<h2>Where to spend and where not to</h2>
<p>Spend on integration discovery early, before committing to a schedule, because it determines everything after it. Spend on compliance architecture, since it is cheap now and expensive later. Spend on realistic test data.</p>
<p>Save by narrowing initial scope to one clinical workflow done properly rather than several done partially, and by deferring anything that pushes you across the medical device boundary until you have decided deliberately to cross it.</p>
`,
});

console.log("blog batch 4 written");
