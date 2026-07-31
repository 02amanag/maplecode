import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import TestimonialCard from "@/components/ui/TestimonialCard";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { testimonials } from "@/data/testimonials";

export default function ClientVoices() {
  const featured = testimonials.slice(0, 6);
  if (featured.length === 0) return null;
  return (
    <section className="section">
      <div className="container-wide">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Client voices"
            index="05"
            title={
              <>
                Trusted by founders and teams{" "}
                <span className="text-gradient-brand">worldwide.</span>
              </>
            }
            className="max-w-2xl"
          />
          <Link href="/testimonials" className="link-underline self-start font-mono text-sm text-ink md:self-end">
            All testimonials
          </Link>
        </div>
        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((t) => (
            <StaggerItem key={t.name + t.company} className="h-full">
              <TestimonialCard t={t} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
