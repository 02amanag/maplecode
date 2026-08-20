import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Breadcrumb from "@/components/ui/Breadcrumb";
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
      <section className="wash-top pt-32 pb-12 md:pt-40">
        <div className="container-wide">
          <div className="rise">
            <Breadcrumb items={[{ label: "Blog" }]} />
          </div>
          <div className="rise" style={{ "--d": "0.06s" } as React.CSSProperties}>
            <span className="label mt-9 block">Writing</span>
            <h1 className="mt-6 max-w-3xl text-[length:var(--text-h1)]">
              Notes from the work.
            </h1>
          </div>
          <div className="rise" style={{ "--d": "0.12s" } as React.CSSProperties}>
            <p className="mt-8 max-w-2xl text-[1.1rem] leading-relaxed text-ink-soft">
              Written when we learn something worth writing down, not on a content
              calendar. Mostly the parts of a build that went differently than
              expected.
            </p>
          </div>
        </div>
      </section>

      {featured && (
        <section className="pb-16">
          <div className="container-wide">
            <Reveal>
              <Link href={`/blog/${featured.slug}`} className="group grid gap-8 lg:grid-cols-2 lg:items-center">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] border border-line bg-surface">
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
                    <div className="absolute inset-0 grid place-items-center p-8 text-center font-display text-xl text-muted">
                      {featured.title}
                    </div>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.12em] text-muted">
                    <span className="text-accent-ink">Latest</span>
                    {formatDate(featured.date) && <span>{formatDate(featured.date)}</span>}
                    {featured.readingTime && <span>{featured.readingTime} min read</span>}
                  </div>
                  <h2 className="mt-5 text-[length:var(--text-h2)] font-medium leading-tight tracking-tight text-ink transition-colors group-hover:text-accent-ink">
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
