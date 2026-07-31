import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Badge from "@/components/ui/Badge";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import TestimonialCard from "@/components/ui/TestimonialCard";
import { Star } from "@/components/ui/icons";
import CTASection from "@/components/ui/CTASection";
import { testimonials } from "@/data/testimonials";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "What clients say about working with Maplecode — reviews across AI, cloud, mobile, web and design engagements.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  const [featured, ...rest] = testimonials;

  return (
    <>
      <section className="bg-mesh pt-32 pb-12 md:pt-40">
        <div className="container-wide">
          <Reveal>
            <Breadcrumb items={[{ label: "Testimonials" }]} />
          </Reveal>
          <Reveal delay={0.05} className="mt-8">
            <Badge accent>Client voices</Badge>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 max-w-3xl text-[length:var(--text-h1)] font-medium leading-[1.02] tracking-[-0.03em] text-ink">
              Trusted by founders and teams worldwide.
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
              Real words from the people we&rsquo;ve shipped with — across AI, cloud,
              mobile, web and design.
            </p>
          </Reveal>
        </div>
      </section>

      {/* featured */}
      {featured && (
      <section className="pb-12">
        <div className="container-wide">
          <Reveal>
            <figure
              className="relative overflow-hidden rounded-3xl border border-line p-8 md:p-14"
              style={{
                background:
                  "linear-gradient(91deg, rgba(238,244,255,0.85) 18%, rgba(253,248,233,0.7) 150%)",
              }}
            >
              <div className="max-w-3xl">
                <div className="flex gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-5 w-5" />
                  ))}
                </div>
                <blockquote className="mt-6 text-2xl font-light leading-relaxed tracking-tight text-ink md:text-[1.7rem]">
                  &ldquo;{featured.project ? `${featured.project}. ` : ""}
                  {featured.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-3">
                  {featured.avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={featured.avatar}
                      alt={featured.name}
                      className="h-12 w-12 rounded-full border-2 border-white object-cover"
                    />
                  ) : (
                    <span className="bg-brand-gradient grid h-12 w-12 place-items-center rounded-full text-sm font-semibold text-white">
                      {featured.name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("")}
                    </span>
                  )}
                  <div>
                    <div className="font-heading font-medium text-ink">{featured.name}</div>
                    {featured.role && <div className="text-sm text-muted">{featured.role}</div>}
                  </div>
                </figcaption>
              </div>
            </figure>
          </Reveal>
        </div>
      </section>
      )}

      {/* grid */}
      {rest.length > 0 && (
      <section className="pb-24">
        <div className="container-wide">
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((t) => (
              <StaggerItem key={t.name + t.company} className="h-full">
                <TestimonialCard t={t} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      )}

      {testimonials.length === 0 && (
        <section className="pb-24">
          <div className="container-wide">
            <Reveal>
              <p className="max-w-2xl text-lg leading-relaxed text-ink-soft">
                We&rsquo;re collecting references from current engagements and will publish
                them here once clients have signed off on their quotes.
              </p>
            </Reveal>
          </div>
        </section>
      )}

      <CTASection />
    </>
  );
}
