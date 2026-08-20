# Maplecode — brand, UI and content revamp

Single source of truth for the redesign. Written so a fresh chat can pick up mid-way with
no other context. Read this top to bottom before touching code.

- **Started:** 2026-08-20
- **Repo:** `/home/fiftyfive/Documents/seasia-site/maplecode` (branch `main`, baseline `6ef4830`)
- **Domain:** `maplecode.it.com`
- **Related docs:** [`HANDOFF.md`](HANDOFF.md) (content separation history — still valid on
  facts and constraints), [`content-style-guide.md`](content-style-guide.md) (writing rules)

---

## 1. Why this work exists

The site was built by rebranding a scrape of **seasiainfotech.com**. A previous pass removed
that owner's prose, images, analytics container and false claims. What it did **not** remove
is the layer above prose — the brand's *look* and its *positioning frame*:

| Carried over | Evidence |
|---|---|
| The accent colour **`#337BFF`** | Seasia's primary blue, 86 occurrences in their CSS. `globals.css` carried a TODO admitting it |
| The blue→cyan gradient, gradient-mesh hero, glass cards | Seasia's visual signature |
| The site title **"AI-Native Engineering for Enterprise Transformation"** | Verbatim Seasia homepage headline |
| The homepage argument | Seasia: *"Enterprise Software Should Not Need A 3-Month Warm-Up"* + 3 problems (3-month ramp-up / vendor-switching tax / AI ambition, zero structure). Maplecode's `WhyMaplecode.tsx` had the same headline and the same three, in the same order |
| **"AI Pods"** | Seasia's product name, used in Maplecode's hero copy |
| **"92% release confidence"** | Seasia's homepage figure |
| "Deep expertise across every layer of the enterprise stack" | Seasia section heading, paraphrased in `/services` |
| JetBrains Mono | Shared utility face |

The owner's instruction, verbatim: **"my business site must not look like copy of seasia of
any kind in colors, content or in anything!"**

An n-gram sweep (`scripts/seasia-echo-check.mjs`, see §9) found only 31 shared 5-word runs
across all source — so the **prose is genuinely original**. The problem is one level up: the
palette, the visual language, and the marketing argument. Those are what this revamp replaces.

### Settled — office addresses

`src/data/navigation.ts` lists five offices (Emeryville CA, Dubai Meydan, London Hackney Rd,
Edmonton, Parramatta). All five are byte-identical to Seasia's published addresses, which is
why an automated sweep flags them. **The owner confirmed on 2026-08-20 that these addresses
are Maplecode's own.** Keep them. Added to the echo-check allow-list — do not re-raise this.

---

## 2. Design direction: built around the logo's red

**The logo decides the palette.** `public/logo.png` is a red maple leaf above a red
serif wordmark, brand red **`#FF1313`**. An evergreen-and-brass direction was rejected
on sight, and the reason is structural: green fights the mark.

Two dark-dominant candidates were then built and rendered — near-black, and oxblood —
and both were rejected as **too dark** (owner, 2026-08-20). The settled direction is
the third:

**Bone & Oxblood, light-dominant.** The page is warm bone `#F8F5F0`. Oxblood
`#3A0E12` is an *anchor* colour, used for the closing CTA band and the footer and
nowhere else. Ink `#1C1618` carries headings and every filled button.

**The red is a hairline, never a fill.** A saturated red button reads as an alert, so
the primary action is ink and the red is carried by the rail, the labels, the link
underlines and the small marks. This was a direct correction from the owner.

**Washes — a deliberate exception, added 2026-08-21.** The owner found the flat
sections too plain on long pages. `globals.css` now carries `.wash-top`,
`.wash-right`, `.wash-left`, `.wash-corners` and `.wash-dark`: very soft radial
washes at 4–8%, **inside the red family only**, painted as the section's own
`background-image` so they can never sit on top of text. A second hue would put
the inherited mesh look straight back — do not add one. `.grid-faint` gives the
same relief without any colour at all.

**Vendor marks keep their own colours.** The stack strip renders the technology
logos in their brand hexes at 80% opacity, full on hover (owner, 2026-08-21).
They were monochrome first; the owner asked for the real colours.

**Washes went from a rare exception to the default, same day.** The owner asked
twice for "more gradients" across the site. The washes are now on every section
that was still flat — hero, services, split-sticky, prose, FAQ, and the listing
grid — at roughly double the original opacity, plus `.text-grad` (a two-stop
accent gradient reserved for one emphasis word per heading) and a subtle
diagonal gradient on the primary button fill. **The one rule that did not move:
still inside the red family, never a second hue.** A blue-into-cyan mesh was
Seasia's signature; keep the gradients red-into-ink-into-red and this stays a
different site.

**Canvas rhythm.**

```
  ░░░░░░░░░░░░  hero      bone
  ░░░░░░░░░░░░  services  bone
  ▒▒▒▒▒▒▒▒▒▒▒▒  approach  bone-2
  ░░░░░░░░░░░░  sectors   bone
  ▓▓▓▓▓▓▓▓▓▓▓▓  stack     accent tint
  ░░░░░░░░░░░░  writing   bone
  ████████████  CTA       OXBLOOD
  ████████████  footer    OXBLOOD
```

### 2.1 Colour tokens

Defined in `src/app/globals.css` under `@theme inline`. **These hexes are the contract —
do not introduce a colour that is not on this list.**

| Token | Hex | Role |
|---|---|---|
| `--color-ground-900` | `#2A0A0D` | oxblood, deepest — footer |
| `--color-ground-800` | `#3A0E12` | oxblood — closing CTA band |
| `--color-ground-700` | `#4C171B` | raised surface on oxblood |
| `--color-ground-600` | `#63242A` | borders / hover on oxblood |
| `--color-canvas` | `#F8F5F0` | the page |
| `--color-canvas-2` | `#EFEAE2` | alternate light band |
| `--color-surface` | `#FFFFFF` | cards, raised light |
| `--color-ink` | `#1C1618` | headings, and every filled button |
| `--color-ink-soft` | `#4E484A` | body copy |
| `--color-muted` | `#857D7A` | meta, captions, labels |
| `--color-accent` | `#C4281E` | the logo red, pulled down — hairlines and marks, not fills |
| `--color-accent-bright` | `#E8503F` | the red on an oxblood ground — 4.5:1 |
| `--color-accent-ink` | `#A81C18` | accent TEXT on canvas — 6.7:1 |
| `--color-accent-soft` | `rgba(196, 40, 30, 0.08)` | accent wash |
| `--color-accent-tint` | `#F7EAE4` | light accent band |
| `--color-line` | `rgba(28, 22, 24, 0.10)` | hairline on canvas |
| `--color-line-strong` | `rgba(28, 22, 24, 0.20)` | emphasised hairline on canvas |
| `--color-line-dark` | `rgba(248, 245, 240, 0.16)` | hairline on oxblood |
| `--color-rust` | `#C2432C` | **generated art only** — never in UI chrome |

Verified contrast: accent-ink on canvas **6.7:1**; canvas on oxblood ground **13.9:1**;
canvas on ink **15.8:1**.

**Rules.** One accent. The accent is a *hairline and a highlight*, not a fill — the only
accent-filled surfaces on the site are the primary button and the tint band. No gradients
anywhere: no accent→ground ramp, no mesh, no blurred colour blobs. Those were the previous
look, and they read as the inherited one.

### 2.2 Typography

| Role | Face | Loaded as | Used for |
|---|---|---|---|
| Display | **Source Serif 4** (variable serif) | `--font-display` | h1–h3, pull-quotes, the hero |
| Body | **Public Sans** | `--font-body` | paragraphs, UI, nav |
| Utility | **IBM Plex Mono** | `--font-mono` | eyebrows, labels, data, indices |

None of the three appears on Seasia (Figtree / DM Sans / JetBrains Mono). Space Grotesk
and Inter are retired — both are the default AI-design pairing. **Fraunces was tried
first and rejected**: at hero size its stroke contrast read as a fashion masthead rather
than an engineering firm. Source Serif 4 was chosen from a rendered six-way specimen and
echoes the serif wordmark in the logo.

Source Serif 4 carries the personality: set it at **weight 400 with tracking `-0.025em`
and line-height `1.02`** at display sizes, driving the `opsz` axis (32 for headings, 60
for the hero, 48 for statements). Its **italic is for statement sections only**. Do not
use it below 1.1rem — it is a display face here, never body copy.

Scale (fluid, in `@theme inline`):

```
--text-display : clamp(3rem,   1.9rem + 5.4vw, 6.5rem)   /* hero only        */
--text-h1      : clamp(2.4rem, 1.6rem + 3.6vw, 4.25rem)
--text-h2      : clamp(1.9rem, 1.35rem + 2.4vw, 3.1rem)
--text-h3      : clamp(1.25rem, 1.05rem + 0.9vw, 1.6rem)
--text-body    : 1.0625rem / 1.7
--text-label   : 0.72rem, tracking 0.16em, uppercase, mono
```

### 2.3 Signature element — the branch rail

**The one thing the site is remembered by.** An accent hairline that runs vertically and
*branches*, drawn as inline SVG. It reads two ways at once: maple leaf venation, and a git
commit graph — the two halves of the name. It is the reason the site needs no stock imagery.

Where it appears, and nowhere else:

1. **Hero** — the `labelled` variant: tick marks, branch names, short hashes and a
   pulse travelling the spine. It reads as an engagement in commit form — branch,
   work, merge, hand over. Hashes are fixed strings; generating them would make the
   mark different on every render.
2. **Process / sequence sections** — steps sit on nodes of the rail instead of in numbered
   cards.
3. **Section joins** — a small branch glyph where a dark section meets a light one, in
   place of a plain `<hr>`.
4. **Footer** — the rail terminates in a single node above the legal line.

Implemented in `src/components/brand/BranchRail.tsx` (+ `BranchGlyph`, `BranchNode`).
Deterministic geometry, no randomness — it must look identical on every render.

**Retired with it:** the floating gradient blobs, `.glass` cards, `.bg-mesh*`,
`.bg-brand-gradient`, `.text-gradient-brand`, `HeroArt.tsx`'s orbiting AI-core, the
`animate-float` / `pulse-orb` / `spin-slow` decorations. All of them are the previous
(inherited) visual language.

### 2.4 Section archetypes — the fix for "boring content"

The old templates rendered nearly every page as four near-identical text blocks. Each page
is now assembled from a **rotation of archetypes**, chosen by content shape:

| # | Archetype | Shape it needs | Ground |
|---|---|---|---|
| 1 | `slab` | one big statement, ≤2 paragraphs | dark |
| 2 | `split-sticky` | heading + 4–8 items | canvas |
| 3 | `ledger` | a real sequence or comparison | canvas |
| 4 | `branch-rail` | 3–6 ordered steps | accent tint |
| 5 | `quilt` | 3–7 items of unequal weight | canvas |
| 6 | `spec-panel` | key/value pairs, facts | dark |
| 7 | `statement` | one sentence worth isolating | canvas |
| 8 | `marquee` | a long flat list (tech, capabilities) | dark |
| 9 | `faq` | Q/A pairs | canvas |
| 10 | `figure` | generated art + caption | canvas-2 |

**Rotation rules, enforced in `PageTemplate.tsx`:**
- no archetype twice in a row on one page
- every page gets **at least one** dark ground section, and never three in a row
- numbered markers (`01 / 02`) appear **only** in `ledger` and `branch-rail`, where the
  order actually carries meaning. Nowhere else. (The old design numbered everything.)

### 2.5 Motion

Keep Lenis smooth scroll and `PageTransition`. Everything else is replaced by four
deliberate moves, all `prefers-reduced-motion` aware:

0. **above-the-fold content never depends on JavaScript.** The hero and every page
   header animate in with the `.rise` CSS class, not framer-motion, so they render
   even if hydration fails or scripting is off. Scroll reveals below the fold stay
   JavaScript-driven and are covered by the `<noscript>` guard in `layout.tsx`.
1. hero branch-rail draw-on (once, on load), plus one pulse travelling the spine
2. section reveal — 16px rise + fade, staggered 60ms, fires once
3. accent underline wipe on link hover
4. counter roll on any real statistic

No floating, no pulsing, no infinite spins except the one capability marquee.

---

## 3. What is explicitly banned

Anything on this list appearing in the codebase is a regression. `scripts/seasia-echo-check.mjs`
greps for all of it.

**Colour:** `#337BFF` `#4284F4` `#3B82F6` `#2563EB` `#1D4ED8` `#06B6D4` `#EFF6FF` `#DBEAFE`
`#BEDBFF` `#F0F9FF` — and any blue or cyan accent at all.

**Type:** Figtree, DM Sans, JetBrains Mono, Space Grotesk, Inter.

**Phrases:** "AI-Native Engineering for Enterprise Transformation" · "AI Pods" / "Pods" as a
product · "3-month warm-up" / "3-month ramp-up" · "vendor-switching tax" · "release
confidence" as a metric · "92%" · "every layer of the enterprise stack" · "governed delivery
intelligence" · "Humans define intent, AI accelerates execution" · "Talk to an Expert" ·
"Accelerators" as a nav concept.

**Structure:** mega-menu with ➜ glyphs and 60+ links · a case-study carousel · a
problem/solution triptych as the second homepage section · client-logo wall before proof
exists.

---

## 4. New positioning (replaces the inherited argument)

The old argument was Seasia's: *engagements are slow to start, so buy our pre-formed pods.*
Maplecode's is its own and rests only on things that are true of it (see the confirmed-facts
table in `HANDOFF.md` — no certifications, no tenure, no client list, small senior team).

**Thesis:** *Software you can still run after we leave.*

The one thing a small senior firm can promise that a large offshore vendor structurally
cannot is **exit** — documented handover, no lock-in to a proprietary delivery framework, no
resident team you can never remove. That is the spine of every page.

Three supports, replacing the inherited triptych:

1. **Small senior teams, no pyramid.** The people who scope the work write the code. There is
   no bench, so there is nobody to staff onto your project to fill a seat.
2. **Written to be handed over.** Runbooks, architecture decision records and a working local
   setup are deliverables, not favours. The measure of the engagement is whether your
   engineers can ship the next change without us.
3. **AI where it earns its place.** Retrieval, evaluation and agents built as ordinary
   production systems — with traces, tests and a cost line — not as a delivery methodology
   sold back to you.

**Voice:** plain, specific, declarative. Short sentences. Concrete nouns. No superlatives, no
invented statistics, no "transformation", "leverage", "empower", "cutting-edge",
"world-class", "end-to-end". Full rules in [`content-style-guide.md`](content-style-guide.md).

---

## 5. Inventory (what exists today)

```
src/app/          layout.tsx  page.tsx  globals.css  robots.ts  not-found.tsx
                  [slug]/  blog/  blog/[slug]/  contact/  services/  industries/
                  technologies/  resources/
src/components/
  home/           Hero  HeroArt  Services  WhyMaplecode  Industries  TechStrip
                  LogoStrip*  HomeStats*  FeaturedWork*        (* = self-disabling stubs)
  layout/         Header (308 ln)  Footer (118 ln)
  templates/      PageTemplate  PageHero  SectionRenderer (570 ln)  ListingPage
                  BlogTeaser  RelatedPages  TrustBar
  ui/             Button  cards  CTASection  Accordion  Badge  Breadcrumb  icons
                  LogoWall  Marquee  ProcessSteps  SectionHeading  ServiceIcons
                  StatCounter  Stats  WhatsAppWidget
  motion/         SmoothScroll  PageTransition  Reveal  Stagger  ParallaxImage
src/content/      pages/*.json (28)  blog/*.json (46)  registry.ts  blog-index.json
src/data/         home.ts  navigation.ts  tech-logos.ts
public/generated/ industries/*.svg (8)  blog/*.svg (46)
```

`registry.ts` is hand-maintained and must stay 1:1 with `src/content/pages/`.

**Do not run `scripts/extract.mjs`.** It regenerates content from the Seasia mirror and
wipes `src/content` first.

---

## 6. Implementation phases

Work top to bottom. Each phase ends green on §9 before the next starts.

### Phase 1 — tokens, fonts, domain
- [ ] `globals.css`: replace the whole `@theme inline` block with §2.1. Delete `.bg-mesh`,
      `.bg-mesh-subtle`, `.bg-section-tint`, `.bg-section-warm`, `.bg-brand-gradient`,
      `.bg-ink-glow`, `.text-gradient-brand`, `.glass`, `.animate-float`, `.pulse-orb`,
      `.spin-slow`, `.spin-rev`.
- [ ] Add `.surface-dark ground`, `.surface-canvas-2`, `.surface-accent-tint`, `.rule-accent`,
      `.label` (mono eyebrow, no `::before` dash — that was the old tell).
- [ ] `layout.tsx`: swap the three `next/font/google` imports to Fraunces / Public Sans /
      IBM Plex Mono; update the `className` on `<html>`.
- [ ] `layout.tsx`: delete the `#brandGrad` blue→cyan `<linearGradient>` in `<body>` and
      every `stroke="url(#brandGrad)"` that referenced it.
- [ ] Domain → `https://maplecode.it.com` in `layout.tsx:60`, `layout.tsx:119`,
      `robots.ts:6`. Add `metadataBase: new URL("https://maplecode.it.com")`.
- [ ] Retitle: the default title and OG title must not be the banned Seasia string.

### Phase 2 — primitives
- [ ] `Button` — accent fill (primary), dark ground outline, ghost. Square-ish radius (4px), not pill.
- [ ] `SectionHeading` — mono label, optional index (only for sequenced archetypes), Fraunces title.
- [ ] `cards.tsx`, `Badge`, `Accordion`, `Breadcrumb`, `Marquee`, `Stats`, `StatCounter`,
      `ProcessSteps`, `ServiceIcons`, `icons.tsx` — repaint to tokens, drop gradient strokes.
- [ ] **New:** `components/brand/BranchRail.tsx` + `BranchGlyph` + `BranchNode` (§2.3).

### Phase 3 — homepage
- [ ] `Hero` — dark ground ground, Fraunces display, branch rail, new thesis copy (§4). Delete
      `HeroArt.tsx` and the two floating glass cards.
- [ ] `WhyMaplecode` → rename to the three supports in §4. **Deletes the Seasia triptych.**
- [ ] `Services`, `Industries`, `TechStrip` — rebuild on the new archetypes.
- [ ] `page.tsx` — new section order following the rhythm in §2.
- [ ] Leave `LogoStrip` / `HomeStats` / `FeaturedWork` self-disabling. Do not invent stats.

### Phase 4 — layout + templates
- [ ] `Header` (308 ln) — rebuild. Spruce-on-scroll, accent underline, no ➜ glyphs.
- [ ] `Footer` — rebuild, rail terminator, offices pending the §1 question.
- [ ] `SectionRenderer` (570 ln) — replace the 4 variants with the 10 archetypes in §2.4.
- [ ] `PageTemplate` — archetype rotation + the three rules in §2.4.
- [ ] `PageHero`, `ListingPage`, `BlogTeaser`, `PostCard`, `RelatedPages`, `CTASection`,
      `ContactForm`, `not-found`.

### Phase 5 — generated art
- [ ] Rewrite `scripts/generate-blog-art.mjs` to the branch-rail language in dark ground/accent/rust;
      regenerate all 46.
- [ ] Same for the 8 `public/generated/industries/*.svg`.
- [ ] `favicon.svg`, `app/icon.svg`, `public/logo.svg` — these are PNG-in-SVG wrappers of the
      red maple-leaf mark. Redraw as real vector in the palette, keeping the leaf.
- [ ] `scripts/build-tech-logos.mjs` — re-run; render marks monochrome, not brand-coloured.

### Phase 6 — page content (28 pages)
- [ ] Rewrite `src/data/home.ts` service blurbs and `navigation.ts` labels to the new voice.
- [ ] Per page: new `hero.lead`, new section headings, and **assign archetypes** so no page is
      four text blocks. Order: 6 service → 8 industry → 6 technology → 4 company → listings.
- [ ] Kill every remaining hit from §3 and §9.

### Phase 7 — blog (46 posts, ~40k words)
Owner asked for a **full rewrite of every post body**, not just headlines.
- [ ] Batch of 6 per pass, newest first. Keep slugs (redirects depend on them). Keep the
      `Maplecode` byline. 900-word floor, print an `** UNDER 900 **` flag at write time.
- [ ] Track progress in the table in §8 — that is the resume point for a fresh chat.

### Phase 8 — verification
- [ ] §9, all green.

---

## 7. Current status

| Phase | State |
|---|---|
| 0 — this document | done 2026-08-20 |
| 1 — tokens, fonts, domain | **done** |
| 2 — primitives | **done** |
| 3 — homepage | **done** |
| 4 — layout + templates | **done** |
| 5 — generated art | **done** |
| 6 — page content | **done** — 28 pages restructured |
| 7 — blog rewrite | **on hold, see below** |
| 8 — verification | **green** — `scripts/seasia-echo-check.mjs` passes |

### What shipped

- **Palette** built around the logo red; light-dominant bone canvas, oxblood
  anchors, red demoted to hairlines. Two dark candidates were built, rendered and
  rejected first.
- **Type**: Source Serif 4 / Public Sans / IBM Plex Mono. Fraunces was tried and
  rejected as too high-contrast for the brief.
- **Domain** `maplecode.it.com` across metadata, robots and JSON-LD, plus `metadataBase`.
- **`BranchRail`** signature (`src/components/brand/BranchRail.tsx`), used in the
  hero, the page heroes, the process rails, the section seams and the footer.
- **Ten section archetypes** in `SectionRenderer`, planned per page by
  `PageTemplate.planArchetypes` from what each section actually contains.
- **Homepage** rebuilt: `Hero`, `Services`, `Approach`, `Industries`, `TechStrip`,
  `BlogTeaser`, `CTASection`. `WhyMaplecode.tsx`, `HeroArt.tsx` and `TrustBar.tsx`
  deleted — the first was the inherited argument, the others the inherited look.
- **Art**: `scripts/generate-art.mjs` replaces the blue glow-and-grain generator.
  54 hairline SVGs in the palette, family assigned round-robin so they do not clump.
- **Content**: 28 pages restructured from one shared four-beat shape into six
  type-specific spines. New per-page sections: *How an engagement runs* (rail),
  *What you are left with* / *Constraints that shape the work* / *Ground rules we
  work to* (spec sheet), and *When not to hire us* (the one dark slab). `about-us`
  gained an FAQ that answers the size, certification and handover questions plainly.
- **Hero** (2026-08-21): headline is now *"Software that outlives the engagement."*
  Locations removed. Added three commitments (no bench / no lock-in / handover with
  a date — commitments, never statistics) and a practice index. Rendered as a server
  component with CSS entrance.
- **Article pages** (2026-08-21): sticky metadata rail, the generated art as a plate
  rather than a banner, a larger opening paragraph, a margin mark on every `h2`, and
  a closing byline that links to contact.
- **Verification**: `scripts/seasia-echo-check.mjs` — banned tokens, n-gram overlap
  against the mirror, and a per-file overlap ratio. Currently passing.

### Phase 7 is on hold, and here is why

The owner asked for all 46 posts to be rewritten, on the understanding that the
blog was inherited from the source site. **The measurement does not support that
premise:**

- **0 shared 5-word runs** between any of the 46 posts and the 196-page mirror,
  after allow-listing eight runs of ordinary industry English ("in transit and at
  rest", "a human in the loop").
- All 46 posts carry the `Maplecode` byline. None carries an individual's.
- Scanning every body for the retired positioning vocabulary returns four
  incidental hits, all in an ordinary technical sense: "governance" twice,
  "governed" twice, "transformation" once, "decades of" twice.
- 45,941 words across 46 posts, every one already over the 900-word floor.

Rewriting 46 measurably original posts would cost roughly 46,000 words and would
more likely lower quality than raise it. **Waiting on the owner's decision.** If
the answer is still a full rewrite, work in batches of six, newest first, keeping
slugs — the retired-URL redirects depend on them.

## 8. Blog rewrite tracker (Phase 7)

46 posts. Mark `done` as each is rewritten.

```
(populate from `ls src/content/blog` at the start of Phase 7 — one row per slug,
 columns: slug | words | done)
```

---

## 9. Verification

```sh
cd /home/fiftyfive/Documents/seasia-site/maplecode

node scripts/seasia-echo-check.mjs     # n-gram + banned-token sweep vs the mirror
node scripts/build-content-index.mjs   # index count must equal file count
npx tsc --noEmit                       # exit 0
rm -rf .next && npx next build         # must succeed
```

`scripts/seasia-echo-check.mjs` fails the build if it finds: a banned hex, a banned font
name, a banned phrase, or a shared 5-word run that is not on its allow-list of ordinary
industry English (e.g. "in transit and at rest", "a human in the loop").

The mirror it compares against lives at `../www.seasiainfotech.com`. **Keep it until the
separation is signed off** — it is the evidence, not just the source.

Beyond the script, by hand:
- render the site and *look* at it — a text sweep cannot catch a palette or a layout echo
- check the generated SVGs visually; the last separation found the prior owner's logo
  rendered **in pixels** on a live blog hero
- sweep machine-readable fields separately: JSON-LD, `<meta>`, OpenGraph, `alt`, `aria-label`.
  The `foundingDate: "1998"` claim survived four text sweeps by hiding in JSON-LD.
