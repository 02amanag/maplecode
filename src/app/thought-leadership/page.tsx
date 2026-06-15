import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Badge from "@/components/ui/Badge";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import PostCard from "@/components/blog/PostCard";
import CTASection from "@/components/ui/CTASection";
import { getThoughtLeadershipIndex } from "@/lib/content";

export const metadata: Metadata = {
  title: "Thought Leadership",
  description:
    "Perspectives from Mapelcode's leaders and engineers on AI, modernization and the future of enterprise software.",
  alternates: { canonical: "/thought-leadership" },
};

export default function ThoughtLeadershipPage() {
  const posts = getThoughtLeadershipIndex();
  return (
    <>
      <section className="pt-32 pb-12 md:pt-40">
        <div className="container-wide">
          <Reveal>
            <Breadcrumb items={[{ label: "Thought Leadership" }]} />
          </Reveal>
          <Reveal delay={0.05} className="mt-8">
            <Badge>Perspectives</Badge>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 max-w-3xl text-[length:var(--text-h1)] font-medium leading-[1.02] tracking-[-0.03em] text-ink">
              Ideas worth engineering around.
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
              How we think about AI, modernization, security and the discipline of
              shipping enterprise software at scale.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-wide">
          <Stagger className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <StaggerItem key={post.slug} className="h-full">
                <PostCard post={post} base="/thought-leadership" />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTASection />
    </>
  );
}
