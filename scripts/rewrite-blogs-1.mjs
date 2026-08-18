/**
 * Phase 3c, batch 1 — the five posts with the heaviest inherited filler.
 *
 * Conventions taken from the in-voice posts: author is "Maplecode", a category is set,
 * bodyHtml uses only p / h2 / h3 / ul / li / strong / em, internal links are root-relative,
 * and no statistic appears without a cited source. Existing slug, date and heroImage are
 * preserved so URLs and listing cards do not change.
 *
 *   node scripts/rewrite-blogs-1.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const path = (slug) => join(ROOT, "src/content/blog", `${slug}.json`);

/** Keep slug/date/heroImage, replace the writing. */
function rewrite({ slug, title, description, category, body }) {
  const existing = JSON.parse(readFileSync(path(slug), "utf8"));
  const bodyHtml = body.trim().replace(/\n{2,}/g, "\n");
  const words = (bodyHtml.replace(/<[^>]*>/g, " ").match(/[A-Za-z0-9'-]+/g) ?? []).length;
  const post = {
    slug,
    title,
    description,
    date: existing.date,
    category,
    author: "Maplecode",
    ...(existing.heroImage ? { heroImage: existing.heroImage } : {}),
    readingTime: Math.max(1, Math.round(words / 220)),
    bodyHtml,
  };
  writeFileSync(path(slug), `${JSON.stringify(post)}\n`);
  console.log(`  ${slug} — ${words} words, ${post.readingTime} min`);
}

/* ------------------------------------------------------------------ */

rewrite({
  slug: "digital-wallet-app-development",
  title: "What Makes Digital Wallet Development Harder Than It Looks",
  description:
    "The wallet UI is a weekend. The reconciliation, the dispute flow, the regulatory position on holding customer funds, and what happens when a top-up succeeds but the callback never arrives — that is the project.",
  category: "Fintech",
  body: `
<p>A wallet screen is not difficult to build. A balance, a top-up button, a transaction list, a send flow. A competent mobile developer produces something convincing in a fortnight, which is why so many wallet projects begin with optimistic estimates.</p>
<p>What follows is the part nobody scoped. Holding a customer's money is a regulated activity in most jurisdictions, the failure cases dominate real traffic, and the accounting has to survive an auditor who does not care how good the interface is. This is a walk through the parts that reliably turn a two-month estimate into a year.</p>
<h2>Deciding whether you are holding money at all</h2>
<p>The first question is not technical. If customer funds sit in a balance you control, you are probably conducting a regulated activity — issuing electronic money, operating a payment service, or something with a local name and a licensing regime attached. The thresholds and definitions differ by jurisdiction, and getting this wrong is not a bug you patch later.</p>
<p>There are architectures that avoid it. A wallet that stores a tokenised card and charges it per transaction never holds a balance. A closed-loop wallet usable only with the issuing merchant often sits in a lighter category. A wallet holding a general-purpose balance that can be sent to other users is the heaviest option, and it is the one most product teams sketch first because it demos best.</p>
<p>This decision determines your licensing, your capital requirements, your safeguarding obligations and a good deal of your architecture. It should be settled with counsel before anyone designs a schema, and it is worth understanding that a product decision made for user experience reasons can quietly change your regulatory category.</p>
<h2>The ledger is the product</h2>
<p>The most common serious defect we see in wallet systems is a balance stored as a mutable number on a user record. It is the obvious design and it is close to unrecoverable when something goes wrong, because when the number is incorrect there is no way to establish what it should have been.</p>
<p>What works is double-entry accounting: an append-only ledger of entries that each reference an account and an amount, with the balance derived by summing them. Nothing is ever updated in place. A correction is a new entry, not an edit. The balance becomes a computed view, which can be cached for performance but is always reconstructable from the entries.</p>
<p>This buys you the ability to answer questions you will definitely be asked. Why is this balance what it is. What was it on the third of March. Which entry was wrong. An auditor asking about a discrepancy from six months ago is a routine query rather than a forensic exercise.</p>
<p>Two details matter more than they appear. Store money as integers in the smallest currency unit — a floating-point balance will eventually be wrong by a fraction of a cent, and in aggregate that becomes a reconciliation break. And give every entry an idempotency key derived from the originating event, so a retried request cannot produce a duplicate entry.</p>
<h2>Partial failure is the normal case</h2>
<p>A top-up involves your system, a payment processor, a card network and an issuing bank. Any of them can time out, and a timeout is not a failure — it is an unknown outcome. The payment may have succeeded. The callback may arrive in four minutes, or tomorrow, or twice.</p>
<p>Systems designed around the success path handle this by guessing, and the guesses are expensive in both directions. Assume failure and you have taken the customer's money without crediting it. Assume success and you have credited a balance the customer never funded.</p>
<p>The workable pattern is to treat a payment as a state machine with an explicit pending state, and to reconcile against the processor rather than trusting callbacks. Callbacks are a latency optimisation; the authoritative answer comes from querying the processor for the transaction's status. A scheduled reconciliation that compares your pending entries against the processor's records catches everything the callbacks missed, and it needs to run frequently enough that a customer is not waiting on it.</p>
<h2>Disputes and reversals shape the schema</h2>
<p>Money can come back. A card top-up can be charged back weeks later. A transfer can be reversed. A merchant refund can arrive after the customer has already spent the balance elsewhere, which leaves an account negative and a policy question about who absorbs it.</p>
<p>Retrofitting this is where wallet projects lose months. Reversals are not deletions — the original entry stays and a compensating entry is added, because the history of what happened is itself information you need. That means the schema has to accommodate linked entries, and the balance calculation has to account for holds and pending reversals rather than just settled amounts.</p>
<h2>Where the security work actually is</h2>
<p>Most wallet security attention goes to the login. That matters, but account takeover in wallets more often runs through account recovery, and through the support process. A password reset flow that verifies a phone number is only as strong as your resistance to SIM swap. A support agent who can change a registered device is an attack surface with a salary.</p>
<p>The controls that pay for themselves are unglamorous: velocity limits per account and per device, a hold period on funds after a device or contact change, step-up authentication tied to transaction value rather than applied uniformly, and an audit trail of every support action taken on an account. Fraud in wallets is usually a process failure rather than a cryptographic one.</p>
<h2>What a realistic plan looks like</h2>
<p>The regulatory position comes first, because it constrains everything after it. Then the ledger, because retrofitting double-entry accounting onto a system with live balances is a migration nobody enjoys. Then one funding method end to end, including its reconciliation and its dispute path, before adding a second. Then the interface, which is genuinely the part that goes quickly.</p>
<p>Teams that sequence it the other way — interface first, ledger later, compliance in parallel — usually end up rebuilding the middle. If you are weighing this up, our note on <a href="/blog/build-versus-buy-decision">build versus buy</a> is worth reading first: for a general-purpose wallet, a licensed provider handling the balance and the compliance is very often the better commercial answer, and the interesting engineering is then in what you build on top.</p>
`,
});

/* ------------------------------------------------------------------ */

rewrite({
  slug: "api-development-services",
  title: "API Design Decisions You Cannot Undo Later",
  description:
    "Versioning, pagination, error semantics and identifier choices are cheap to get right at the start and expensive to change once anyone depends on them. A practical look at which decisions are genuinely irreversible.",
  category: "Engineering Strategy",
  body: `
<p>Most API design advice concerns style — resource naming, verb selection, whether to use plural nouns. Those matter for consistency and almost never for cost, because renaming an endpoint before anyone uses it is free.</p>
<p>The decisions that matter are the ones that become permanent the moment a third party writes code against them. Once an external client depends on your response shape, your error format or your identifier scheme, changing it is a migration project with a communication plan attached. This is about which decisions fall into that category, and what to do about them before they harden.</p>
<h2>Versioning: pick a mechanism, not a philosophy</h2>
<p>The argument about whether versions belong in the URL, a header, or a media type consumes more time than it deserves. All three work. What matters is committing to one before your first external consumer, and being clear about what constitutes a breaking change.</p>
<p>That second part is where teams actually get into trouble. Adding an optional field is usually safe. Adding a required request field is not. Changing a field's type is not. Narrowing an enum is not — and neither, less obviously, is <em>widening</em> one, because clients that switch exhaustively on its values will encounter something they do not handle.</p>
<p>URL versioning is the most operationally straightforward: it is visible in logs, easy to route, and unambiguous when debugging. Its cost is that it encourages whole-API version bumps for a single endpoint change. Header versioning is more granular and harder to debug, because the version is invisible in the places you look first when something breaks.</p>
<h2>Pagination decided at the wrong moment</h2>
<p>Offset pagination — <em>limit</em> and <em>offset</em> — is the obvious first choice, works immediately, and breaks in two specific ways that only appear later.</p>
<p>It is inconsistent under concurrent writes. If a record is inserted while a client is paging, page two contains an item that was on page one, and something is skipped. For a UI this is a minor irritation. For a client synchronising your data into their system, it is silent data loss that surfaces weeks later as a mismatch nobody can explain.</p>
<p>It also degrades. A database asked for offset 100000 generally has to walk the rows it is skipping. Perfectly fast in testing against ten thousand records; a timeout against ten million.</p>
<p>Cursor pagination — an opaque token pointing at a stable sort position — avoids both. It is slightly more work to implement and considerably less pleasant to explore by hand, which is why it loses the initial decision. Switching later means supporting both, because your existing clients have offset logic baked in. If you expect clients to bulk-read your data, choose cursors at the start.</p>
<h2>Error responses are part of your contract</h2>
<p>Clients write code against your errors. If a validation failure returns a 400 with a JSON body in one endpoint and a 422 with a plain-text message in another, every consumer builds a small pile of special cases, and each of those becomes something you cannot change.</p>
<p>What a client needs is a stable machine-readable code they can branch on, a human-readable message for logs, and field-level detail for validation failures. The message text should be safe to change; the code should not be. Making that distinction explicit in your documentation saves you from a situation where a copy edit breaks a consumer's error handling — which does happen.</p>
<p>One thing worth deciding deliberately: whether a partially successful bulk operation returns 200 with per-item results, or fails atomically. Both are defensible. Changing your mind later is not, because clients have built reconciliation logic on the answer.</p>
<h2>Identifiers leak more than you intend</h2>
<p>Sequential integer identifiers expose two things. They tell anyone who can see them roughly how many records you have and how fast that is growing, which is commercial information. And they make enumeration trivial, so any endpoint with a weak authorisation check becomes a bulk extraction tool.</p>
<p>Opaque identifiers — UUIDs, or prefixed random strings — avoid both. They cost a little more storage and, if used as a clustered primary key, can hurt insert performance depending on your database. The usual answer is an internal sequential key for storage and an external opaque identifier for the API, which keeps both properties.</p>
<p>Changing identifier format after clients have stored your identifiers in their systems is close to impossible. This is worth ten minutes at the start.</p>
<h2>Rate limits are a design feature</h2>
<p>An API without rate limits has a rate limit; it is just undocumented and equal to whatever crashes it first. Setting explicit limits is partly about protection and mostly about being predictable — a client that knows the limit can design for it, whereas a client discovering it during a production incident cannot.</p>
<p>Return the limit, remaining quota and reset time in headers on every response rather than only when rejecting. Use 429 with a <em>Retry-After</em> value. Both of these let a well-behaved client back off correctly instead of retrying immediately and making things worse.</p>
<h2>What to settle before the first external consumer</h2>
<p>Versioning mechanism and your definition of a breaking change. Pagination strategy, chosen against how clients will actually read your data. A single error shape used everywhere. Identifier format. Rate limit semantics, including the headers.</p>
<p>None of these take long. All of them are cheap now and expensive after adoption, which is the only distinction that reliably matters in API design. Style guides can be revised at any time; contracts cannot.</p>
`,
});

/* ------------------------------------------------------------------ */

rewrite({
  slug: "robo-advisor-app-development",
  title: "Robo-Advisor Development: The Parts That Are Not the Algorithm",
  description:
    "Portfolio construction is the well-documented part. Suitability assessment, rebalancing under tax constraints, custody integration and proving why a recommendation was made are where the work actually is.",
  category: "Fintech",
  body: `
<p>The optimisation problem at the centre of a robo-advisor is well understood and has been for decades. Mean-variance portfolio construction is textbook material, the libraries exist, and a competent quantitative developer produces a working allocation engine quickly.</p>
<p>That engine is a small fraction of the system. The rest is regulated advice, custody integration, tax-aware rebalancing, and the ability to reconstruct years later why a specific client was told to do a specific thing. Those are the parts that determine the timeline.</p>
<h2>Advice is a regulated act, and the interface is part of it</h2>
<p>Recommending that someone invest in something is, in most jurisdictions, regulated financial advice. That obligation attaches to what your product does, not to how you describe it, and a disclaimer stating that nothing here constitutes advice does not change the analysis if the product plainly gives advice.</p>
<p>The practical consequence is that suitability is an engineering requirement. You need to establish a client's circumstances, risk capacity and objectives, and demonstrate that the recommendation follows from them. That means the questionnaire is not a signup form to optimise for completion — it is evidence, and the pressure to shorten it for conversion is in direct tension with the obligation it exists to satisfy.</p>
<p>It also means every recommendation needs to be reproducible. If a client complains in three years, you need to show the inputs, the model version, the parameters and the resulting allocation as they were on that day. That is a versioning and immutability requirement running through the whole system, and it is difficult to add afterwards.</p>
<h2>Rebalancing is where the real complexity lives</h2>
<p>Constructing a target allocation is straightforward. Moving an actual portfolio toward it, repeatedly, under real constraints, is not.</p>
<p>Trading costs mean the optimal trade is frequently no trade. Drift of half a percent is not worth a transaction, so you need threshold logic, and the threshold interacts with account size — the same percentage drift on a small account may be a trade whose cost exceeds the benefit.</p>
<p>Tax makes it substantially harder in jurisdictions where realised gains are taxable. Selling an appreciated holding to rebalance creates a liability, which may exceed the benefit of being correctly allocated. Doing this properly means lot-level tracking, tax-aware ordering of sales, awareness of wash-sale or bed-and-breakfast rules, and sometimes deliberately holding an imperfect allocation because correcting it costs more than the drift.</p>
<p>Then there is cash. Dividends arrive, contributions arrive, withdrawals are requested. Each is an opportunity to rebalance without selling anything, which is the cheapest possible correction. A system that only rebalances on a schedule misses those, and over years that is a measurable difference in client outcomes.</p>
<h2>Custody integration constrains the design</h2>
<p>You are almost certainly not holding the assets. A custodian or broker does, and their interface shapes what your product can honestly promise.</p>
<p>Settlement is not instant. Fractional share support varies. Order types differ. Some custodians batch orders at specific times, which means a client pressing a button at ten in the morning gets a price determined hours later. Corporate actions — splits, mergers, spin-offs — arrive as data you have to handle correctly or your positions silently diverge from reality.</p>
<p>The most common design error is building the product as though positions update immediately, then discovering that reconciliation against the custodian's end-of-day file disagrees with what the client was shown. The custodian is authoritative. Your system holds a view of the truth that needs reconciling on a defined cadence, with a clear rule for what a client sees while the two disagree.</p>
<h2>The audit trail is a feature, not logging</h2>
<p>Regulated advice needs a reconstructable history. Not just what the portfolio held, but what the client told you, which model version ran, which parameters applied, what was recommended, what the client chose, and which trades resulted.</p>
<p>Treating this as application logging is the mistake. Logs rotate, get sampled, and are structured for debugging rather than for reconstruction. What you need is domain data: immutable records of assessments, recommendations and decisions, versioned and queryable, with a retention period matching your regulatory obligation rather than your observability budget.</p>
<h2>Sequencing that works</h2>
<p>Establish the regulatory position first, with counsel, because whether you are giving advice or offering execution-only access changes the entire product. Then the custody integration, since its constraints are not negotiable and are better discovered early. Then the ledger and audit model. Then suitability. The allocation engine, the part everyone wants to start with, can come last and will take the least time.</p>
<p>If the answer to the first question is that you would rather not be a regulated adviser, that is a legitimate product decision — and it points at a materially simpler system.</p>
`,
});

/* ------------------------------------------------------------------ */

rewrite({
  slug: "ev-charging-management-software",
  title: "EV Charging Software: Why the Hard Part Is Offline Chargers",
  description:
    "OCPP, roaming, tariffs and settlement are all manageable. The design problem is a charger on a flaky mobile connection that has to authorise, meter and bill correctly anyway.",
  category: "Mobility",
  body: `
<p>Charge point management systems look like a straightforward distributed application: devices report status, users start sessions, the platform bills. The protocols are standardised, the domain is not conceptually deep, and a working prototype comes together quickly.</p>
<p>Then you deploy to a car park with one bar of signal, and the assumptions start failing. A charger that cannot reach your backend still has a car plugged into it and a customer expecting electricity. What your system does in that moment determines whether the product is viable.</p>
<h2>Chargers are unreliable clients you do not control</h2>
<p>A charge point is an embedded device in an outdoor enclosure, on a connection that varies from adequate to absent, running firmware from a manufacturer whose interpretation of the specification is their own. It may be rebooted by a passer-by. It may lose connectivity mid-session and return with a meter reading that does not match what you last recorded.</p>
<p>OCPP defines the message exchange, which helps considerably. What it does not do is make implementations consistent. Different vendors handle reconnection, message ordering and error states differently, and in practice you will discover a firmware version that sends a StopTransaction with no matching StartTransaction. Your system has to be robust to that rather than treating it as impossible.</p>
<p>The design consequence: treat charger messages as an event stream that may arrive late, out of order, or duplicated, and reconcile from meter values rather than from your own assumption about session state. A session's energy delivered should be derived from start and stop meter readings, not accumulated from periodic updates that may have gaps.</p>
<h2>Offline authorisation is a business decision</h2>
<p>When a charger cannot reach the backend, someone must decide whether to deliver energy. There is no technically correct answer, only a commercial one, and it needs deciding explicitly rather than defaulting to whatever the firmware does.</p>
<p>Refusing all offline sessions protects revenue and produces the worst possible customer experience — a charger that appears functional and refuses to work. Allowing them accepts some unbilled energy and theft risk. Most operators land in between, using a locally cached authorisation list so known-good tokens work offline while unknown ones do not.</p>
<p>That cache introduces its own problem: it goes stale. A revoked card keeps working until the charger reconnects. Bounding that window is a real design parameter, and it interacts with how long you are willing to let a charger operate disconnected at all.</p>
<h2>Roaming multiplies the failure modes</h2>
<p>Roaming — letting a driver from another network use your chargers — is where most complexity enters. You now have a third party in the authorisation path, meaning an additional network hop with its own latency and availability, and a settlement relationship where both sides must agree on what happened.</p>
<p>Disputes are routine rather than exceptional. Your record says 34.2 kWh; theirs says 33.8. Someone has to reconcile, which means you need session records detailed enough to defend — meter readings with timestamps, not just a total. Sessions that failed to start need to be distinguishable from sessions that started and delivered nothing, because those settle differently.</p>
<p>Two things reduce the pain considerably: an authoritative session record built from meter values, and a reconciliation process that runs continuously rather than at month end. Discovering a systematic discrepancy after thirty days means thirty days of disputed settlement.</p>
<h2>Tariffs are more complicated than they look</h2>
<p>Charging tariffs combine energy price, time-based components, occupancy fees for remaining plugged in after charging completes, session fees, and often different rates by time of day. Some jurisdictions require price transparency before a session starts, which means you must be able to quote a rate for a session whose duration and energy are unknown.</p>
<p>Build this as a rating engine over session events rather than as pricing logic inside the session handler. The reason is dull and important: tariffs change, and you will need to re-rate historical sessions after discovering a configuration error. If pricing was applied inline and only the total was stored, you cannot.</p>
<h2>What to get right early</h2>
<p>Meter-derived session records, so energy delivered is defensible. An explicit, deliberate offline authorisation policy with a bounded staleness window. A rating engine separate from session handling. Continuous reconciliation with roaming partners. And enough tolerance for malformed firmware behaviour that one vendor's quirk does not corrupt your billing.</p>
<p>The customer-facing app, which is where most attention goes at the start, is comparatively simple — and much easier to build once the session record underneath it is trustworthy.</p>
`,
});

/* ------------------------------------------------------------------ */

rewrite({
  slug: "smart-grid-for-a-sustainable-ev-charging-infrastructure",
  title: "Grid Constraints Decide Where EV Charging Can Actually Go",
  description:
    "Charger deployment is limited by available grid capacity far more than by hardware cost. What load management, local balancing and flexibility agreements change — and what they cannot.",
  category: "Mobility",
  body: `
<p>The obvious constraint on charging infrastructure looks like capital: chargers cost money, so deployment is a funding problem. In practice the binding constraint is usually electrical. The site has a connection rated for what the building needed before anyone considered charging vehicles, and upgrading it involves a distribution network operator, a queue and a timeline measured in quarters.</p>
<p>This changes what software is for. The interesting problem is not managing chargers; it is delivering acceptable charging within a capacity limit you cannot raise.</p>
<h2>The arithmetic that stops projects</h2>
<p>A site with a 100 kVA connection already using 60 kVA at peak has roughly 40 kVA of headroom. That is one rapid charger, or a handful of slower ones, and nothing like the dozen bays the site plan assumed. Requesting more capacity means a formal application, possible reinforcement of the local network, and a cost that can exceed the chargers by a wide margin.</p>
<p>Load management changes this materially, because the assumption behind the naive calculation — that every charger draws maximum power simultaneously — is almost never true. Vehicles arrive at different times, charge at declining rates as batteries fill, and frequently remain plugged in long after they have finished. A site whose chargers coordinate can install considerably more capacity than its headroom would suggest, provided it can guarantee the aggregate never exceeds the limit.</p>
<p>That guarantee is the engineering requirement, and it must hold under failure. If the coordinating system becomes unreachable, chargers must fail to a safe aggregate draw rather than to full power. A load management system whose failure mode is tripping the site's main breaker is worse than no load management.</p>
<h2>Fair allocation is a policy question</h2>
<p>Once capacity is shared, you are allocating a scarce resource between users, and there is no neutral algorithm. Equal division is simple and leaves fast-charging vehicles constrained by slow ones. First-come-first-served rewards early arrivals. Prioritising by departure time serves users best and requires them to declare it honestly, which they will not always do.</p>
<p>Whatever you choose becomes visible to users as fairness or unfairness, and it needs stating rather than emerging from implementation detail. The most common practical arrangement is a floor for every connected vehicle plus proportional distribution of remaining headroom, which avoids the outcome nobody accepts — arriving, plugging in, and receiving nothing at all.</p>
<h2>Time-of-use pricing and what it actually shifts</h2>
<p>Where tariffs vary by time, moving load to cheaper periods is worth real money, and for overnight depot or workplace charging the flexibility is genuine: a vehicle plugged in at six in the evening and needed at seven in the morning has thirteen hours to absorb a few hours of charging.</p>
<p>The limits are worth being honest about. Public rapid charging has almost no flexibility, because the driver is waiting. Vehicles arriving nearly empty need charging now regardless of price. And optimising purely on price can concentrate demand at the moment a cheap window opens, producing a spike that breaches the site limit — which is why price optimisation and capacity management have to be the same system rather than two systems with different objectives.</p>
<h2>Flexibility as a revenue stream, with caveats</h2>
<p>Network operators in several markets pay for the ability to reduce load on request. Aggregated charging is well suited to this, since a fleet of connected vehicles represents controllable demand. It can turn a cost centre into something closer to break-even.</p>
<p>The obligations are real, though. Participation usually means committing to a response within a defined time and demonstrating it afterwards with metered evidence. That means measurement infrastructure, a control path reliable enough to depend on, and a baseline methodology both parties accept. It also means occasionally degrading service for users who did not agree to it, which needs to be reflected in what you promise them.</p>
<h2>Bidirectional charging: promising, not yet routine</h2>
<p>Vehicle-to-grid inverts the picture by making vehicles a storage resource. The engineering is demonstrably possible and pilots exist. What is not yet settled in most markets is the commercial and regulatory framework — metering treatment of energy that flows both ways, warranty implications of additional battery cycling, and which grid codes apply.</p>
<p>Worth designing so you are not excluded from it later. Not worth building a business case on today, in most jurisdictions.</p>
<h2>Where to start</h2>
<p>Establish the site's actual available capacity before specifying hardware, because that number determines the design. Build load management with a safe failure mode. Decide and publish an allocation policy. Combine price optimisation and capacity management in one place. Then, if your market supports it, look at flexibility revenue.</p>
<p>Projects that specify chargers first and discover the connection limit afterwards are the common failure, and the resulting redesign is more expensive than the survey would have been.</p>
`,
});

console.log("blog batch 1 written");
