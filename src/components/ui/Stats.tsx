import StatCounter from "./StatCounter";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { cn } from "@/lib/utils";

export interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
}

/** Row of animated metrics. */
export default function StatsRow({
  stats,
  invert = false,
  className,
}: {
  stats: Stat[];
  invert?: boolean;
  className?: string;
}) {
  return (
    <Stagger
      className={cn(
        "grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4",
        className
      )}
    >
      {stats.map((s, i) => (
        <StaggerItem key={i} className={cn("border-l pl-5", invert ? "border-canvas/15" : "border-line")}>
          <div
            className={cn(
              "font-display text-[length:var(--text-h1)] font-medium leading-none tracking-tight",
              invert ? "text-canvas" : "text-ink"
            )}
          >
            <StatCounter
              value={s.value}
              prefix={s.prefix}
              suffix={s.suffix}
              decimals={s.decimals}
            />
          </div>
          <p
            className={cn(
              "mt-3 font-mono text-xs uppercase tracking-[0.14em]",
              invert ? "text-canvas/55" : "text-muted"
            )}
          >
            {s.label}
          </p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
