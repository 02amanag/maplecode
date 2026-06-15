import { Button } from "./Button";
import Reveal from "@/components/motion/Reveal";

export type CTAVariant = "default" | "service" | "casestudy" | "testimonial" | "blog";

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
    title: "Let's build what's next.",
    intro: "Tell us where you are and where you want to be. We'll bring the engineering, the AI, and the governance to get you there.",
    button: "Talk to an expert",
  },
  service: {
    eyebrow: "Free consultation",
    title: "Ready to start your project?",
    intro: "Get a free technical discovery call. We'll map the right team, stack, and timeline to match your goals — no obligation.",
    button: "Book a free call",
  },
  casestudy: {
    eyebrow: "Your project next",
    title: "Let's build something like this.",
    intro: "Share your challenge and we'll put together the right team, stack, and approach — just like we did for these clients.",
    button: "Start a conversation",
  },
  testimonial: {
    eyebrow: "600+ happy clients",
    title: "Ready to join them?",
    intro: "From early-stage startups to enterprise teams worldwide — see why 600+ clients trust Mapelcode to ship what matters.",
    button: "Start your project",
  },
  blog: {
    eyebrow: "Work with us",
    title: "Insights into action.",
    intro: "We don't just write about engineering — we build it. Tell us your challenge and let's turn this into something real.",
    button: "Talk to an expert",
  },
};

/** Full-width dark CTA band — the inverted contrast moment. */
export default function CTASection({
  title,
  intro,
  buttonText,
  buttonHref = "/contact",
  eyebrow,
  variant = "default",
}: CTASectionProps) {
  const c = copy[variant];
  const resolvedTitle = title ?? c.title;
  const resolvedIntro = intro ?? c.intro;
  const resolvedButton = buttonText ?? c.button;
  const resolvedEyebrow = eyebrow ?? c.eyebrow;

  return (
    <section className="section">
      <div className="container-wide">
        <Reveal className="bg-brand-gradient grain relative overflow-hidden rounded-[28px] px-8 py-16 md:px-16 md:py-24">
          <div className="relative z-10 max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-white/70">{resolvedEyebrow}</span>
            <h2 className="mt-6 text-[length:var(--text-h1)] font-medium leading-[1.02] tracking-tight text-paper">
              {resolvedTitle}
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/70">
              {resolvedIntro}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href={buttonHref} variant="light" size="lg" arrow>
                {resolvedButton}
              </Button>
              <Button href="/case-study" variant="outline" size="lg" className="border-paper/25 text-paper hover:bg-paper hover:text-ink">
                View our work
              </Button>
            </div>
          </div>
          <span className="pointer-events-none absolute -right-6 -bottom-16 select-none font-heading text-[18rem] leading-none text-paper/4 md:text-[26rem]">
            &rarr;
          </span>
        </Reveal>
      </div>
    </section>
  );
}
