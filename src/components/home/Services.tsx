import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import {
  IconAI, IconCloud, IconApp, IconShield, IconChart, IconTransform,
  IconQuality, IconServer,
} from "@/components/ui/ServiceIcons";
import { homeServices, type ServiceIconKey } from "@/data/home";

const icons: Record<ServiceIconKey, (p: { className?: string }) => React.ReactElement> = {
  ai: IconAI, cloud: IconCloud, app: IconApp, security: IconShield,
  data: IconChart, transform: IconTransform, quality: IconQuality, managed: IconServer,
};

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container-wide">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="What we do"
            index="01"
            title={
              <>
                Six practices, and the judgement to say{" "}
                <span className="text-gradient-brand">which one you need.</span>
              </>
            }
            className="max-w-2xl"
          />
          <Link href="/services" className="link-underline self-start font-mono text-sm text-ink md:self-end">
            Every practice
          </Link>
        </div>

        <Stagger className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {homeServices.map((s) => {
            const Icon = icons[s.icon];
            return (
              <StaggerItem key={s.title} className="h-full">
                <Link
                  href={s.href}
                  className="group relative flex h-full flex-col bg-paper p-7 transition-colors duration-300 hover:bg-surface"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent-soft ring-1 ring-accent/15 transition-colors group-hover:bg-accent/10">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 text-lg font-medium leading-snug tracking-tight text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-soft">
                    {s.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-accent">
                    View services
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                  <ArrowUpRight className="absolute right-6 top-7 h-4 w-4 text-muted opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
