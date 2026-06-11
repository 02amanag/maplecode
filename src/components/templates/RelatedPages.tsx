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
    <section className="section bg-section-tint relative overflow-hidden">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/8 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-accent-2/6 blur-3xl" />
      <div className="container-wide relative">
        <SectionHeading eyebrow={`More ${label.toLowerCase()}`} title="Keep exploring." className="mb-12 max-w-2xl" />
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
