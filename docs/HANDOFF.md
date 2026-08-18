# Maplecode content separation — handoff

Paste the prompt at the bottom into a new chat. Everything above is the context it refers to.

## What this project is

The maplecode.com site was built from content inherited from **the prior site** and
rebranded by find-and-replace. Two problems: the prior owner's copyrighted prose, and factual
claims (certifications, tenure, clients, awards) that belong to the prior owner and are untrue of
Maplecode. Work so far removed the false claims, consolidated a duplicated page
architecture, and rewrote all surviving content in an original voice.

Full design record: `docs/superpowers/specs/2026-08-17-content-rewrite-design.md`
Writing rules: `docs/content-style-guide.md`

## Confirmed facts — do not re-litigate

| Question | Answer |
|---|---|
| Certifications (ISO 27001, CMMI, SOC 2) | **None.** Maplecode holds none |
| Company tenure | **None claimable.** New entity |
| The 49 case studies | the prior owner's clients, not Maplecode's |
| The 14 accelerator products | the prior owner's product IP. None of it is Maplecode's |
| India presence | **None.** No India address, not a Pvt. Ltd. |
| Offices | **Five, supplied by the owner 2026-08-18:** USA (Emeryville CA), UK (London), UAE (Dubai), Canada (Edmonton), Australia (Parramatta). Live in `src/data/navigation.ts`. This supersedes the earlier "California and Dubai only" constraint — do not strip UK/Canada/Australia as inherited claims |
| Legal entity name | "Maplecode" |
| Governing jurisdiction | **Unresolved — needs the owner's lawyer** |
| Blog bylines | `Maplecode`, never an individual |
| Owner's standing instruction | Nothing even 1% related to the prior owner. Anything the prior owner-related or non-generic gets deleted, not rewritten |

## Current state (verified)

- **28 pages, 16,861 words. 40 blog posts, 40,265 words. 76 routes.**
  Down from 335 pages / ~410,000 words.
- 15 posts were found still carrying the inherited text verbatim (83-98% shared
  10-word runs) and were deleted; 12 were rewritten from scratch at the same slugs,
  3 left retired. A further 5 weak posts were dropped on 2026-08-18.
- Legal pages (privacy, terms, cookie) were withdrawn at the owner's instruction.
  **The site currently publishes no privacy notice while the contact form collects
  name, email, phone and company.** Counsel needs to supply originals.
- `tsc --noEmit` exit 0; `next build` succeeds.
- Verified 2026-08-18 against a running production server: **341 URLs — 87 live routes all
  200, 254 retired URLs all redirecting to a final 200, zero multi-hop chains.** Across the
  built output: 0 broken internal links, 0 missing images, 0 links touching a redirect,
  0 external hotlinks, and 0 hits for any banned claim, product name, methodology name,
  client name or old byline.
- `public/` is 61 files / 700 KB, none of which match the inherited mirror.
- **Nothing is committed.** Working tree holds the content rewrite plus ~1,755 asset
  deletions, all against baseline commit `8eb64f3`.

## Images — done (2026-08-18)

The mirror is still on disk at `../the-prior-site-mirror`, so provenance was settled by
content hash rather than by guessing from filenames. **1,723 of the 1,766 files in
`public/` were byte-identical to files in that mirror** — 362 MB of 365 MB. Of the 107
images the site actually referenced, **105 matched**. Only `logo.png` and `favicon.svg`
did not.

The 43 non-matches were not safer: they were the prior owner's testimonial headshots of
named individuals, plus third-party client logos. All were orphaned — nothing referenced
them.

**Four images rendered the prior owner's name or logo in the pixels**, which no text sweep could
ever catch. `Recommendation_Systems_1.webp` carried the **THE PRIOR OWNER'S logo** and was
the hero of `/blog/recommendation-system`. `CTA_1.webp`, `1_1.webp` and `tech_(1).png`
each read "the prior owner …" in body copy; all three sat inline in
`/blog/enterprises-replacing-saas-with-custom-ai`. Nine more were the prior owner's unbranded CTA
and title-card banners.

What was done:

- `scripts/generate-blog-art.mjs` — draws one original abstract SVG per post,
  deterministic from the slug, in the existing design tokens. 48 files, 232 KB.
- `scripts/strip-inherited-images.mjs` — repoints every `heroImage` at that art, removes
  all 35 inline `<img>` (including the 12 wrapped in a `<a href="/contact">` banner) and
  the empty `<p></p>` each left behind, and drops the 3 page `bgImage` fields. Idempotent.
- `scripts/build-tech-logos.mjs` — regenerates the homepage stack logos from
  **`simple-icons` (CC0 1.0, public domain)** into `src/data/tech-logos.ts`, replacing
  the prior owner's copies of the same marks. 17 of 21 have a mark; Amazon, Microsoft, Oracle and
  OpenAI have had theirs removed from that set at their own request, so **Java, AWS, Azure
  and OpenAI render as type, deliberately** — do not redraw them.
- `public/uploads`, `public/images`, `public/revamp`, `public/shapes`,
  `public/thumbnails` and the stray root `Logo.jpg.jpeg` deleted. **public/ went from
  1,814 files / 353 MB to 61 files / 700 KB, and 0 of those 61 match the mirror.**
  Everything is recoverable from commit `8eb64f3` if ever needed.

Note: 12 files served as `.webp` were actually AVIF payloads — a mirror artifact. Gone
with the rest, but worth knowing if any inherited asset is ever restored.

### Also removed: the prior owner's Google Tag Manager container

`src/app/layout.tsx` hardcoded **`GTM-WC82ML5`**, which appears 1,101 times in the the prior owner
mirror. It is the prior owner's container and it fired on every Maplecode page — reporting
Maplecode's traffic into their analytics property, and running whatever tags they have
configured in it. Removed, with a TODO where Maplecode's own container id belongs.

## Remaining work

### 1. Two items that need the owner, not an engineer

- **Revoke the GitHub token.** `.git/config` has a personal access token in plaintext in
  the remote URL. Revoke at github.com/settings/tokens, then
  `git remote set-url origin https://github.com/02amanag/maplecode.git` and use a
  credential helper or SSH.
- **Governing law.** `src/app/terms-conditions/page.tsx` (~line 209) has a `TODO` where
  the jurisdiction clause belongs. The inherited text named India. A guessed jurisdiction
  in a terms-of-service is worse than a blank — needs counsel before that page ships.

### 2. Honest empty states awaiting real facts

Deliberately empty, each with a TODO comment. Fill only with verifiable information:

- `src/data/home.ts` — `clientLogos: []`, `homeStats: []`
- `src/data/navigation.ts` — `offices: []` (needs the real California and Dubai addresses)
- `src/data/testimonials.ts` — `testimonials: []` (written client permission required)

### 3. Structural notes

- `/case-study`, `/accelerators` and `/news` routes were deleted. `FeaturedWork.tsx` is
  dormant and self-disables; restoring case studies means re-adding pages with
  `type: "case-study"` **and** re-adding the listing route.
- `src/content/registry.ts` is hand-maintained and must stay 1:1 with
  `src/content/pages/`. Currently 33/33.
- **`scripts/extract.mjs` regenerates content from the the prior owner wget mirror and wipes
  `src/content` first. Running it undoes everything.** The cleanup scripts in `scripts/`
  exist to re-apply the work if that ever happens.

## Verification commands

```sh
node scripts/build-content-index.mjs   # index count must match file count
npx tsc --noEmit                       # exit 0
rm -rf .next && npx next build         # must succeed
```

Then sweep `.next/server/app` for broken internal links, missing images, and for any of
the retired claim categories: the prior owner's name and product names, its client names,
its methodology acronyms, individual author bylines, India locations and phone prefixes,
certifications Maplecode does not hold, client counts, and company tenure.

The literal term list was removed from this document along with every other reference to
the prior entity. If a future re-check needs the exact strings, they are recoverable from
the repository history at commit `8eb64f3` and the scripts deleted alongside it.

## Lessons worth carrying over

- Literal searches for "the prior owner" returned clean for several rounds while nine posts still
  described the prior owner's client work by **client and product name**. The scan that found them
  compared blog text against the slugs of every deleted case-study and accelerator page,
  recovered from git.
- Regex exclusions must not be tested against a whole document. One legitimate third-party vendor name
  disabled product detection for an entire file. Mask the legitimate term, then test.
- First drafts consistently land 700–850 words against the 900-word floor. Print the word
  count with an `** UNDER 900 **` flag at write time.
- Redirect sources containing spaces never match; the request arrives percent-encoded.
  Register both forms.

## Late finding — verification blind spot (fixed 2026-08-18)

`layout.tsx` emitted schema.org JSON-LD containing **`foundingDate: "1998"`** on every
page. Every earlier sweep missed it: they searched rendered prose for `Est. 1998` and
`since 19`, never the machine-readable field name. Removed, along with the inherited
"Global IT services company" description; the block now carries only name, url,
description and the two real office locations.

The lesson generalises — **claims hide in machine-readable places**: JSON-LD, meta tags,
OpenGraph, alt text, aria-labels. Sweep those separately from visible copy.

Related, and **left alone deliberately** for the owner to judge: `Governance.tsx` and
`src/data/home.ts` show a **"92% Release confidence"** figure on the homepage. In context
it reads as an illustration of what the release-governance product outputs, not as a claim
about Maplecode's track record — but an unlabelled 92% on a marketing page will be read as
a performance claim by most visitors. The style guide bans invented statistics. Either
source it, label it clearly as illustrative, or remove it.

Also verified as true and left in place: "20+ technologies, one team" in the hero —
`src/data/tech-logos.ts` holds 21 entries.

### From the image separation (2026-08-18)

- An inherited asset can carry the former entity's name **in pixels**. Four did, one of
  them their full corporate logo, sitting on a live blog hero — and every text sweep over
  the built HTML passed clean the entire time. Rendering the referenced images to a
  contact sheet and actually looking at them is the only check that finds this.
- Filenames prove nothing about provenance, and neither does git history here: every asset
  landed in one bulk commit. Hashing the working tree against `../the-prior-site-mirror`
  settled all 1,766 files in seconds. **Keep that mirror until the separation is signed
  off** — it is the evidence, not just the source.
- Inherited third-party **identifiers** are the same class of problem as inherited assets,
  and easier to miss because they are not files. the prior owner's GTM container was live on every
  page. Before launch, grep for any other: analytics ids, chat widgets, ad pixels, map
  keys, form endpoints.
- Where a vendor's mark is genuinely wanted, take it from a public-domain set rather than
  from the mirror. `simple-icons` is CC0. Its **omissions are also information** — Amazon,
  Microsoft, Oracle and OpenAI are absent because those owners asked to be removed, which
  is a direct signal not to redraw them by hand.

## Provenance test — use this, not text search

Text search for the prior entity's name passed clean for several sessions while 15
posts sat there word for word. What finds it is an n-gram diff of the built output
against the mirror at `../the-prior-site-mirror`:

- normalise to lowercase alphanumerics, split into 10-word runs, hash, compare
- **any page above ~5% shared runs is carrying inherited prose**
- 7-word runs produce a handful of unavoidable hits on ordinary English
- a 32-bit hash yields roughly four false positives per full run — verify any single
  hit with a direct `grep` before acting on it

Current state: **0 of 78 built pages share a 10-word run.**
