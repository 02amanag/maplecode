import Link from "next/link";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { ArrowUpRight } from "@/components/ui/icons";
import { getPage } from "@/lib/content";

const featuredSlugs = [
  "ai-learning-management-system",
  "better-fleet-platform",
  "healthcare-app",
  "escooter-app-development",
  "luxury-furniture-website-development-ateliers-london",
  "election-management-software",
];

export default function FeaturedWork() {
  const items = featuredSlugs
    .map((slug) => {
      const p = getPage(slug);
      if (!p) return null;
      return {
        slug,
        title: p.title,
        description: p.description,
        image: p.hero.image || p.hero.bgImage || p.ogImage,
      };
    })
    .filter(Boolean)
    .slice(0, 6) as { slug: string; title: string; description: string; image?: string }[];

  if (!items.length) return null;

  return (
    <section className="section bg-paper-2">
      <div className="container-wide">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Selected work"
            index="04"
            title="Products and platforms we've shipped."
            className="max-w-2xl"
          />
          <Link href="/case-study" className="link-underline self-start font-mono text-sm text-ink md:self-end">
            All case studies
          </Link>
        </div>

        <Stagger className="mt-14 grid gap-6 md:grid-cols-2">
          {items.map((item, i) => (
            <StaggerItem key={item.slug} className={i % 3 === 0 ? "md:col-span-2" : ""}>
              <Link href={`/${item.slug}`} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="absolute inset-0 grid place-items-center font-heading text-2xl text-muted">
                      {item.title}
                    </div>
                  )}
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-medium tracking-tight text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-ink-soft line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
