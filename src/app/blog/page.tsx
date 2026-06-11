import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Badge from "@/components/ui/Badge";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import PostCard from "@/components/blog/PostCard";
import CTASection from "@/components/ui/CTASection";
import { getBlogIndex } from "@/lib/content";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Engineering notes, AI deep-dives and industry perspectives from the Maplecode team.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getBlogIndex().filter(
    (p) => p.title && p.title !== "Blog Not Found" && !p.title.toLowerCase().includes("not found")
  );
  const [featured, ...rest] = posts;

  return (
    <>
      <section className="pt-32 pb-12 md:pt-40">
        <div className="container-wide">
          <Reveal>
            <Breadcrumb items={[{ label: "Blog" }]} />
          </Reveal>
          <Reveal delay={0.05} className="mt-8">
            <Badge>Insights</Badge>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 max-w-3xl text-[length:var(--text-h1)] font-medium leading-[1.02] tracking-[-0.03em] text-ink">
              From the Maplecode engineering lab.
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
              Field notes on AI, cloud, security and the craft of shipping
              enterprise software.
            </p>
          </Reveal>
        </div>
      </section>

      {featured && (
        <section className="pb-16">
          <div className="container-wide">
            <Reveal>
              <Link href={`/blog/${featured.slug}`} className="group grid gap-8 lg:grid-cols-2 lg:items-center">
                <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-line bg-surface">
                  {featured.heroImage ? (
                    <Image
                      src={featured.heroImage}
                      alt={featured.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 grid place-items-center p-8 text-center font-heading text-xl text-muted">
                      {featured.title}
                    </div>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.12em] text-muted">
                    <span className="text-accent">Latest</span>
                    {formatDate(featured.date) && <span>{formatDate(featured.date)}</span>}
                    {featured.readingTime && <span>{featured.readingTime} min read</span>}
                  </div>
                  <h2 className="mt-5 text-[length:var(--text-h2)] font-medium leading-tight tracking-tight text-ink transition-colors group-hover:text-accent">
                    {featured.title}
                  </h2>
                  <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft line-clamp-3">
                    {featured.description}
                  </p>
                  <span className="mt-6 inline-block link-underline font-mono text-sm text-ink">
                    Read article
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      <section className="pb-24">
        <div className="container-wide">
          <div className="rule mb-12" />
          <Stagger className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <StaggerItem key={post.slug} className="h-full">
                <PostCard post={post} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTASection />
    </>
  );
}
