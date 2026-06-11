import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Button } from "@/components/ui/Button";
import { IconTrendDown, IconTrendUp, IconRocket } from "@/components/ui/ServiceIcons";

const metrics = [
  {
    value: "92%",
    title: "Release Confidence",
    body: "A confidence score from test coverage, code quality signals and dependency stability — before deployment.",
  },
  {
    value: "Low",
    title: "Deployment Risk",
    body: "Risk classification based on infrastructure health, change velocity, rollback coverage and release readiness.",
  },
  {
    value: "Ship",
    title: "Release Recommendation",
    body: "A clear go / no-go recommendation backed by engineering intelligence, not gut feel.",
  },
];

const pills = [
  { Icon: IconTrendDown, label: "Reduce deployment risk" },
  { Icon: IconTrendUp, label: "Improve release confidence" },
  { Icon: IconRocket, label: "Accelerate enterprise delivery" },
];

export default function Governance() {
  return (
    <section className="bg-ink-glow grain relative overflow-hidden">
      <div className="container-wide relative z-10 py-24 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          {/* left: statement */}
          <div>
            <Reveal>
              <span className="eyebrow text-paper/60">Release governance</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-7 text-[length:var(--text-h1)] font-medium leading-[1.04] tracking-tight text-paper">
                We don&rsquo;t just deploy software.{" "}
                <span className="text-gradient-brand">We govern how it releases.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-7 max-w-md text-lg leading-relaxed text-paper/65">
                Every engagement generates release intelligence that moves decision-makers
                from developer updates to data-backed go/no-go calls.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="mt-9">
                <Button href="/engagement-models" variant="light" size="lg" arrow>
                  See how governance works
                </Button>
              </div>
            </Reveal>
            <Stagger className="mt-12 grid grid-cols-3 gap-3">
              {pills.map((p) => (
                <StaggerItem key={p.label}>
                  <div className="flex h-full flex-col gap-3 rounded-xl border border-paper/10 bg-white/[0.03] p-4">
                    <p.Icon className="h-6 w-6" />
                    <span className="text-xs leading-snug text-paper/70">{p.label}</span>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          {/* right: metric rows */}
          <Stagger className="flex flex-col justify-center gap-5">
            {metrics.map((m) => (
              <StaggerItem key={m.title}>
                <div className="flex items-start gap-5 rounded-2xl border border-paper/10 bg-white/[0.03] p-5">
                  <div className="bg-brand-gradient grid h-20 w-20 shrink-0 place-items-center rounded-xl font-heading text-2xl font-medium text-white">
                    {m.value}
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-medium text-paper">{m.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-paper/60">{m.body}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
