# Maplecode content style guide

Written 2026-08-17, alongside the separation of inherited Seasia content. Every page and
post written from here follows this. If a rule below conflicts with what a page needs,
the rule wins — or the rule changes, deliberately.

## Why this exists

Two jobs at once. The copy has to be **original**, so nobody else can claim it, and it
has to be **true**, because Maplecode is a new entity and the inherited copy asserted
credentials it does not hold.

These turn out to be the same job. Generic vendor marketing is what invites the
paraphrase argument — everyone's "cutting-edge solutions that drive digital
transformation" reads alike, so similarity proves nothing and disproves nothing. Copy
built from specific technical reasoning shares no sentences with anyone, because nobody
else made those exact judgements.

So: write like an engineer explaining a decision, not a vendor describing a category.

## What may never appear

Non-negotiable. Each of these was found in the inherited content and removed.

| Never | Why |
|---|---|
| ISO 27001, ISO 9001, CMMI (any level), SOC 2 **as things Maplecode holds** | Maplecode holds no certifications |
| Company tenure — "20+ years", "since 2000", "Est. 1998" | The company is new |
| Client counts — "600+ clients", "20+ countries", "500+ employees" | Not true, and unverifiable |
| Fortune 500 (or any client) as *our* client | Client relationships belong to Seasia |
| Named clients or client logos | See "Naming clients" below |
| Analyst or directory recognition — Gartner, Clutch, Techreviewer, Superb Companies — **of us** | Those rankings are Seasia's |
| India, Mohali, Punjab, "Pvt. Ltd.", +91 numbers | Maplecode has no India presence and is not an Indian corporate entity |
| UK, Australia, Canada offices or delivery centres | Maplecode operates from California and Dubai |
| SAM / "Maplecode Agile Model", SADM, SecurePath, Prodacker, BugBot, InfraLens, InfraSecure, IntelliExtract, LeadsPortal, MoboRaptors, RaptorVista, RevizoBoard, AI-CoachX, AI-InspectX, DevOpsGenie, PRISM, Releasaurs | Seasia's product and methodology IP. SAM = *Seasia* Agile Model; SADM = *Seasia* Agile DevOps Model — the acronyms survived the rebrand and prove provenance |
| Invented statistics — "cuts costs by 40%", "92% adoption" | A number needs a cited public source or it does not appear |

### What is fine, and often good

The line is **who is claiming what**:

- ✅ "We build to ISO 27001 controls" / "we help you pass a SOC 2 audit" — a service you
  sell and a standard you engineer against
- ✅ "Gartner projects X" with a link to gartner.com — citing someone's research
- ✅ "These systems were built 15–30 years ago" — describing a client's legacy estate
- ✅ "Engineers with 15+ years each" — individual seniority is real even when the company
  is new
- ❌ "We are ISO 27001 certified"
- ❌ "Recognized by Gartner"
- ❌ "25 years of excellence"

One inherited line already does this correctly and is worth copying as a model:

> Frameworks like ISO 27001 and SOC 2 are useful scaffolding and poor substitutes for
> judgement. They describe controls a reasonable organisation would arrive at anyway.

That is the voice. It is credible precisely because it declines to hide behind the badge.

## Naming clients

Do not name a client, show their logo, or describe their project specifically enough to
identify them, unless **written permission exists**. The codebase already enforces this in
three places — keep them that way:

- `src/data/testimonials.ts` — empty, with a written-permission comment
- `src/data/home.ts` — `clientLogos` and `homeStats` empty, with TODOs
- `src/data/navigation.ts` — `offices` empty, with a TODO

A wall of third-party logos was removed from `ai-cognitive-technology`, and Google's logo
was removed from the California page's hero. Beyond copyright, showing a company's mark
implies endorsement — a claim their legal team can act on independently of Seasia.

## Voice

**Credibility comes from demonstrated judgement, not from badges.** A reader should
finish a page thinking "these people have done this before", because of *what the page
knew*, not what it asserted.

Concretely, every substantial page should contain at least one of:

- A tradeoff named honestly, including what the recommended approach costs
- A failure mode, and what it looks like when it happens
- A condition under which you would advise *against* the thing the page is selling
- A specific technical constraint that shapes the work

That last category is what competitors' pages never have, and it is unfakeable — you can
only write it if you know the work.

### Mechanics

- **Second person.** "Your billing system", not "the client's billing system".
- **Active voice.** "We migrate it in slices" beats "migration is performed in slices".
- **Short sentences carry weight.** Vary length; end sections on the short one.
- **No em-dash pileups**, no more than one per paragraph.
- **Concrete nouns.** "Postgres replica lag", not "data layer challenges".
- **Ban the filler**: cutting-edge, robust, seamless, leverage (as a verb), best-in-class,
  world-class, holistic, synergy, game-changing, revolutionary, unlock, empower,
  supercharge, "in today's fast-paced digital landscape".
- **No exclamation marks.** No rhetorical questions as headings.
- **Sentence case for headings.** "How we deliver", not "How We Deliver".

### Length

| Surface | Target |
|---|---|
| Page hero lead | 1–2 sentences, ≤ 35 words |
| Section paragraph | 40–90 words |
| Item / card text | 15–30 words |
| FAQ answer | 30–70 words, answer in the first sentence |
| Blog post | 900–1,600 words. Longer only if the topic genuinely needs it |
| Meta description | 140–158 characters |

## Structure

### Pages (`src/content/pages/*.json`)

Schema is fixed — `slug`, `type`, `title`, `metaTitle`, `description`, `canonical`,
`ogImage`, `hero`, `sections`. Do not invent new section kinds; the renderer supports
`generic`, `logos`, `faq`, `cta`.

A page must not ship a section that has a heading and no content. **159 such empty
sections exist in the inherited content** — headings like "Trusted Excellence" and "Key
Highlights" with nothing under them. Fill them or delete them; never leave them.

Order that works for a service page:

1. What this is, and who it's for — no preamble, no "in today's landscape"
2. The problem as the reader experiences it
3. How we approach it, with the tradeoff named
4. What you get, concretely
5. Where it goes wrong, and how we handle that
6. FAQ — real questions, not keyword bait
7. CTA

### Blog (`src/content/blog/*.json`)

- `author` is always `"Maplecode"`. Never an individual, unless that person has agreed to
  stand behind the post.
- Open with the reader's problem in the first two sentences. No "In today's rapidly
  evolving technological landscape".
- `bodyHtml` is rendered with `dangerouslySetInnerHTML`. Use only `p`, `h2`, `h3`, `ul`,
  `ol`, `li`, `strong`, `em`, `a`, `img`, `blockquote`, `table`. No inline styles, no
  scripts, no class attributes.
- Internal links are root-relative — `/services`, `/blog/slug`. Never `../` (the mirror's
  relative paths were all broken) and never a bare slug for a blog post.
- Every link target must exist. Deleted pages are not link targets.
- Cite external claims with a real URL, or cut the claim.

## Duplicates

The inherited content contains near-identical page pairs, e.g. `it-outsourcing` /
`it-outsourcing-services`, `bfsi` / `bfsi-software-development`, `fintech` /
`fintech-software-development`, `manufacturing` / `manufacturing-software-development`,
`realestate` / `real-estate-software-solutions`, `telecom` / `telecom-software-development`,
`microsoft` / `microsoft-tech`, `communication-media` / `communication-media-technology`,
`iot-solutions` / `iot-development-services`.

Do not rewrite both. Pick the stronger slug, rewrite it once, and delete the other —
duplicate content splits ranking signals and doubles the work. Removing a page means
removing its `registry.ts` entry too.

## Before committing a rewritten file

```sh
node scripts/build-content-index.mjs   # index counts match file counts
npx tsc --noEmit                       # exit 0
npx next build                          # succeeds
```

Then confirm, over `.next/server/app`: zero broken internal links, zero missing images,
and zero hits for anything in the "never appear" table. Both link and image counts were
driven to zero on 2026-08-17 — keep them there.

Note: `scripts/extract.mjs` regenerates content from the wget mirror and **wipes
`src/content` first**. Running it destroys all of this.
