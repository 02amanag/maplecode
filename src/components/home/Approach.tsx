import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { BranchGlyph } from "@/components/brand/BranchRail";

/**
 * The three supports of the positioning in docs/BRAND-UI-REVAMP.md §4.
 * Replaces the inherited problem-triptych, which was the previous site's
 * argument rather than Maplecode's. These are three claims, not a sequence —
 * so no numbering.
 */
const supports = [
  {
    title: "Small senior teams, no pyramid",
    body:
      "The people who scope the work write the code. There is no bench behind us, which means there is nobody to staff onto your project to fill a seat, and no junior layer learning on your budget.",
  },
  {
    title: "Written to be handed over",
    body:
      "Runbooks, architecture decision records and a local setup that works on the first try are deliverables, not favours. You should be able to end the engagement in a week without breaking anything.",
  },
  {
    title: "AI where it earns its place",
    body:
      "Retrieval, evaluation and agents built as ordinary production systems — with traces, tests and a cost line you can read. Not a delivery methodology sold back to you as a product.",
  },
];

export default function Approach() {
  return (
    <section className="section surface-canvas-2 wash-corners relative">
      <div className="container-wide">
        <Reveal className="max-w-3xl">
          <span className="label">How we work</span>
          <p className="statement mt-8 text-ink">
            Most of what goes wrong on a software engagement goes wrong at the
            handover, long after the invoices stop.
          </p>
          <p className="mt-8 max-w-xl text-ink-soft">
            So we work backwards from it. Everything below exists to make the end
            of the engagement uneventful.
          </p>
        </Reveal>

        <BranchGlyph className="mt-14 opacity-70" />

        <Stagger className="mt-10 grid border-t border-line-strong md:grid-cols-3 md:gap-x-10">
          {supports.map((s) => (
            <StaggerItem key={s.title} className="min-w-0">
              <div className="h-full border-b border-line py-10 md:border-b-0 md:border-r md:pr-10 md:last:border-r-0 md:last:pr-0">
                <h3 className="text-[length:var(--text-h3)] leading-tight">{s.title}</h3>
                <p className="mt-4 text-[0.98rem] leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
