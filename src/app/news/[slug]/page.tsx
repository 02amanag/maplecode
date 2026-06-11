import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Reveal from "@/components/motion/Reveal";
import CTASection from "@/components/ui/CTASection";
import { getAllNewsSlugs, getNewsPost } from "@/lib/content";
import { formatDate } from "@/lib/format";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllNewsSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getNewsPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/news/${slug}` },
  };
}

export default async function NewsArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getNewsPost(slug);
  if (!post) notFound();

  return (
    <>
      <article>
        <header className="pt-32 md:pt-40">
          <div className="container-narrow">
            <Reveal>
              <Breadcrumb items={[{ label: "News", href: "/news" }, { label: post.title }]} />
            </Reveal>
            <Reveal delay={0.05}>
              <div className="mt-8 font-mono text-xs uppercase tracking-[0.12em] text-muted">
                {formatDate(post.date) || "Press"}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-5 text-[length:var(--text-h1)] font-medium leading-[1.05] tracking-[-0.03em] text-ink">
                {post.title}
              </h1>
            </Reveal>
          </div>

          {post.heroImage && (
            <Reveal delay={0.2}>
              <div className="container-wide mt-12">
                <div className="relative aspect-[16/8] overflow-hidden rounded-3xl border border-line bg-surface">
                  <Image src={post.heroImage} alt={post.title} fill priority sizes="100vw" className="object-cover" />
                </div>
              </div>
            </Reveal>
          )}
        </header>

        <div className="container-narrow py-16 md:py-20">
          <div className="prose" dangerouslySetInnerHTML={{ __html: post.bodyHtml }} />
        </div>
      </article>

      <CTASection />
    </>
  );
}
