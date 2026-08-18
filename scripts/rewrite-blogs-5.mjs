/**
 * Phase 3c, batch 5 — the last six inherited posts.
 *
 * Drafted with the extension built in from the start, since batches 1-4 all needed one.
 *
 *   node scripts/rewrite-blogs-5.mjs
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
  slug: "ai-driven-zero-trust-cybersecurity",
  title: "Zero Trust Without the Product Catalogue",
  description:
    "Zero trust is an architectural position, not a product you buy. What it actually requires, where machine learning genuinely helps, and the sequence that avoids stalling.",
  category: "Security",
  body: `
<p>Zero trust has been marketed hard enough that the term now mostly signals a purchase. The underlying idea is simpler and older than the product category: stop treating network location as evidence of trustworthiness.</p>
<p>That is an architectural position rather than a technology, and most of the work involved is identity and inventory rather than anything you can install.</p>
<h2>What the perimeter model actually assumed</h2>
<p>Traditional network security assumed that inside the firewall was safe and outside was not. That was always an approximation and became untenable once applications moved to cloud services, staff worked from anywhere, and contractors and vendors needed access to specific systems.</p>
<p>The observable failure is lateral movement. An attacker who obtains any foothold — one phished credential, one vulnerable device — finds that the internal network trusts them. Most significant breaches follow this shape: modest initial access, extensive movement afterwards.</p>
<p>Zero trust says the network grants nothing. Every request is authenticated and authorised on its own merits, regardless of origin.</p>
<h2>Identity is the actual project</h2>
<p>If network position no longer grants access, identity must, which means your identity infrastructure becomes load-bearing in a way it probably is not today.</p>
<p>That requires a single authoritative source of who exists, complete coverage of applications behind it — including the legacy one with local accounts — and phishing-resistant authentication. It also requires the same rigour for non-human identities: service accounts, automation, machine-to-machine access. Those are frequently the weakest part, holding standing privileges with credentials that were set once and never rotated.</p>
<p>Organisations that stall usually stall here. The controls are understood; the inventory work of finding every application and every service account is tedious and unavoidable.</p>
<h2>Segmentation, at a realistic granularity</h2>
<p>Limiting lateral movement means workloads can only reach what they need. The aspiration is per-workload policy; the practical version is usually coarser, because writing exact policy for every service requires knowing what talks to what, which most organisations do not.</p>
<p>The useful sequence is to observe traffic first, in a monitoring mode, then write policy from what you see, then enforce. Attempting to write policy from architecture diagrams produces outages, because the diagrams omit the connections nobody documented.</p>
<h2>Where machine learning genuinely contributes</h2>
<p>The honest answer is anomaly detection on access patterns, and it is a supporting signal rather than a decision-maker.</p>
<p>Behavioural baselines — this account normally accesses these systems, from these locations, at these hours — can flag deviations that rules would miss. A credential used successfully but atypically is exactly what a stolen credential looks like, and no static rule expresses that well.</p>
<p>The limitation is precision. Behaviour changes for innocent reasons constantly: new project, new role, travel, a genuine change in working hours. A system that blocks on anomaly will block legitimate work often enough to be switched off. What works is graduated response — increase authentication requirements, log more, alert an analyst — rather than a binary decision.</p>
<p>The other genuine contribution is triage: ranking a large alert volume so investigators reach real cases sooner. That is valuable and unglamorous, and it does not require the model to be right, only to be better than arrival order.</p>
<h2>Device posture, honestly assessed</h2>
<p>Zero trust models usually include device health in the access decision — patched, encrypted, managed. That works well for corporate devices and becomes contentious for personal ones.</p>
<p>Requiring management agents on personal devices raises legitimate privacy objections and is frequently resisted. The workable compromise is tiering access by device: managed devices reach sensitive systems, unmanaged ones reach a limited set through a browser with no local data. That is a policy decision with real trade-offs rather than a technical one, and it needs deciding explicitly.</p>
<h2>A sequence that tends to work</h2>
<p>Consolidate identity and get phishing-resistant authentication everywhere, including the applications that were skipped last time. Inventory service accounts and remove standing privilege. Observe network traffic before writing segmentation policy. Add behavioural monitoring as a signal feeding graduated response, not as a gate.</p>
<p>Notice that only the last of those is a product purchase. Programmes that begin with the purchase generally discover that the identity work was the prerequisite, and do it afterwards at greater cost.</p>
<h2>What it does not solve</h2>
<p>Zero trust reduces lateral movement. It does not prevent initial access, protect against a compromised administrator, or help with a vulnerability in an application that a legitimate user is entitled to reach.</p>
<p>Worth being clear about that internally, because a programme sold as eliminating breach risk will be judged against a promise it was never able to keep.</p>
`,
});

/* ------------------------------------------------------------------ */

rewrite({
  slug: "cybersecurity-in-fintech",
  title: "Fintech Security: Where the Losses Actually Come From",
  description:
    "Account takeover, API abuse, insider access and third-party breach account for most fintech loss. Where controls belong when the product is money.",
  category: "Financial Services",
  body: `
<p>Fintech security discussions tend toward encryption and infrastructure hardening, both of which are largely solved by using competent managed services. The losses come from elsewhere.</p>
<p>They come from valid credentials used by the wrong person, from APIs behaving as designed under abuse, from insiders with more access than their role requires, and from a third party you connected to.</p>
<h2>Account takeover, and the recovery path</h2>
<p>The most common route into a customer account is not breaking authentication but going around it. Password reset flows, support processes and device re-registration are all designed to help legitimate users who are locked out, and each is a path an attacker can walk.</p>
<p>SMS-based verification is the weakest common link, because SIM swap is inexpensive and well documented. Push approval fatigue is the second, where repeated prompts eventually get accepted. Both are addressed by phishing-resistant methods bound to the origin.</p>
<p>The control that consistently pays for itself is a hold period on funds movement after a credential, device or contact change. It is friction customers tolerate and it removes the value of the takeover, since the attacker's window closes before they can extract anything.</p>
<h2>Support is an attack surface with a salary</h2>
<p>Social engineering against support staff is a reliable route because support exists to be helpful under pressure. An agent who can change a registered phone number, waive a verification step, or read back partial account details is an available capability.</p>
<p>The controls are procedural and enforceable in software: limit what any single agent can change unilaterally, require a second approval for high-risk changes, log every action against an account with the agent's identity, and detect unusual patterns of agent activity. Most fintech firms monitor customer behaviour closely and staff behaviour hardly at all, which is an asymmetry worth correcting.</p>
<h2>APIs get abused within their specification</h2>
<p>The distinctive fintech API problem is not injection or broken authentication but enumeration and abuse of endpoints working exactly as designed.</p>
<p>An account lookup that confirms whether a phone number is registered is a valid feature and an enumeration oracle. A balance endpoint with generous rate limits lets an attacker with one compromised credential map an account's activity. A payment endpoint with sequential identifiers invites walking the range.</p>
<p>Mitigations: opaque identifiers so enumeration produces nothing, rate limits per account rather than per address, uniform responses that do not distinguish "no such account" from "wrong credential", and monitoring for access patterns that are technically permitted and behaviourally strange.</p>
<h2>Insider access, mostly through accumulation</h2>
<p>Malicious insiders are rare. Excessive insider access is routine, and it accumulates without anyone deciding it — permissions granted for a project and never revoked, an engineer with production database access from an incident two years ago, a role that expanded as someone changed jobs internally.</p>
<p>The practical control is time-bound access rather than standing privilege, with elevation requiring a reason that is recorded. Combined with periodic review, that keeps the blast radius of any compromised employee account small, which matters far more than the rare deliberate insider.</p>
<h2>Third parties inherit your trust</h2>
<p>Fintech products depend on many external services — processors, KYC providers, data aggregators, cloud vendors. Each connection is a trust relationship, and a breach at any of them may become your incident.</p>
<p>Due diligence at onboarding is standard and insufficient, because it is a point-in-time assessment of a relationship that continues for years. What helps more: minimum necessary data shared with each party, credentials scoped narrowly and rotated, monitoring of what each integration actually does, and a contractual notification obligation with a defined timeframe.</p>
<p>It is also worth knowing which of your vendors depend on the same upstream provider, since a single failure can affect several of your integrations at once.</p>
<h2>Detection has to reach the money</h2>
<p>Security monitoring frequently watches infrastructure and misses the product. In fintech the informative signals are financial: a pattern of small transfers to new payees, a sequence of failed then successful authentications followed by a withdrawal, an account whose behaviour changes shape immediately after a contact detail update.</p>
<p>Those correlations sit across identity systems, the ledger and support activity. Systems where each is monitored separately catch each piece and miss the sequence, which is the thing you needed to see.</p>
<h2>Where to concentrate</h2>
<p>Phishing-resistant authentication with a funds-movement hold after credential changes. Support actions limited, logged and monitored. Opaque identifiers and per-account rate limiting. Time-bound internal access. Correlated detection across identity, ledger and support.</p>
<p>Encryption and patching still matter and are largely handled by choosing competent infrastructure. The list above is where the money is actually lost.</p>
`,
});

/* ------------------------------------------------------------------ */

rewrite({
  slug: "fraud-detection-software-development",
  title: "Building Fraud Detection: Decisions Before Models",
  description:
    "Where the decision point sits, what latency you can afford, how labels arrive and who reviews an alert determine the system. The model is downstream of all four.",
  category: "Financial Services",
  body: `
<p>Fraud detection projects usually begin with a model and discover the system afterwards. The more reliable order is the reverse, because four decisions constrain everything the model can be, and all four are architectural.</p>
<h2>Where the decision happens</h2>
<p>Blocking in real time, before a transaction completes, gives a latency budget measured in tens of milliseconds and prevents loss outright. Reviewing after the fact allows far more computation and richer context, and accepts that some loss has already occurred and must be recovered.</p>
<p>These are different systems, not different settings. Real-time requires precomputed features, a small fast model and a hard timeout with a defined default when it is exceeded. Post-hoc allows the opposite in every respect.</p>
<p>Most mature systems run both — a fast inline check and a slower analytical pass — and knowing which decisions belong where is the first architectural question rather than an optimisation.</p>
<h2>What your latency budget actually is</h2>
<p>The number matters because it eliminates options. Under fifty milliseconds, features must be retrieved rather than computed, which means a store maintained continuously and kept consistent with how those features are calculated in training.</p>
<p>That consistency requirement is the most common source of production defects in these systems. A feature computed one way offline and another way online produces a model whose live behaviour differs from its validated behaviour, and the discrepancy is hard to spot because both pipelines look correct on their own.</p>
<h2>How labels arrive, and how late</h2>
<p>Fraud labels are delayed and incomplete. A chargeback can take weeks. Some fraud is never reported. Some reported fraud is not fraud but a customer dispute or a family member's transaction.</p>
<p>Two consequences follow. Recent performance is always partly unknown, so monitoring cannot depend on confirmed labels and must use leading indicators — score distributions, approval rates by segment, clusters of similar declines. And the training data is systematically biased, because transactions you blocked have no outcome at all, so the model never learns whether it was right.</p>
<p>The standard mitigation is allowing a small random sample through below the block threshold to obtain unbiased labels. It is uncomfortable and it is what keeps the model from becoming confident about a region it no longer observes.</p>
<h2>Who reviews an alert, and what they need</h2>
<p>Alerts go to people, and the capacity of that team sets your operating point far more than model quality does. A model that generates a thousand alerts a day for a team of three is not a good model regardless of its precision.</p>
<p>What the analyst needs is context in one place: the account's history, the reasons this transaction scored as it did, similar recent cases, and the ability to record an outcome that feeds back into training. Systems that surface a score without reasons make investigation slow and the feedback poor, which degrades the model over time.</p>
<p>Analyst dispositions are also your highest-quality label source, arriving far sooner than chargebacks, so the review tool is part of the modelling infrastructure rather than a separate operational concern.</p>
<h2>Rules and models both, permanently</h2>
<p>A rules engine is not a legacy artefact to be replaced. Rules are immediate, explainable and changeable within minutes, which is exactly what you need when a specific attack is running now and retraining takes days.</p>
<p>Models generalise to patterns nobody wrote a rule for. The productive arrangement runs both, with a clear precedence, and gives analysts the ability to add a rule quickly. Insisting on a pure machine learning system removes your fastest response mechanism.</p>
<h2>The adversary adapts, which changes monitoring</h2>
<p>Unlike most prediction problems, this one has an opponent who observes your behaviour. When a technique stops working they change it, so degradation arrives as a step change rather than gradual drift.</p>
<p>Monitoring must therefore watch for novelty as well as performance: clusters of similar transactions that are new, shifts in the score distribution, changes in which features are driving decisions. By the time confirmed loss data shows a problem, the campaign has been running for weeks.</p>
<h2>Setting the threshold is a business decision</h2>
<p>Precision and recall trade against each other, and where you operate depends on the relative cost of a missed fraud and a declined legitimate customer. The second cost is consistently underestimated because it is delayed and diffuse — the lost sale is visible, the customer who quietly uses a different provider afterwards is not.</p>
<p>Present the trade as a curve rather than a single number, get the business to choose a point, and revisit it as conditions change. Engineering teams that set the threshold themselves are making a commercial decision by default.</p>
`,
});

/* ------------------------------------------------------------------ */

rewrite({
  slug: "telecom-fraud-protection-solutions",
  title: "Telecom Fraud: High Volume, Thin Margins, Fast Losses",
  description:
    "Interconnect bypass, subscription fraud, wangiri and account takeover each need different detection. Why telecom fraud is caught by reconciliation more than by models.",
  category: "Telecom",
  body: `
<p>Telecom fraud has a property that makes it distinct: losses accumulate at machine speed against thin per-unit margins. A revenue share scheme running overnight generates traffic that is entirely legitimate at the network level and enormously expensive by morning.</p>
<p>That shapes the defence. Detection has to be continuous, and reconciliation matters more than sophisticated modelling.</p>
<h2>The main categories behave differently</h2>
<p>Interconnect bypass — routing international calls over the internet and reinjecting them locally to avoid termination fees — presents as unusual concentrations of calls from a small number of local numbers with no matching human pattern. It is detected largely through traffic analysis and test calling.</p>
<p>Subscription fraud obtains service with no intention to pay, often using stolen or synthetic identities. The signal is at onboarding rather than in usage, which makes it an identity problem more than a network one.</p>
<p>Wangiri generates missed calls from premium numbers to prompt expensive callbacks. It is detectable by pattern — many very short calls from one range — and the countermeasure is largely blocking rather than modelling.</p>
<p>Account takeover on a subscriber account enables SIM swap, which is a route into everything else the victim owns. This is where the harm extends well beyond the operator's own revenue.</p>
<h2>Reconciliation catches more than models</h2>
<p>The most productive control in telecom is not a classifier. It is continuous reconciliation between what the network delivered, what was rated, and what was billed or settled.</p>
<p>Revenue leakage typically presents as a small persistent gap rather than an obvious failure. Counts that do not match between network elements and mediation. Rated events that never reached an invoice. Roaming records where your total and the partner's disagree slightly and consistently.</p>
<p>Finding those requires comparable records at each hop and alerting on divergence rather than on absolute thresholds. Doing it monthly means a month of accumulation and no way to identify when it started; doing it continuously turns the same problem into a small daily correction.</p>
<h2>SIM swap deserves specific attention</h2>
<p>SIM swap is a telecom control failure with consequences almost entirely borne by other industries — banks, exchanges, anyone using SMS for verification. That asymmetry means operators frequently under-invest relative to the harm caused.</p>
<p>The controls are known and mostly procedural: stronger verification for swap requests, a delay before the new SIM becomes active, notification to the existing device and to the registered contact, and limiting what a single support agent can complete alone. Publishing a swap-recency signal that banks can query is one of the more effective interventions available, and it requires operator cooperation rather than technology.</p>
<h2>Signalling security is still weak in places</h2>
<p>Legacy signalling protocols were designed for a small set of mutually trusting operators and carry weak authentication. That legacy persists in interconnect, and it enables location tracking and message interception where filtering is inadequate.</p>
<p>Newer generations improve the position, but a network is only as strong as the oldest interconnect it maintains, and roaming agreements keep old paths alive. Auditing what your interconnect partners can actually do — as opposed to what the agreement says — is worth the exercise.</p>
<h2>Detection has to be near real time</h2>
<p>Because losses accumulate quickly, a system that identifies fraud in a daily batch has already lost the day. Practical systems score in the stream and act within minutes.</p>
<p>That constrains the architecture the same way it does in payments: features precomputed and retrievable, models small enough to score fast, and idempotent event handling because records arrive duplicated and out of order at volume.</p>
<p>Automated response needs care. Blocking a range automatically is powerful and occasionally blocks legitimate traffic, so graduated responses — throttle, flag for review, require verification — are usually safer than a binary cut.</p>
<h2>Where to start</h2>
<p>Continuous reconciliation at every hop, because it finds leakage that no model is looking for. Identity verification at onboarding, since subscription fraud is decided there. Specific SIM swap controls with a delay and notification. Then stream-based detection for the usage patterns that remain.</p>
<p>The order matters: a detection model on top of unreconciled data will produce alerts about a picture that is already inaccurate.</p>
`,
});

/* ------------------------------------------------------------------ */

rewrite({
  slug: "recommendation-system",
  title: "Recommender Systems: The Cold Start Never Ends",
  description:
    "New users and new items arrive continuously, so cold start is a permanent operating condition. Plus why offline metrics mislead and what feedback loops do to a catalogue.",
  category: "AI Engineering",
  body: `
<p>Recommender systems are usually described as a modelling problem and behave in production as a data and feedback problem. The algorithms are well documented and largely commoditised; the difficulties are structural.</p>
<h2>Cold start is a steady state, not a launch phase</h2>
<p>Cold start is often framed as something you get through. In reality new users arrive every day and new items are added continuously, so at any moment a substantial share of your catalogue and audience has insufficient interaction history.</p>
<p>That means the fallback path is not a temporary measure — it is a permanent, heavily used part of the system, and it deserves the same attention as the main model. Content-based similarity for new items, popularity within a segment for new users, and explicit onboarding preferences all work, and all need to be built rather than assumed.</p>
<p>Systems where the fallback was an afterthought perform visibly worse for exactly the users forming their first impression.</p>
<h2>Offline metrics reward the wrong thing</h2>
<p>Evaluating a recommender by how well it predicts held-out interactions has a fundamental problem: it rewards predicting what the user would have found anyway.</p>
<p>A model that recommends the most popular items scores well offline and adds little, because those items would have been discovered regardless. The value of recommendation is in what the user would not have found, and held-out prediction accuracy does not measure that.</p>
<p>Offline metrics are useful for eliminating clearly worse models. Deciding between plausible candidates requires an online test measuring something you actually care about — engagement with recommended items specifically, downstream retention, catalogue breadth consumed — rather than click-through in isolation, which is easy to inflate with sensational items.</p>
<h2>The feedback loop narrows the catalogue</h2>
<p>A recommender trained on interactions influences which items get seen, which determines future interactions. Items the model surfaces accumulate data and become better understood; items it does not surface receive nothing and remain unknown.</p>
<p>Left alone, this concentrates recommendations onto a shrinking set. The catalogue effectively narrows, long-tail items become invisible, and the system appears to be performing well by its own metrics while serving a progressively smaller slice of what you offer.</p>
<p>Countering it requires deliberate exploration — surfacing items the model is uncertain about, accepting a small performance cost for information. It also requires monitoring catalogue coverage as a first-class metric, because it degrades silently.</p>
<h2>Popularity bias is not the same as quality</h2>
<p>Related but distinct: popular items are popular partly because they were shown more, and a model trained on interaction counts will infer that they are better rather than that they were more visible.</p>
<p>Correcting for exposure — modelling the probability an item was shown, and weighting accordingly — is worth doing where the catalogue matters commercially. Without it, new and niche items face a barrier that has nothing to do with their appeal.</p>
<h2>Serving constraints shape the architecture</h2>
<p>Recommendations usually need to be produced within a page render, which rules out scoring an entire catalogue per request. The standard shape is two-stage: a fast candidate retrieval step narrowing millions to hundreds, then a more expensive ranking model over that shortlist.</p>
<p>Most of the achievable quality sits in retrieval, because ranking cannot recover an item that was never a candidate. Teams frequently invest in the ranking model while the retrieval step quietly discards good options.</p>
<p>Precomputing recommendations is cheaper and goes stale, which is acceptable for slow-changing catalogues and poor for anything driven by recent behaviour.</p>
<h2>Business rules belong outside the model</h2>
<p>Real systems have constraints the model should not learn: do not recommend out-of-stock items, respect content restrictions, do not show the item just purchased, honour contractual placement obligations, apply diversity limits so one category does not fill the page.</p>
<p>Encoding these as a post-processing layer rather than training them in keeps the model focused on preference and the rules changeable without retraining. It also makes them auditable, which matters when someone asks why a specific item appeared.</p>
<h2>Explanation improves acceptance</h2>
<p>Telling users why something was recommended — because you watched this, because people who bought this also bought that — measurably improves trust and gives them a way to correct a wrong inference.</p>
<p>It also constrains model choice, since the explanation must be true rather than plausible. That is an argument for architectures where attribution is genuine, and a reason to be cautious about post-hoc explanations that sound convincing without reflecting what the model did.</p>
`,
});

/* ------------------------------------------------------------------ */

rewrite({
  slug: "driving-sustainability-insights-with-real-time-fuel-analysis",
  title: "Fuel Telemetry: Getting Data That Is Worth Acting On",
  description:
    "Fuel data arrives from sensors of varying honesty, refuelling records nobody reconciles, and vehicles that spend hours idling. What it takes to make it decision-grade.",
  category: "Mobility",
  body: `
<p>Fleet fuel analytics is usually sold on the strength of the dashboard. The dashboard is straightforward. The difficulty is that fuel data arrives from several sources that disagree, and a chart built on unreconciled data produces confident conclusions that are wrong.</p>
<h2>Three sources, three kinds of error</h2>
<p>Fuel level sensors are inexpensive and imprecise. Readings swing with vehicle attitude, so a truck on a slope reports differently from the same truck on level ground, and sloshing during motion adds noise. Raw readings show apparent fuel gains that never happened.</p>
<p>Flow meters measure consumption directly and more accurately, cost more, and need calibration that drifts.</p>
<p>Refuelling records — from cards, site systems or manual entry — record what was purchased rather than what entered the tank, and the gap between those is exactly where fuel loss hides.</p>
<p>Systems using one source have an incomplete picture. Systems using several without reconciling them present contradictions to the user, which is worse.</p>
<h2>Reconciliation is the product</h2>
<p>The useful output is not a consumption figure but a comparison: fuel purchased versus fuel that appeared in the tank, and fuel consumed versus distance and duty cycle. Discrepancies in either are where the money is.</p>
<p>That requires aligning events that arrive from different systems on different clocks — a card transaction timestamped by the payment network, a level change timestamped by the telematics unit, both approximately at the same moment. Getting the tolerance right matters: too tight and legitimate refuellings never match, too loose and unrelated events pair up.</p>
<p>Once the alignment works, the analysis is straightforward and unusually valuable, because unmatched purchases are a well-defined thing to investigate.</p>
<h2>Idling is usually the largest addressable loss</h2>
<p>Engine idling consumes fuel while producing no movement, and in fleets that wait — deliveries, service vehicles, anything with loading time — it is frequently the biggest single category of avoidable consumption.</p>
<p>The measurement caveat is that not all idling is waste. Power take-off operation, cab heating in cold conditions, and mandated rest periods are all legitimate. A system that reports total idle time and attributes it all to driver behaviour will be rejected by drivers, correctly.</p>
<p>Useful measurement separates productive from unproductive idling, which requires knowing whether auxiliary equipment was running and what the ambient conditions were. That is more integration work and it is the difference between a report people act on and one they dispute.</p>
<h2>Comparisons must be like for like</h2>
<p>Ranking drivers or vehicles by fuel efficiency is the most requested feature and the easiest to get wrong. Consumption depends on load, terrain, weather, traffic and route far more than on driving style, so a naive league table mostly measures who was assigned the hard routes.</p>
<p>Comparisons need normalising for those factors, or restricting to the same route and similar conditions. Where the data is insufficient to normalise properly, the honest response is to say so rather than publish a ranking that will be — rightly — challenged and then ignored.</p>
<h2>Emissions reporting has a different bar</h2>
<p>Where fuel data feeds sustainability reporting, the accuracy requirements change. Internal optimisation tolerates approximation; disclosed figures do not, particularly under regimes with assurance requirements.</p>
<p>That means documented methodology, defined emission factors with their source and version, and an audit trail from reported figure back to source records. Fuel purchased is generally a more defensible basis than sensor-derived consumption, because it has a financial record behind it.</p>
<p>Worth deciding early which purpose the system serves, because a design adequate for operational insight may not survive assurance.</p>
<h2>What makes drivers accept it</h2>
<p>Fuel monitoring is easily perceived as surveillance, and a system drivers resent produces disputes, disengagement and occasionally interference with equipment.</p>
<p>What helps: showing drivers their own data rather than only reporting upward, comparing on genuinely comparable work, distinguishing legitimate idling, and being explicit about what is and is not tracked. Systems introduced as a tool for the driver are adopted; systems introduced as a check on the driver are worked around.</p>
<h2>Where to start</h2>
<p>Reconcile purchases against tank level before building any analytics on top. Separate productive from unproductive idling. Normalise comparisons or do not publish them. Decide whether the output is operational or reportable, because that sets the accuracy bar.</p>
<p>The dashboard is the last thing to build, and it will be far more useful sitting on data that has been reconciled first.</p>
`,
});

console.log("blog batch 5 written");
