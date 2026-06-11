import Link from "next/link";
import Image from "next/image";
import { formatDate } from "@/lib/format";
import { ArrowUpRight } from "@/components/ui/icons";
import type { BlogIndexEntry } from "@/types/content";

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
      {/* image */}
      <div className="relative aspect-16/10 overflow-hidden rounded-2xl border border-line bg-surface">
        {post.heroImage ? (
          <>
            <Image
              src={post.heroImage}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* hover gradient overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </>
        ) : (
          <div className="absolute inset-0 grid place-items-center p-6 text-center font-heading text-muted">
            {post.title}
          </div>
        )}

        {/* reading time badge */}
        {post.readingTime && (
          <span className="absolute top-3 right-3 z-10 rounded-full bg-black/50 px-2.5 py-1 font-mono text-[0.62rem] text-white backdrop-blur-sm">
            {post.readingTime} min read
          </span>
        )}

        {/* arrow affordance on hover */}
        <div className="absolute bottom-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white opacity-0 shadow-md transition-all duration-300 group-hover:-translate-y-0.5 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4 text-ink" />
        </div>
      </div>

      {/* meta */}
      <div className="mt-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.12em]">
        {post.category && (
          <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-accent">
            {post.category}
          </span>
        )}
        {date && <span className="text-muted">{date}</span>}
      </div>

      {/* title */}
      <h3 className="mt-3 flex-1 text-lg font-medium leading-snug tracking-tight text-ink transition-colors group-hover:text-accent">
        {post.title}
      </h3>

      {/* description */}
      {post.description && (
        <p className="mt-2 text-sm leading-relaxed text-ink-soft line-clamp-2">
          {post.description}
        </p>
      )}
    </Link>
  );
}
