import SectionHeading from "@/components/ui/SectionHeading";
import { LinkCard } from "@/components/ui/cards";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { getRelatedPages } from "@/lib/content";
import { typeMeta } from "@/lib/page-meta";
import type { PageType } from "@/types/content";

export default function RelatedPages({
  type,
  slug,
}: {
  type: PageType;
  slug: string;
}) {
  const related = getRelatedPages(type, slug, 3);
  if (related.length < 2) return null;
  const label = typeMeta[type].parent?.label ?? "More";

  return (
    <section className="section border-t border-line">
      <div className="container-wide">
        <SectionHeading
          eyebrow={`More ${label.toLowerCase()}`}
          title="Related work"
          className="mb-12 max-w-2xl"
        />
        <Stagger className="grid gap-6 md:grid-cols-3">
          {related.map((p) => (
            <StaggerItem key={p.slug} className="h-full">
              <LinkCard href={`/${p.slug}`} title={p.title} description={p.description} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
