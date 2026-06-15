import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { ArrowRight } from "@/components/ui/icons";
import { formatDate } from "@/lib/format";
import type { BlogIndexEntry } from "@/types/content";

const ReadMore = ({ light = false }: { light?: boolean }) => (
  <span
    className={`inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] ${
      light ? "text-paper" : "text-ink"
    }`}
  >
    Read more
    <span className="grid h-6 w-6 place-items-center rounded-full bg-accent text-white">
      <ArrowRight className="h-3.5 w-3.5" />
    </span>
  </span>
);

export default function BlogTeaser({
  posts,
  heading = "From the Mapelcode Engineering Lab",
  lead,
}: {
  posts: BlogIndexEntry[];
  heading?: string;
  lead?: string;
}) {
  if (posts.length < 3) return null;
  const [featured, ...grid] = posts.slice(0, 5);

  return (
    <section className="section bg-paper-2">
      <div className="container-wide">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-[length:var(--text-h2)] font-medium tracking-tight text-ink">
            {heading}
          </h2>
          {lead && <p className="mt-4 leading-relaxed text-ink-soft">{lead}</p>}
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          {/* featured (dark) */}
          <Reveal>
            <Link
              href={`/blog/${featured.slug}`}
              className="section-dark group flex h-full flex-col justify-between rounded-2xl p-8"
            >
              <div>
                {featured.category && (
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-accent-2">
                    {featured.category}
                  </span>
                )}
                <span className="mt-6 block font-heading text-5xl leading-none text-paper/20">&ldquo;</span>
                <h3 className="mt-4 font-heading text-2xl font-medium leading-snug tracking-tight text-paper">
                  {featured.title}
                </h3>
                {featured.description && (
                  <p className="mt-3 text-sm leading-relaxed text-paper/65 line-clamp-3">
                    {featured.description}
                  </p>
                )}
              </div>
              <div className="mt-8 border-t border-paper/15 pt-5">
                <ReadMore light />
              </div>
            </Link>
          </Reveal>

          {/* 2x2 grid */}
          <Stagger className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {grid.map((post) => (
              <StaggerItem key={post.slug} className="h-full">
                <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col bg-surface p-6 transition-colors hover:bg-paper">
                  {post.category && (
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-accent">
                      {post.category}
                    </span>
                  )}
                  <h3 className="mt-3 font-heading text-lg font-medium leading-snug tracking-tight text-ink transition-colors group-hover:text-accent">
                    {post.title}
                  </h3>
                  {post.description && (
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft line-clamp-2">
                      {post.description}
                    </p>
                  )}
                  <div className="mt-5 flex items-center justify-between">
                    <span className="font-mono text-xs text-muted">{formatDate(post.date)}</span>
                    <ReadMore />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
