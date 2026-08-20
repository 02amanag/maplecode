import { cn } from "@/lib/utils";

/**
 * The brand signature. An accent hairline that runs and branches — maple leaf
 * venation read one way, a git commit graph read the other. Contract and rules
 * for where it may appear: docs/BRAND-UI-REVAMP.md §2.3.
 *
 * The `labelled` variant is the hero's: branch names, short hashes, tick marks
 * and a pulse travelling down the spine. It reads as an engagement in commit
 * form — branch, work, merge, hand over. That is the whole motion budget for
 * the page; nothing else on it moves.
 *
 * Geometry is hardcoded and deterministic. Never randomise it, and never
 * generate the hashes: the rail has to be the same mark on every render.
 */

type Branch = { d: string; len: number; delay: number };
type Node = { cx: number; cy: number; r: number; delay: number; hollow?: boolean };
type Label = { x: number; y: number; text: string; hash?: string; anchor?: "start" | "end" };

const SPINE: Branch = { d: "M64 20 V690", len: 680, delay: 0 };

const BRANCHES: Branch[] = [
  { d: "M64 118 C112 118 140 96 196 72", len: 150, delay: 0.35 },
  { d: "M64 262 C120 262 148 244 210 218", len: 165, delay: 0.5 },
  { d: "M64 262 C40 262 26 280 14 302", len: 68, delay: 0.62 },
  { d: "M64 412 C118 412 146 392 198 362", len: 150, delay: 0.72 },
  { d: "M152 388 C172 402 182 424 188 448", len: 78, delay: 0.86 },
  { d: "M64 536 C112 536 140 518 202 494", len: 160, delay: 0.94 },
  // the branch that comes home — what makes it read as a graph, not a plant
  { d: "M64 572 C106 594 120 630 98 664 C88 680 76 686 64 690", len: 172, delay: 1.06 },
];

const NODES: Node[] = [
  { cx: 64, cy: 118, r: 3.5, delay: 0.55 },
  { cx: 196, cy: 72, r: 2.5, delay: 0.8, hollow: true },
  { cx: 64, cy: 262, r: 3.5, delay: 0.7 },
  { cx: 210, cy: 218, r: 2.5, delay: 0.95, hollow: true },
  { cx: 14, cy: 302, r: 2.5, delay: 0.95, hollow: true },
  { cx: 64, cy: 412, r: 3.5, delay: 0.92 },
  { cx: 198, cy: 362, r: 2.5, delay: 1.12, hollow: true },
  { cx: 188, cy: 448, r: 2.5, delay: 1.22, hollow: true },
  { cx: 64, cy: 536, r: 3.5, delay: 1.14 },
  { cx: 202, cy: 494, r: 2.5, delay: 1.32, hollow: true },
  { cx: 64, cy: 690, r: 4.5, delay: 1.5 },
];

const LABELS: Label[] = [
  { x: 206, y: 68, text: "discovery", hash: "a3f9c1" },
  { x: 220, y: 214, text: "feat/retrieval", hash: "7b2e04" },
  { x: 208, y: 358, text: "fix/latency", hash: "1c88af" },
  { x: 198, y: 444, text: "eval-harness", hash: "5d40b7" },
  { x: 212, y: 490, text: "release/1.4", hash: "e91a26" },
  { x: 80, y: 686, text: "handover", hash: "merged" },
];

export default function BranchRail({
  className,
  animated = true,
  labelled = false,
}: {
  className?: string;
  animated?: boolean;
  /** Hero variant: tick marks, branch names, hashes and the travelling pulse. */
  labelled?: boolean;
}) {
  const lineClass = animated ? "branch-line" : "branch-line-static";
  return (
    <svg
      viewBox={labelled ? "0 0 330 730" : "0 0 232 730"}
      fill="none"
      aria-hidden
      focusable="false"
      className={cn("h-full w-full", className)}
      preserveAspectRatio="xMidYMid meet"
    >
      {/* a measured axis, not decoration */}
      {labelled &&
        Array.from({ length: 15 }, (_, i) => 20 + i * 48).map((y) => (
          <line key={y} x1={55} y1={y} x2={61} y2={y} className="branch-tick" />
        ))}

      <path
        d={SPINE.d}
        className={lineClass}
        style={animated ? ({ "--len": SPINE.len, "--delay": "0s" } as React.CSSProperties) : undefined}
        strokeWidth={1.25}
      />

      {/* the pulse: a short dash travelling the length of the spine */}
      {labelled && animated && <path d={SPINE.d} className="rail-pulse" />}

      {BRANCHES.map((b) => (
        <path
          key={b.d}
          d={b.d}
          className={lineClass}
          style={
            animated ? ({ "--len": b.len, "--delay": `${b.delay}s` } as React.CSSProperties) : undefined
          }
        />
      ))}

      {NODES.map((n) => (
        <circle
          key={`${n.cx}-${n.cy}`}
          cx={n.cx}
          cy={n.cy}
          r={n.r}
          className={cn(
            animated ? "branch-node" : "fill-accent-ink",
            n.hollow && "branch-node-hollow"
          )}
          style={animated ? ({ "--delay": `${n.delay}s` } as React.CSSProperties) : undefined}
        />
      ))}

      {labelled &&
        LABELS.map((l, i) => (
          <g
            key={l.text}
            className={animated ? "branch-label" : undefined}
            style={animated ? ({ "--delay": `${1 + i * 0.09}s` } as React.CSSProperties) : undefined}
          >
            <text x={l.x} y={l.y} textAnchor={l.anchor ?? "start"} className="rail-name">
              {l.text}
            </text>
            {l.hash && (
              <text x={l.x} y={l.y + 14} textAnchor={l.anchor ?? "start"} className="rail-hash">
                {l.hash}
              </text>
            )}
          </g>
        ))}
    </svg>
  );
}

/**
 * Section seam. Sits where one ground meets another, in place of a plain rule.
 * Small enough to read as punctuation, not as art.
 */
export function BranchGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 96 20"
      fill="none"
      aria-hidden
      focusable="false"
      className={cn("h-5 w-24", className)}
    >
      <path d="M0 10 H40" className="branch-line-static" />
      <path d="M40 10 C52 10 56 4 66 2" className="branch-line-static" />
      <path d="M40 10 C52 10 56 16 66 18" className="branch-line-static" />
      <path d="M66 2 H96" className="branch-line-static" />
      <circle cx="40" cy="10" r="2.5" className="fill-accent-ink" />
      <circle cx="66" cy="18" r="2" className="branch-node-hollow" />
    </svg>
  );
}

/**
 * A single node on a vertical step rail. `ProcessSteps` and the branch-rail
 * section archetype stack these; the connecting line is a 1px border on the
 * list item, so the rail stays responsive without measuring anything.
 */
export function BranchNode({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "block h-2.5 w-2.5 shrink-0 rounded-full border border-accent bg-canvas",
        className
      )}
    />
  );
}
