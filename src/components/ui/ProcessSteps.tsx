import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export interface ProcessStep {
  title: string;
  description?: string;
}

/** Numbered editorial process list with a connecting hairline. */
export default function ProcessSteps({ steps }: { steps: ProcessStep[] }) {
  return (
    <Stagger className="grid gap-px overflow-hidden rounded-[4px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <StaggerItem
          key={i}
          className="flex flex-col bg-canvas p-7 transition-colors hover:bg-surface"
        >
          <span className="font-mono text-sm text-accent">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-6 text-lg font-medium tracking-tight text-ink">
            {step.title}
          </h3>
          {step.description && (
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {step.description}
            </p>
          )}
        </StaggerItem>
      ))}
    </Stagger>
  );
}
