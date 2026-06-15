import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Badge from "@/components/ui/Badge";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import PostCard from "@/components/blog/PostCard";
import CTASection from "@/components/ui/CTASection";
import { getNewsIndex } from "@/lib/content";

export const metadata: Metadata = {
  title: "News",
  description: "Press, announcements and recognition from Mapelcode.",
  alternates: { canonical: "/news" },
};

export default function NewsPage() {
  const posts = getNewsIndex();
  return (
    <>
      <section className="pt-32 pb-12 md:pt-40">
        <div className="container-wide">
          <Reveal>
            <Breadcrumb items={[{ label: "News" }]} />
          </Reveal>
          <Reveal delay={0.05} className="mt-8">
            <Badge>Newsroom</Badge>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 max-w-3xl text-[length:var(--text-h1)] font-medium leading-[1.02] tracking-[-0.03em] text-ink">
              Announcements &amp; recognition.
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-wide">
          {posts.length ? (
            <Stagger className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <StaggerItem key={post.slug} className="h-full">
                  <PostCard post={post} base="/news" />
                </StaggerItem>
              ))}
            </Stagger>
          ) : (
            <p className="text-ink-soft">No news items yet.</p>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
