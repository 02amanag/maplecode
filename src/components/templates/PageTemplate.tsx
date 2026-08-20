import PageHero from "./PageHero";
import SectionRenderer, { type Archetype } from "./SectionRenderer";
import RelatedPages from "./RelatedPages";
import BlogTeaser from "./BlogTeaser";
import CTASection, { type CTAVariant } from "@/components/ui/CTASection";
import { getBlogIndex } from "@/lib/content";
import type { ContentSection, PageContent } from "@/types/content";

const CTA_VARIANT: Record<string, CTAVariant> = {
  service: "service",
  technology: "service",
  industry: "service",
  "case-study": "casestudy",
  accelerator: "service",
};

const isBlogSection = (h?: string) =>
  !!h && /engineering lab|from the maplecode|latest (insight|blog|article)|maplecode blog|from the writing/i.test(h);

/** Archetypes that carry a set of items, rotated so no page repeats a shape. */
const ITEM_POOL: Archetype[] = ["split-sticky", "quilt", "ledger"];

/**
 * Pick a shape for each section from what the section actually contains, then
 * apply the rotation rules in docs/BRAND-UI-REVAMP.md §2.4:
 *
 *   - no archetype twice in a row
 *   - at most one dark slab per page, and never as the first section
 *   - sequence numbers only in `ledger` and the rail steps
 */
function planArchetypes(sections: ContentSection[]): (Archetype | null)[] {
  let pool = 0;
  const plan: (Archetype | null)[] = sections.map((s) => {
    if (s.kind === "cta") return null; // the page already closes on a CTA
    if (s.kind === "faq") return "faq";
    if (s.kind === "logos") return "logos";
    if (s.kind === "stats") return "spec-panel";

    const items = s.items?.length ?? 0;
    const heading = s.heading ?? "";
    if (items >= 3) {
      // headings that describe an order get the rail; headings that describe
      // facts get the spec sheet; everything else rotates
      if (/engagement runs|process|how we (work|engage)|steps|phases/i.test(heading)) return "ledger";
      if (/left with|deliverables|what you get|constraints|ground rules|facts/i.test(heading)) {
        return "spec-panel";
      }
      return ITEM_POOL[pool++ % ITEM_POOL.length];
    }
    // the honest-limits section is the page's one dark moment
    if (/when not to|what we (do not|don.t)|limits|honestly/i.test(heading)) return "slab";
    if (s.images.length > 0 && s.paragraphs.length > 0) return "figure";
    if (s.paragraphs.length === 1 && s.paragraphs[0].length < 300 && s.bullets.length === 0) {
      return "statement";
    }
    return "prose";
  });

  // at most one dark slab per page; if a heading already claimed it, leave it
  if (!plan.includes("slab")) {
    const slabAt = plan.findIndex(
      (a, i) => i > 0 && a === "prose" && sections[i].paragraphs.length >= 1
    );
    if (slabAt > -1) plan[slabAt] = "slab";
  } else {
    let seen = false;
    for (let i = 0; i < plan.length; i++) {
      if (plan[i] !== "slab") continue;
      if (seen) plan[i] = "prose";
      seen = true;
    }
  }

  // break any run of the same shape
  for (let i = 1; i < plan.length; i++) {
    if (plan[i] && plan[i] === plan[i - 1]) {
      if (plan[i] === "prose") plan[i] = "statement";
      else if (ITEM_POOL.includes(plan[i] as Archetype)) {
        const at = ITEM_POOL.indexOf(plan[i] as Archetype);
        plan[i] = ITEM_POOL[(at + 1) % ITEM_POOL.length];
      }
    }
  }
  return plan;
}

export default function PageTemplate({ page }: { page: PageContent }) {
  const heroSrcs = [page.hero.image, page.hero.bgImage, page.ogImage].filter(
    Boolean
  ) as string[];

  const plan = planArchetypes(page.sections);
  const recentPosts = getBlogIndex().slice(0, 4);

  return (
    <>
      <PageHero page={page} />
      {page.sections.map((section, i) => {
        if (isBlogSection(section.heading)) {
          return (
            <BlogTeaser
              key={i}
              posts={recentPosts}
              heading={section.heading}
              lead={section.paragraphs[0]}
            />
          );
        }
        const archetype = plan[i];
        if (!archetype) return null;
        return (
          <SectionRenderer
            key={i}
            section={section}
            index={i}
            archetype={archetype}
            heroSrcs={heroSrcs}
          />
        );
      })}
      <RelatedPages type={page.type} slug={page.slug} />
      <CTASection variant={CTA_VARIANT[page.type] ?? "default"} />
    </>
  );
}
