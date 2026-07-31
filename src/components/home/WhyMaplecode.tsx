import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { IconClock, IconSwap, IconSparkles } from "@/components/ui/ServiceIcons";

const differentiators = [
  {
    Icon: IconClock,
    title: "No 3-month ramp-up",
    body: "Most teams lose months to context transfer and onboarding. Our pre-trained AI pods deploy production-ready engineers in days.",
  },
  {
    Icon: IconSwap,
    title: "No vendor-switching tax",
    body: "Every new partner relearns your systems and workflows. Our embedded model keeps continuity, accountability and zero knowledge gaps.",
  },
  {
    Icon: IconSparkles,
    title: "AI that's operationalized",
    body: "Everyone wants AI; few can run it. We bring governed frameworks that scale cleanly from proof-of-concept to production.",
  },
];

export default function WhyMaplecode() {
  return (
    <section className="section bg-paper-2">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Why teams choose Maplecode"
          index="02"
          title={
            <>
              Enterprise software shouldn&rsquo;t need a{" "}
              <span className="text-gradient-brand">3-month warm-up.</span>
            </>
          }
          className="max-w-2xl"
        />
        <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {differentiators.map((d, i) => (
            <StaggerItem key={d.title} className="h-full">
              <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-8 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_24px_50px_-24px_rgba(51,123,255,0.35)]">
                <span className="pointer-events-none absolute -right-2 -top-4 font-heading text-[7rem] font-semibold leading-none text-accent/[0.07]">
                  {i + 1}
                </span>
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent-soft ring-1 ring-accent/15">
                  <d.Icon className="h-6 w-6" />
                </span>
                <h3 className="relative mt-6 text-xl font-medium leading-snug tracking-tight text-ink">
                  {d.title}
                </h3>
                <p className="relative mt-3 leading-relaxed text-ink-soft">{d.body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
