import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ParallaxImage from "@/components/motion/ParallaxImage";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import PostCard from "@/components/blog/PostCard";
import CTASection from "@/components/ui/CTASection";
import {
  getAllThoughtLeadershipSlugs,
  getThoughtLeadershipPost,
  getThoughtLeadershipIndex,
} from "@/lib/content";
import { formatDate } from "@/lib/format";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllThoughtLeadershipSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getThoughtLeadershipPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/thought-leadership/${slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `/thought-leadership/${slug}`,
      images: post.heroImage ? [post.heroImage] : undefined,
      publishedTime: post.date,
    },
  };
}

export default async function ThoughtLeadershipArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getThoughtLeadershipPost(slug);
  if (!post) notFound();

  const related = getThoughtLeadershipIndex()
    .filter((p) => p.slug !== slug)
    .slice(0, 3);

  return (
    <>
      <article>
        <header className="pt-32 md:pt-40">
          <div className="container-narrow">
            <Reveal>
              <Breadcrumb
                items={[
                  { label: "Thought Leadership", href: "/thought-leadership" },
                  { label: post.title },
                ]}
              />
            </Reveal>
            <Reveal delay={0.05}>
              <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.12em] text-muted">
                {post.category && <span className="text-accent">{post.category}</span>}
                {formatDate(post.date) && <span>{formatDate(post.date)}</span>}
                {post.readingTime && <span>{post.readingTime} min read</span>}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-5 text-[length:var(--text-h1)] font-medium leading-[1.05] tracking-[-0.03em] text-ink">
                {post.title}
              </h1>
            </Reveal>
            {post.author && (
              <Reveal delay={0.16}>
                <p className="mt-6 text-sm text-muted">By {post.author}</p>
              </Reveal>
            )}
          </div>

          {post.heroImage && (
            <Reveal delay={0.2}>
              <div className="container-wide mt-12">
                <ParallaxImage
                  src={post.heroImage}
                  alt={post.title}
                  priority
                  className="aspect-[16/8] rounded-3xl border border-line bg-surface"
                />
              </div>
            </Reveal>
          )}
        </header>

        <div className="container-narrow py-16 md:py-20">
          <div
            className="prose"
            dangerouslySetInnerHTML={{ __html: post.bodyHtml }}
          />
        </div>
      </article>

      {related.length > 0 && (
        <section className="section border-t border-line">
          <div className="container-wide">
            <Reveal>
              <span className="eyebrow">More perspectives</span>
              <h2 className="mt-5 text-[length:var(--text-h2)] font-medium tracking-tight text-ink">
                Keep reading.
              </h2>
            </Reveal>
            <Stagger className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <StaggerItem key={p.slug} className="h-full">
                  <PostCard post={p} base="/thought-leadership" />
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      <CTASection />
    </>
  );
}
