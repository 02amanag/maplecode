import PageHero from "./PageHero";
import TrustBar from "./TrustBar";
import SectionRenderer, { type SectionTone } from "./SectionRenderer";
import RelatedPages from "./RelatedPages";
import BlogTeaser from "./BlogTeaser";
import TestimonialsCarousel from "./TestimonialsCarousel";
import CTASection, { type CTAVariant } from "@/components/ui/CTASection";
import { getBlogIndex } from "@/lib/content";
import type { PageContent } from "@/types/content";

const TESTIMONIAL_TYPES = new Set(["service", "technology", "industry", "accelerator"]);

const CTA_VARIANT: Record<string, CTAVariant> = {
  service: "service",
  technology: "service",
  industry: "service",
  "case-study": "casestudy",
  accelerator: "service",
};

const toneCycle: SectionTone[] = ["paper", "muted", "paper", "tint"];
const isBlogSection = (h?: string) =>
  !!h && /engineering lab|from the (seasia|maplecode)|latest (insight|blog|article)|(seasia|maplecode) blog/i.test(h);

export default function PageTemplate({ page }: { page: PageContent }) {
  const heroSrcs = [page.hero.image, page.hero.bgImage, page.ogImage].filter(
    Boolean
  ) as string[];

  // Rotate item-card sections through distinct layouts so the page never
  // repeats the same card grid.
  let itemCounter = 0;
  const variants = page.sections.map((s) =>
    (s.items?.length ?? 0) >= 2 ? itemCounter++ % 4 : 0
  );

  const recentPosts = getBlogIndex().slice(0, 5);

  return (
    <>
      <PageHero page={page} />
      <TrustBar />
      {page.sections.map((section, i) =>
        isBlogSection(section.heading) ? (
          <BlogTeaser key={i} posts={recentPosts} heading={section.heading} lead={section.paragraphs[0]} />
        ) : (
          <SectionRenderer
            key={i}
            section={section}
            index={i}
            tone={toneCycle[i % toneCycle.length]}
            variant={variants[i]}
            heroSrcs={heroSrcs}
          />
        )
      )}
      {TESTIMONIAL_TYPES.has(page.type) && <TestimonialsCarousel />}
      <RelatedPages type={page.type} slug={page.slug} />
      <CTASection variant={CTA_VARIANT[page.type] ?? "default"} />
    </>
  );
}
