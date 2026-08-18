/**
 * Batch-5 extensions. One more section each to clear the 900-word floor.
 *
 *   node scripts/extend-blogs-5.mjs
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
  "ai-driven-zero-trust-cybersecurity",
  "A sequence that tends to work",
  `
<h2>Legacy applications are where the exceptions accumulate</h2>
<p>Every zero trust programme meets an application that cannot participate: it authenticates locally, has no modern protocol support, and cannot be modified because the vendor is gone or the source is lost.</p>
<p>The temptation is a permanent exception, and exceptions are where attackers go. The better options are an authenticating proxy in front of it, network isolation so tight that reaching it requires passing a controlled point, or an accepted decommissioning date with a named owner.</p>
<p>What matters is that the exception is recorded, time-bound and reviewed rather than granted once and forgotten. Most organisations discover during an incident that their exception list is longer than anyone believed.</p>
<h2>The user experience decides whether it survives</h2>
<p>Zero trust implemented badly means constant re-authentication, and staff respond by finding routes around it — shared accounts, saved credentials, work moved to unmanaged tools.</p>
<p>Done well it is frequently less intrusive than what it replaced, because single sign-on with a hardware key is faster than remembering distinct passwords, and step-up authentication only appears for genuinely sensitive actions.</p>
<p>Treating friction as a design constraint rather than evidence of rigour is what separates programmes that hold from those quietly abandoned after a year.</p>
`,
);

extend(
  "cybersecurity-in-fintech",
  "Where to concentrate",
  `
<h2>Secrets management is a recurring weak point</h2>
<p>Fintech systems hold a lot of credentials: processor API keys, bank connectivity certificates, partner tokens, database passwords. They tend to accumulate in configuration files, environment variables copied between environments, and occasionally a repository.</p>
<p>The controls are well understood and unevenly applied: a managed secrets store rather than configuration, short-lived credentials issued at runtime rather than long-lived keys, automated scanning of repositories and build logs, and a rotation process that has actually been exercised.</p>
<p>Rotation is the one most often theoretical. A key that cannot be rotated without downtime will not be rotated during an incident, which is precisely when it matters. Rehearsing it is what turns the policy into a capability.</p>
<h2>Incident response has a regulatory clock</h2>
<p>In most financial jurisdictions a security incident triggers notification obligations with defined deadlines, sometimes as short as seventy-two hours, and the clock starts at awareness rather than at confirmation.</p>
<p>That has an engineering implication: you need to establish scope quickly. Which accounts were affected, what data was reachable, over what period. Systems without adequate audit logging cannot answer those questions in the available time, which forces conservative over-disclosure.</p>
<p>Retaining enough log detail, for long enough, and being able to query it under pressure is an investment that only pays out once — and when it does, it is the difference between a precise notification and a broad one.</p>
`,
);

extend(
  "fraud-detection-software-development",
  "Setting the threshold is a business decision",
  `
<h2>Consortium data helps and carries obligations</h2>
<p>Fraud signals shared across institutions catch patterns no single organisation sees — a device or identity appearing at several firms in quick succession is a strong indicator that individual systems miss entirely.</p>
<p>Participation brings constraints. What may be shared is limited by data protection law, contributions usually have to be reciprocal, and matching identities across organisations without exchanging personal data requires privacy-preserving techniques rather than a plain identifier.</p>
<p>Worth evaluating on whether the fraud you actually suffer is cross-institutional. For card-not-present and identity fraud it usually is; for narrow internal abuse it usually is not.</p>
<h2>Plan for the false positive, not just the fraud</h2>
<p>Every fraud system declines legitimate customers, and the quality of that path determines what the errors actually cost. A customer declined with a generic message and no route to resolution is a customer who may not return.</p>
<p>What reduces the damage: a specific, non-alarming message, an immediate self-service verification route, and a support process that can resolve it in one contact rather than escalating. Then measure it — the rate at which declined-and-verified customers continue transacting is a direct read on whether your threshold is set sensibly.</p>
`,
);

extend(
  "telecom-fraud-protection-solutions",
  "Where to start",
  `
<h2>Fraud moves to whichever product is weakest</h2>
<p>Telecom fraud is opportunistic and reallocates quickly. Tighten controls on postpaid subscriptions and it moves to prepaid top-ups. Close a wangiri route and it reappears through a different number range. Restrict one interconnect partner and traffic shifts to another.</p>
<p>The consequence is that per-product defences produce a moving problem rather than a solved one. Monitoring needs a view across products so that a decline in one category alongside a rise in another is recognised as displacement rather than celebrated as success.</p>
<p>It also means control changes should be planned with the likely displacement in mind, so the next route is watched before the traffic arrives.</p>
<h2>Wholesale and roaming partners need continuous scrutiny</h2>
<p>A significant share of telecom fraud arrives through partners rather than subscribers. A compromised or complicit wholesale carrier can inject large volumes of fraudulent traffic, and roaming partners can present usage that is disputed weeks later when settlement arrives.</p>
<p>Near real-time roaming data exchange exists precisely to shorten that window, and operators who rely on end-of-period files carry substantially more exposure. On the wholesale side, monitoring traffic profile changes per partner — sudden volume shifts, unusual destination mixes, new number ranges — catches most of what matters before settlement.</p>
`,
);

extend(
  "recommendation-system",
  "Explanation improves acceptance",
  `
<h2>Privacy constrains what you may infer</h2>
<p>Recommenders work from behavioural data, and behavioural data can reveal more than the user shared deliberately. Purchase and viewing patterns can indicate health conditions, pregnancy, financial difficulty, religious observance or sexual orientation.</p>
<p>The engineering questions that follow are concrete. Are inferred attributes stored, and are they subject to the same protections as declared ones. Does a deletion request reach the derived profiles and the trained model, or only the raw events. Can a user see and correct what has been inferred about them.</p>
<p>There is also a judgement question that no regulation fully answers: some accurate inferences should not be surfaced, because doing so reveals to the user — or to whoever is looking at their screen — something they did not choose to disclose.</p>
<h2>Watch what recommendations do at the edges</h2>
<p>Optimising a single engagement metric tends to push content toward whatever produces the strongest short-term response, which is not always what serves the user or the business.</p>
<p>The practical safeguards are to optimise for something further downstream than a click — a completed purchase, a retained subscription, a returning session — and to monitor the distribution of what is being recommended rather than only the average performance. Concentration into a narrow band, or drift toward a particular kind of item, is visible in that distribution well before it appears in headline metrics.</p>
`,
);

extend(
  "driving-sustainability-insights-with-real-time-fuel-analysis",
  "Where to start",
  `
<h2>Electrification changes the measurement problem</h2>
<p>Mixed fleets add a second energy system with different characteristics. Electricity consumption is measured more precisely than fuel, and it arrives from several places — depot chargers, public networks, and occasionally a driver's home supply, which raises a reimbursement question with no clean technical answer.</p>
<p>Comparing across the two requires deciding what you are comparing. Cost per mile is straightforward and moves with tariffs. Emissions per mile depends on grid carbon intensity, which varies by time of day and region, so a fixed factor understates the benefit of overnight charging in some markets and overstates it in others.</p>
<p>Worth settling the methodology before publishing comparisons, because switching it later makes your own trend data incoherent.</p>
<h2>Integration determines whether anyone uses it</h2>
<p>Fuel analytics that lives in its own portal gets checked occasionally. The same data delivered into the systems people already use — maintenance scheduling, route planning, driver apps, finance reporting — gets acted on.</p>
<p>The highest-value integrations are usually to maintenance, where a consumption change on one vehicle is an early fault signal, and to finance, where reconciled fuel spend feeds cost per mile directly. Both are more useful than another dashboard, and both need the reconciliation described above to be trustworthy first.</p>
`,
);

console.log("batch 5 extensions applied");
