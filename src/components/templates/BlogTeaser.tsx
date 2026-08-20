import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { formatDate } from "@/lib/format";
import type { BlogIndexEntry } from "@/types/content";

/**
 * Writing teaser. Deliberately typographic — no hero thumbnails. The generated
 * blog art is a hairline drawing, and shrinking it into a card thumbnail turns
 * it into grey mush (docs/BRAND-UI-REVAMP.md §2.4, `quilt`).
 */
export default function BlogTeaser({
  posts,
  heading = "From the writing",
  lead,
}: {
  posts: BlogIndexEntry[];
  heading?: string;
  lead?: string;
}) {
  if (posts.length < 3) return null;
  const [lead_post, ...rest] = posts.slice(0, 4);

  return (
    <section className="section wash-right border-t border-line">
      <div className="container-wide">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl">
            <span className="label">Writing</span>
            <h2 className="mt-6 text-[length:var(--text-h2)]">{heading}</h2>
            {lead && <p className="mt-5 max-w-xl text-ink-soft">{lead}</p>}
          </Reveal>
          <Reveal>
            <Link
              href="/blog"
              className="link-underline font-mono text-[0.8rem] uppercase tracking-[0.14em] text-ink"
            >
              All writing
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          {/* the most recent post, given room */}
          <Reveal>
            <Link href={`/blog/${lead_post.slug}`} className="group block border-t border-ink pt-6">
              <div className="flex items-center gap-4 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-muted">
                {lead_post.category && (
                  <span className="text-accent-ink">{lead_post.category}</span>
                )}
                <span>{formatDate(lead_post.date)}</span>
                {lead_post.readingTime && <span>{lead_post.readingTime} min</span>}
              </div>
              <h3 className="mt-5 font-display text-[length:var(--text-h3)] leading-tight text-ink">
                <span className="link-underline">{lead_post.title}</span>
              </h3>
              {lead_post.description && (
                <p className="mt-4 max-w-xl leading-relaxed text-ink-soft">
                  {lead_post.description}
                </p>
              )}
            </Link>
          </Reveal>

          {/* the next three, as an index */}
          <Stagger className="border-t border-line">
            {rest.map((post) => (
              <StaggerItem key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block border-b border-line py-5"
                >
                  <div className="flex items-center gap-4 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted">
                    {post.category && <span className="text-accent-ink">{post.category}</span>}
                    <span>{formatDate(post.date)}</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-[1.15rem] leading-snug text-ink">
                    <span className="link-underline">{post.title}</span>
                  </h3>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
