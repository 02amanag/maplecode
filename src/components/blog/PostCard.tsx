import Link from "next/link";
import Image from "next/image";
import { formatDate } from "@/lib/format";
import type { BlogIndexEntry } from "@/types/content";

/**
 * Index card for a post. Typographic first: the generated art is a hairline
 * drawing on canvas, so it sits behind the type as a plate rather than being
 * cropped like a photograph.
 */
export default function PostCard({
  post,
  base = "/blog",
}: {
  post: BlogIndexEntry;
  base?: string;
}) {
  const date = formatDate(post.date);
  return (
    <Link href={`${base}/${post.slug}`} className="group flex h-full flex-col">
      <div className="relative aspect-16/10 overflow-hidden rounded-[3px] border border-line bg-surface transition-colors duration-300 group-hover:border-line-strong">
        {post.heroImage ? (
          <Image
            src={post.heroImage}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        ) : (
          <span className="absolute inset-0 grid place-items-center p-6 text-center font-display text-lg text-muted">
            {post.title}
          </span>
        )}
      </div>

      <div className="mt-5 flex items-center gap-4 font-mono text-[0.7rem] uppercase tracking-[0.14em]">
        {post.category && <span className="text-accent-ink">{post.category}</span>}
        {date && <span className="text-muted">{date}</span>}
        {post.readingTime && <span className="text-muted">{post.readingTime} min</span>}
      </div>

      <h3 className="mt-3 font-display text-[1.2rem] leading-snug text-ink">
        <span className="link-underline">{post.title}</span>
      </h3>

      {post.description && (
        <p className="mt-2.5 line-clamp-2 flex-1 text-[0.95rem] leading-relaxed text-ink-soft">
          {post.description}
        </p>
      )}
    </Link>
  );
}
