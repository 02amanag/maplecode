import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Badge from "@/components/ui/Badge";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { LinkCard } from "@/components/ui/cards";
import CTASection from "@/components/ui/CTASection";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Insights, news, thought leadership, testimonials and partnerships from Maplecode.",
  alternates: { canonical: "/resources" },
};

const resources = [
  { title: "Blog", href: "/blog", description: "Engineering notes, AI deep-dives and industry perspectives." },
  { title: "News", href: "/news", description: "Press, announcements and recognition." },
  { title: "Thought Leadership", href: "/thought-leadership", description: "Perspectives on AI, modernization and enterprise software." },
  { title: "Testimonials", href: "/testimonials", description: "What clients say after shipping with us." },
  { title: "Partnerships", href: "/partnership", description: "Our technology alliances and certifications." },
  { title: "Case Studies", href: "/case-study", description: "Products and platforms we've shipped." },
];

export default function ResourcesPage() {
  return (
    <>
      <section className="pt-32 pb-12 md:pt-40">
        <div className="container-wide">
          <Reveal>
            <Breadcrumb items={[{ label: "Resources" }]} />
          </Reveal>
          <Reveal delay={0.05} className="mt-8">
            <Badge>Resources</Badge>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 max-w-3xl text-[length:var(--text-h1)] font-medium leading-[1.02] tracking-[-0.03em] text-ink">
              Everything worth reading, in one place.
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-wide">
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map((r) => (
              <StaggerItem key={r.href} className="h-full">
                <LinkCard href={r.href} title={r.title} description={r.description} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTASection />
    </>
  );
}
