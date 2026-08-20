import { Button } from "./Button";
import Reveal from "@/components/motion/Reveal";
import { BranchGlyph } from "@/components/brand/BranchRail";

export type CTAVariant = "default" | "service" | "casestudy" | "blog";

interface CTASectionProps {
  title?: string;
  intro?: string;
  buttonText?: string;
  buttonHref?: string;
  eyebrow?: string;
  variant?: CTAVariant;
}

const copy: Record<CTAVariant, { eyebrow: string; title: string; intro: string; button: string }> = {
  default: {
    eyebrow: "Start here",
    title: "Tell us what you are trying to ship.",
    intro:
      "One call, no deck. Describe the system and the deadline, and we will tell you what we would do first — including when the answer is that you do not need us.",
    button: "Start a conversation",
  },
  service: {
    eyebrow: "Scoping call",
    title: "Bring us the part that is stuck.",
    intro:
      "Send the constraint you are working around and we will come back with an approach, a rough shape of the work, and what it would take to hand it over.",
    button: "Start a conversation",
  },
  casestudy: {
    eyebrow: "Similar problem?",
    title: "Most of this work starts the same way.",
    intro:
      "Someone inherits a system nobody documented and needs it to do something new. If that sounds familiar, start here.",
    button: "Start a conversation",
  },
  blog: {
    eyebrow: "Work with us",
    title: "We write about what we build.",
    intro:
      "If a piece here matched a problem you are having, the fastest next step is a call about your version of it.",
    button: "Start a conversation",
  },
};

/** The inverted anchor at the foot of every page. Full-bleed, not a card. */
export default function CTASection({
  title,
  intro,
  buttonText,
  buttonHref = "/contact",
  eyebrow,
  variant = "default",
}: CTASectionProps) {
  const c = copy[variant];

  return (
    <section className="section surface-dark-deep on-dark wash-dark">
      <div className="container-wide">
        <Reveal className="max-w-3xl">
          <BranchGlyph className="mb-10 opacity-70" />
          <span className="label">{eyebrow ?? c.eyebrow}</span>
          <h2 className="mt-7 text-[length:var(--text-h1)]">{title ?? c.title}</h2>
          <p className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-canvas/70">
            {intro ?? c.intro}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href={buttonHref} size="lg" arrow>
              {buttonText ?? c.button}
            </Button>
            <Button href="/services" variant="light" size="lg">
              What we do
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
