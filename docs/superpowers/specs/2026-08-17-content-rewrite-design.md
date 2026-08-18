# Content separation and rewrite — design

**Date:** 2026-08-17
**Status:** Complete. All phases done and verified. Remaining work is the two items that need the owner, listed under "Outstanding".

> **Phase 0 found materially more than this spec originally scoped.** Six categories of
> problem were discovered only while executing, and are recorded in "Discovered during
> Phase 0" below. The counts in the tables further down are the original estimates; the
> final numbers are in that section.

## Problem

The site's content was inherited from Seasia Infotech and rebranded by find-and-replace.
Two distinct problems, often confused:

1. **Copyright.** ~410,000 words of Seasia's prose. Paraphrasing fixes this.
2. **False claims.** The copy asserts certifications, tenure, client counts, and client
   relationships that belong to Seasia, not Maplecode. Paraphrasing does *not* fix this —
   these are factual assertions about the business, and they are simultaneously the
   cleanest evidence that the copy is Seasia's.

Problem 2 is the more serious one and is addressed first.

Evidence the rebrand was mechanical:

- `maplecode-agile-model.json` is titled "Maplecode Agile Model (SAM)" — SAM is
  **S**easia **A**gile **M**odel. The acronym does not match the rebranded name.
- Blog bodies reference `linkedin.com/posts/seasia-infotech_sam-proprietary-tools-prodacker`.
- A `mailto:info@seasiainfotech.com` whose visible link text reads `info@maplecode.com`.
- 26 image assets in `public/uploads/blogs/` with `Seasia` in the filename.
- Two `<img>` tags hotlinking `web.archive.org` snapshots of `seasiainfotech.com`.

## Confirmed facts

Established with the owner on 2026-08-17. These are the constraints; do not re-litigate them.

| Question | Answer |
|---|---|
| Who delivered the 49 case-study projects? | Seasia's clients, not Maplecode's |
| ISO 27001 / CMMI L5 / 20+ years? | **None.** Maplecode holds no certifications and claims no company tenure |
| Who owns the 14 accelerator products? | Seasia. Maplecode owns none |
| India presence? | **None.** Maplecode has no India address |
| Legal entity name | "Maplecode" — not "Maplecode Pvt. Ltd." (an Indian corporate form) |
| Governing jurisdiction | **Unresolved.** Must be supplied by the owner's lawyer. Leave `TODO` |
| Dubai + California addresses | Maplecode's own. Keep |
| News press releases | Not real events. Delete all |
| Blog bylines | Replace all individual names with `Maplecode` |

## Deletions

Total: 126 content files, plus 26 assets and 3 routes.

**Pages — 64 of 193**

| What | Count | Why |
|---|---:|---|
| `type: case-study` | 49 | Seasia's client engagements. `bike-riding-app` names Harley-Davidson India / HOG in title, description, and hero |
| `type: accelerator` | 14 | Seasia's named product IP (Prodacker, BugBot, AI-CoachX, AI-InspectX, DevOpsGenie, InfraLens, InfraSecure VIRA, IntelliExtract, LeadsPortal, MoboRaptors, RaptorVista, Real ERP, RevizoBoard) |
| `maplecode-agile-model` | 1 | Seasia's proprietary methodology |

Remove matching entries from `src/content/registry.ts` (hand-maintained; 1:1 with page files).

**Blog — 60 of 129**

- 22 with any Seasia trace. 4 in prose/links, 18 embedding Seasia-named CTA banners.
  Owner chose the strict reading: the post goes, not just the banner.
- 38 stale or event-locked, all pre-2022 — COVID-era posts, "best tools of 2020",
  "IoT trends 2021". One (`best-ar-vr-apps-to-stay-entertained-during-this-lockdown`)
  is a lockdown post backdated to 2026-03, which reads as fabricated freshness.

All 69 survivors are dated 2022 or later.

**News — 4 of 4.** Not real announcements. Delete the content, the `/news` and
`/news/[slug]` routes, and the nav entry.

**Routes.** `/case-study`, `/accelerators`, `/news` all empty out. Delete the routes and
their nav entries rather than shipping empty listings. Repoint the Hero's "View our work"
CTA, which currently targets `/case-study`.

**Assets.** 26 files matching `*seasia*` under `public/`, including
`Amardeep_Pundir_Seasia.jpg` (a Seasia employee's headshot).

## Global fact-strip

Applies to every surviving file, including `.tsx` and `src/data/`.

| Claim | Occurrences | Action |
|---|---:|---|
| ISO 27001 | 41 | Remove. No substitute claim |
| CMMI Level 5 | 13 | Remove |
| "20+ / 24+ / 25+ / 30 years" | ~30 | Remove |
| Fortune 500 clients | 14 | Remove |
| Gartner / Clutch | 19 | Remove unless citing a public report by URL |
| India / Mohali / Punjab / +91 / Pvt. Ltd. | 34 | Remove |
| `about-us`: "since 2000", "600+ clients across 20+ countries", "5 global delivery centers" | — | Remove |
| `Hero.tsx`: "Twenty-five years, 600+ clients, 20+ countries" | — | Rewrite |

Not a regex job. A claim sitting in its own stat tile or bullet gets the whole item
deleted; a claim mid-sentence needs the sentence rewritten. Blind substitution leaves
broken prose.

Already handled correctly by a previous pass — do not regress these:

- `src/data/testimonials.ts` — empty array, "written permission only" comment
- `src/data/home.ts` — `clientLogos` and `homeStats` empty, with TODO comments
- `src/data/navigation.ts` — `offices` empty, with TODO comment

## Voice

Credibility rests on **demonstrated engineering judgment**, not badges — the owner's
choice, and the only honest option for a new entity.

In practice, each page earns belief by discussing real tradeoffs: failure modes, migration
risk, what an approach costs, when not to use it. That is also what makes the copy
structurally un-claimable — prose built from specific technical reasoning shares no
sentences with generic vendor marketing, so paraphrase-similarity arguments have nothing
to grab.

Hard rules:

- No certification, tenure, client-count, or named-client claims
- Individual seniority is permitted where true ("engineers with 15+ years each");
  company tenure is not
- Bylines are `Maplecode`
- No invented statistics. A number either has a cited public source or does not appear

Full guide: `docs/content-style-guide.md`.

## Phases

| Phase | Work | Status |
|---|---|---|
| 0 | Deletions, asset removal, route removal, global fact-strip | **done** |
| 1 | Style guide (`docs/content-style-guide.md`) | **done** |
| 2 | Pilot — stopped at 2 of 5 once the duplicate architecture surfaced | **partial, deliberately** |
| 3a | Consolidation: 129 pages → 33, with 240 redirects | **done** |
| 3b | Rewrite the 20 remaining inherited pages | **done** |
| 3c | Blog: cull off-topic and client-work posts, rewrite the rest | **done — 48 posts, all in voice** |

Phases 1 and 2 were deliberately in this order: the guide precedes the pilot so the pilot
demonstrates the guide rather than inventing it.

Phase 2 was cut short on purpose. Pilot 1 rewrote `cloud-modernization-services`, and the
already-rewritten `cloud-modernization` turned out to cover the same ground — evidence that
rewriting the tail meant writing pages that would then be deleted. Consolidation was done
first instead, and `cloud-modernization-services` is now a redirect.

Phase 0 alone removed the false-claims exposure. What remains is ~120,000 words, and can
stop at any batch boundary with the site consistent.

## Discovered during Phase 0

None of these were visible from the initial survey. All are fixed.

**1. Client logo walls.** `ai-cognitive-technology` carried a 14-mark `logos` section and
`software-development-company-california` used Google's logo as its hero image, drawn from
`public/images/globaltrust/` — 39 third-party marks including Google, Microsoft, Facebook,
Cisco, Samsung, Flipkart, DRDO, Harley-Davidson, Adani, Mahindra, Orange and Target.
Displaying these implies endorsement, which those companies can act on independently of
Seasia. Sections removed, all 39 assets deleted.

**2. Award and ranking posts.** Three blogs attributed named third-party rankings *of
Seasia* to Maplecode: `maplecode-honored-as-leading-uk-crm-consulting-company` (Superb
Companies), `web-and-iot-development-company-uk` (Techreviewer),
`enterprise-software-development-company-usa`. Verifiably false — those firms publish
their lists — and two also claimed UK presence. Deleted.

**3. More Seasia product IP than the accelerator pages held.** 160 mentions across 45
surviving files: SAM, Prodacker, BugBot, InfraLens, RaptorVista, Releasaurs, PRISM. Two
blogs were substantially *about* Seasia's tooling (`navigating-agile-challenges-with-sam`,
`data-driven-decision-making-in-software-development`) and were deleted; the rest were
stripped.

**4. Two further renamed methodologies.** "Maplecode Agile DevOps Model (**SADM**)" —
*Seasia* Agile DevOps Model, the same acronym tell as SAM — and "Maplecode SecurePath
Framework". Neither used the string "SAM", so both survived the first sweep.

**5. False claims in components and metadata, not just content JSON.** `Hero.tsx`
("Est. 1998", "Twenty-five years, 600+ clients, 20+ countries", an ISO 27001 / CMMI L5
trust bar), `Footer.tsx`, `CTASection.tsx` ("600+ happy clients"), and `layout.tsx`'s
site-wide description and OpenGraph tags ("25+ years… 600+ clients, 500+ employees, 20+
countries") — the last appearing on every one of the 199 pages.

**6. A third entity name.** `privacy-policy.json` contained "Maplecode Labs Pvt. Ltd.",
distinct from both "Maplecode" and the TSX route's "Maplecode Pvt. Ltd."

### Judgement calls made

**Kept** — ISO 27001 and similar standards where the sentence describes a service sold or
a standard engineered against ("align your cloud environments with HIPAA, PCI-DSS, GDPR,
ISO 27001"; "ISO 27001 certification support"), and third-party research cited with a real
URL (Gartner, Clutch). These are true statements, not claims to hold a certificate. 17
pages retain ISO 27001 in this sense. One inherited line is already exemplary and is
quoted in the style guide as a model.

**Removed** despite being defensible: two FAQs advising buyers to screen vendors on
ISO 27001 / CMMI-L5. Not false, but they invite screening on credentials Maplecode lacks.

### Final Phase 0 numbers

| | Deleted | Remaining |
|---|---:|---:|
| Pages | 64 | 129 |
| Blog | 65 | 64 |
| News | 4 | 0 |
| Routes | 3 (`/case-study`, `/accelerators`, `/news`) | — |
| Assets | 65 (26 Seasia-named + 39 third-party logos) | — |
| **Site pages** | | **199** |

98 + 11 structural units and sentences stripped from survivors; 84 anchors to deleted
pages unwrapped.

Verified: `tsc --noEmit` exit 0; `next build` succeeds; across all 201 built HTML files —
0 broken internal links, 0 missing images, 0 hits for any banned claim.

## Discovered during Phase 2 — this changes Phase 3

### A canonical core already exists, rewritten

Twelve pages are already written in the target voice and must not be touched:

| Type | Slugs |
|---|---|
| service | `ai-engineering`, `custom-software-development`, `cloud-modernization`, `data-platforms`, `quality-engineering`, `security-engineering` |
| industry | `financial-services` |
| company | `contact`, `testimonials` |
| legal | `privacy-policy`, `terms-conditions`, `cookie-policy` |

Those six services are **exactly the six in `footerNavigation.services`**. The intended
architecture is six canonical service pages; the other 67 service pages are an inherited
SEO tail that duplicates them.

`financial-services` shows what the voice looks like at full strength:

> In most software, a rare inconsistency is a defect to schedule. When the records
> describe money, it is a reconciliation break, a customer complaint and potentially a
> regulatory conversation.

Two blogs are also already in voice — `legacy-migration-without-a-big-bang` and
`legacy-system-modernization-with-ai-agents`.

### The inherited tail largely duplicates that core

Approximately 53 of the 67 inherited service pages are sub-topics of the canonical six —
16 fold into `ai-engineering`, 12 into `cloud-modernization`, 12 into
`custom-software-development`, 9 into `data-platforms`, 4 into `quality-engineering`, 4
into `security-engineering`. On top of that, at least 12 exact near-duplicate pairs exist
(`telecom` / `telecom-software-development`, `manufacturing` /
`manufacturing-software-development`, `realestate` / `real-estate-software-solutions`,
`edtech` / `education-software-development`, `communication-media` /
`communication-media-technology`, `electric-vehicle-software` /
`electric-vehicle-software-development`, `iot-solutions` / `iot-development-services`,
`bfsi` / `bfsi-software-development`, `fintech` / `fintech-software-development`,
`microsoft` / `microsoft-tech`, `it-outsourcing` / `it-outsourcing-services`,
`cloud-computing-services` / `cloud-computing-solutions`) — several verified as
byte-identical in their body paragraphs.

**Implication:** rewriting all 117 inherited pages would produce 117 pages competing with
each other and with the canonical six for the same queries. Consolidation is both less
work and better SEO. This decision is open and blocks Phase 3.

### A gap in the Phase 0 claim sweep

`phase0-strip.mjs` required a first-person marker (we/our/Maplecode) before treating a
tenure or count token as a claim. That missed strings asserting the same untrue things
impersonally — "20+ years of digital engineering", "150+ AI Integration Consultants, 200+
projects across 25 countries", "500+ Android apps delivered over 20+ years", "100M+ Users
Impacted", "1,000+ successful projects", "Access to 500+ highly skilled professionals",
and a `500+ employees` chip in `Hero.tsx`. Fixed by `scripts/phase0-hard-claims.mjs`,
which removed 51 further units across 42 files.

Two regex lessons, both caught by dry runs and worth keeping in mind for future passes:

- Excluding a legitimate term by testing the **whole string** disables detection for the
  entire document. "Blue Prism" (a real RPA vendor) suppressed product detection across a
  file; the fix is to mask the term, then test.
- A legacy guard matching the bare word "built" suppressed "Leverage two decades of proven
  success … applications **built** for scale". The guard now requires the number to modify
  an age ("15–30 years ago") or the system's accreted history ("two decades of accumulated
  behaviour" — kept, correctly).

### Deliberately kept

Verified as true statements rather than claims: "ISO 27001 certification support" (a
service sold), "built 15–30 years ago" (the client's estate), "Several of those Fortune 500
companies are now utilizing experts" (market commentary). Puffery — "a leading provider",
"world-class", 92 instances of "leading" — is left for the Phase 3 rewrite, since it is
not verifiably false and the style guide removes that register anyway.

## Phase 3a — consolidation (done)

Decision taken: consolidate rather than rewrite the tail. 73 service pages for six service
lines, with 27 pages byte-identical to another under a different slug, would have produced
pages competing with each other and with the canonical six for the same queries.

`scripts/consolidate.mjs` holds the map and refuses to run if it is inconsistent — it
checks that nothing is both kept and redirected, nothing is unaccounted for, every
destination survives, and no redirect points at another redirected slug.

**129 pages → 33.**

| Type | Kept | Notes |
|---|---:|---|
| service | 9 | the 6 canonical, plus `it-outsourcing` (team extension), `ui-ux-design-services` (design), `managed-it-services` (ongoing ops) — three distinct commercial models the six do not cover |
| industry | 8 | `financial-services`, `healthcare`, `manufacturing`, `logistics`, `government-public-sector`, `retail-ecommerce`, `telecom`, `edtech` |
| technology | 6 | ecosystems with separate buyer intent: Python, Java, .NET, Node, React Native, AWS |
| company | 7 | including both geo pages — the Dubai and California addresses are Maplecode's |
| legal | 3 | unchanged |

`/technologies` keeps six entries rather than being emptied, so the listing route stays
meaningful instead of becoming another `/case-study`.

### Redirects

Every retired URL 308s to its destination — 240 of them, across three waves:

| Source | Count | Generated by |
|---|---:|---|
| Consolidated pages | 96 | `scripts/consolidate.mjs` → `redirect-map.json` |
| Content removed in separation | 64 | `scripts/build-removed-redirects.mjs` → `redirect-map-removed.json` |
| Removed blog posts | 78 | same (includes percent-encoded variants) |
| Section landings + `.html` + `/news/:slug` | 4 rules | `next.config.ts` |

Verified against a running production server: **239 retired URLs → final 200, zero
failures, zero multi-hop chains**, and all 106 live routes → 200.

Three lessons worth keeping:

- `.html` sources chain correctly — `/artificial-intelligence.html` → `/artificial-intelligence`
  → `/ai-engineering` → 200.
- Redirect sources with literal spaces never match, because the request arrives
  percent-encoded. Three inherited blog slugs contained spaces; the generator now emits
  both forms.
- In-content links were repointed at final destinations rather than left to the 308
  (`scripts/consolidate-relink.mjs`, 365 links across 58 files, 0 unwrapped). The built
  output now has zero links that even touch a redirect.

### Current state

| | Files | Words |
|---|---:|---:|
| Pages | 33 | 35,177 |
| Blog | 64 | 108,330 |
| **Total** | **97** | **143,507** |

103 routes. Down from 335 pages and ~410,000 words.

Remaining rewrite work is ~21 pages (12 of the 33 are already in voice) plus the 64 blog
posts — roughly 120,000 words rather than the 276,000 the original plan implied.

## Phase 3b — pages rewritten (done)

All 20 remaining inherited pages rewritten to the canonical shape: `hero.eyebrow`, four
sections (an opening argument, an items section, a second argument with bullets, FAQ), and
no in-content `cta` — `PageTemplate` renders `CTASection` per page type, so an in-content
one produced two stacked calls to action. `about-us` was corrected for the same reason.

Scripts: `rewrite-services.mjs`, `rewrite-industries.mjs`, `rewrite-technologies.mjs`,
`rewrite-company.mjs`.

Audit across all 33 pages: **0 filler terms, 0 empty sections, 0 double CTAs.** Pages
total 22,610 words, down from 35,177 — the rewrites are shorter and say more.

Notable fixes found while writing:

- Both location pages were the same page with the city name swapped. They now say what is
  actually specific to each: working week and Ramadan planning, UAE data residency and
  Arabic/RTL for Dubai; timezone overlap and CCPA/CPRA engineering for California.
- "Premier Partnerships" showed AWS, Azure and Google Cloud logos. Partner status is
  formal program membership; retitled to "Platforms we build on", which is accurate
  nominative use.
- `partnership` claimed "Success Stories From Our Partners" with none, and
  `software-development-company-california` claimed to be "California's finest".

## Phase 3c — blog (in progress)

**7 posts culled** as off-topic for an engineering firm — consumer game reviews, HVAC
marketing, graphic design trends, a third-party payment product review, a "build your own
Netflix" piece framed around the pandemic, a beginner web-scraping tutorial, and a Saudi
Arabia expansion announcement that is a press release in blog clothing. Redirects added.

**49 bylines corrected.** This was a gap: the owner asked for individual author names to be
removed in the first session and the org-byline decision was recorded, but the bulk change
was never applied — only the posts that happened to be rewritten got it. All 57 posts now
carry `author: "Maplecode"`. Script: `fix-blog-bylines.mjs`.

### A second cull, on a stricter test

The owner then asked for nothing even 1% related to the prior entity, and for anything
non-generic to be removed rather than rewritten. That surfaced nine more posts, none of
which contain the string "seasia" — they reference the work by client or product name:

| Post | Why |
|---|---|
| `ai-applications` | lists "projects we have worked on" — Screen Damage Detection, Realesta |
| `build-ai-chatbot-for-business` | case study of work on Orchestro AI, plus a rate and savings claim |
| `ev-software-development-companies` | positions us by "its BetterFleet work" |
| `ai-property-management-software-development` | Realesta case study with an invented 60% figure |
| `escooter-app-development` | "our Betterfleet portfolio case study" |
| `ai-app-development-cost` | Realesta behind a "View Case Study" link |
| `healthcare-software-for-your-medical-business` | names a real client, "an app for Dr. First" |
| `web-development-frameworks` | was marketing for the RaptorVista product |
| `future-proof-your-business-it-outsourcing-services-...` | carried SAM and PRISM; duplicated another post |

The method that found them: scanning blog text against the slugs of every deleted
case-study and accelerator page, recovered from git. Literal-string searches for the
former entity's name had already returned clean, and would never have caught these.

Checked and deliberately **kept** as false positives: "WhatsApp" as an integration
channel, "ranked by conceptual closeness", Clutch cited as published market data, and
"your portfolio" meaning the reader's own apps.

### Final state

**48 posts, all in voice**, 64,207 words. Zero filler terms, zero posts under the
900-word floor, zero individual bylines, every post categorised (Fintech merged into
Financial Services).

A drafting pattern worth recording: first drafts consistently landed at 700–850 words
against a 900-word floor, in every one of the five batches, including the batches where
this was already known and deliberately corrected for. Each needed an extension pass
adding a further substantive section (`extend-blogs-1.mjs` through `extend-blogs-5.mjs`).
The reliable fix was printing a word count with an `** UNDER 900 **` flag at write time,
which turns it into an immediate check rather than something caught later in an audit.

## Volume

| | Delete | Rewrite | Words to write |
|---|---:|---:|---:|
| Pages | 64 | 129 | 164,357 |
| Blog | 60 | 69 | 111,041 |
| News | 4 | 0 | 0 |
| **Total** | **128** | **198** | **~275,000** |

Site: 335 pages → ~205.

## Constraints

- `AGENTS.md`: this Next.js version has breaking changes. Read the relevant guide in
  `node_modules/next/dist/docs/` before editing route files.
- `src/content/registry.ts` is hand-maintained and must stay 1:1 with `src/content/pages/`.
- `scripts/extract.mjs` regenerates content from the wget mirror and **wipes
  `src/content` first**. Running it undoes everything here. The scrape-artifact cleanup
  scripts in the session scratchpad should move into `scripts/` before that ever happens.
- Legal pages (`privacy-policy`, `terms-conditions`, `cookie-policy`) exist as *both*
  content JSON and hardcoded `src/app/*/page.tsx`. The route wins. Fix the TSX.

## Verification

Per phase:

1. `node scripts/build-content-index.mjs` — indexes match file counts
2. `npx tsc --noEmit` — exit 0
3. `npx next build` — succeeds
4. Sweep built HTML in `.next/server/app` for broken internal links and missing images
   (both were driven to 0 on 2026-08-17 during scrape-artifact cleanup; keep them there)
5. `grep -ri` for every banned claim across `src/` — expect zero hits

## Outstanding — needs the owner, not an engineer

1. **Revoke the GitHub token.** `.git/config` contains a personal access token in
   plaintext in the remote URL. Revoke it at github.com/settings/tokens, then
   `git remote set-url origin https://github.com/02amanag/maplecode.git` and use a
   credential helper or SSH.
2. **Governing law.** `src/app/terms-conditions/page.tsx` carries a `TODO` where the
   jurisdiction clause belongs. The inherited text named India, which is untrue of
   Maplecode. A guessed jurisdiction in a terms-of-service is worse than a blank; this
   needs counsel before the page ships.

## Final state

| | Files | Words |
|---|---:|---:|
| Pages | 33 | 22,300 |
| Blog | 48 | 64,207 |
| **Total** | **81** | **86,507** |

87 routes, from 335 pages and ~410,000 words.

Verified against a running production server: 350 URLs checked — 259 retired plus 91 live
— all resolving, no failures, no unintended redirect chains. Across the built output: zero
broken internal links, zero links touching a redirect, zero missing images, and zero hits
for any banned claim, product name, methodology name, client name or former byline.
