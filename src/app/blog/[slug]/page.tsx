import { notFound } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import PostCard from "@/components/blog/PostCard";
import CTASection from "@/components/ui/CTASection";
import { BranchGlyph } from "@/components/brand/BranchRail";
import { getAllBlogSlugs, getBlogPost, getBlogIndex } from "@/lib/content";
import { formatDate } from "@/lib/format";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `/blog/${slug}`,
      images: post.heroImage ? [post.heroImage] : undefined,
      publishedTime: post.date,
    },
  };
}

export default async function BlogArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const related = getBlogIndex()
    .filter((p) => p.slug !== slug)
    .slice(0, 3);

  const date = formatDate(post.date);

  return (
    <>
      <article>
        <header className="wash-top relative border-b border-line pt-32 pb-14 md:pt-40">
          <span className="side-label left-6 top-40">Writing</span>
          <div className="container-wide">
            <div className="max-w-4xl">
              <div className="rise">
                <Breadcrumb items={[{ label: "Writing", href: "/blog" }, { label: post.title }]} />
              </div>
              <div className="rise" style={{ "--d": "0.06s" } as React.CSSProperties}>
                {post.category && <span className="label mt-9 block">{post.category}</span>}
                <h1 className="mt-6 text-[length:var(--text-h1)]">{post.title}</h1>
              </div>
              {post.description && (
                <div className="rise" style={{ "--d": "0.12s" } as React.CSSProperties}>
                  <p className="mt-7 max-w-2xl text-[1.1rem] leading-relaxed text-ink-soft">
                    {post.description}
                  </p>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Sidebar carries the metadata so the column stays a reading column.
            It sticks on wide screens and folds above the text below xl. */}
        <div className="container-wide py-14 md:py-20">
          <div className="grid gap-10 xl:grid-cols-[220px_minmax(0,760px)] xl:gap-20">
            <aside className="xl:sticky xl:top-32 xl:self-start">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-5 sm:grid-cols-4 xl:grid-cols-1">
                {date && (
                  <div>
                    <dt className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-muted">
                      Published
                    </dt>
                    <dd className="mt-1.5 text-[0.9rem] text-ink">{date}</dd>
                  </div>
                )}
                {post.readingTime && (
                  <div>
                    <dt className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-muted">
                      Reading time
                    </dt>
                    <dd className="mt-1.5 text-[0.9rem] text-ink">{post.readingTime} min</dd>
                  </div>
                )}
                {post.category && (
                  <div>
                    <dt className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-muted">
                      Filed under
                    </dt>
                    <dd className="mt-1.5 text-[0.9rem] text-ink">{post.category}</dd>
                  </div>
                )}
                {post.author && (
                  <div>
                    <dt className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-muted">
                      Written by
                    </dt>
                    <dd className="mt-1.5 text-[0.9rem] text-ink">{post.author}</dd>
                  </div>
                )}
              </dl>

              {post.heroImage && (
                <div className="relative mt-8 hidden aspect-4/3 overflow-hidden rounded-[3px] border border-line bg-surface xl:block">
                  <Image
                    src={post.heroImage}
                    alt=""
                    fill
                    sizes="220px"
                    priority
                    className="object-cover"
                  />
                </div>
              )}
            </aside>

            <div>
              <div className="prose" dangerouslySetInnerHTML={{ __html: post.bodyHtml }} />
              <div className="mt-16 border-t border-line pt-8">
                <BranchGlyph className="opacity-70" />
                <p className="mt-5 text-[0.9rem] text-muted">
                  Written by {post.author ?? "Maplecode"}. If this matched a problem you are
                  having,{" "}
                  <Link href="/contact" className="link-underline text-accent-ink">
                    tell us about your version of it
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section wash-left border-t border-line">
          <div className="container-wide">
            <Reveal>
              <span className="label">More reading</span>
              <h2 className="mt-6 text-[length:var(--text-h2)]">Keep going.</h2>
            </Reveal>
            <Stagger className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <StaggerItem key={p.slug} className="h-full">
                  <PostCard post={p} />
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      <CTASection variant="blog" />
    </>
  );
}
