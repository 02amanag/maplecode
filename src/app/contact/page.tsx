import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Badge from "@/components/ui/Badge";
import Reveal from "@/components/motion/Reveal";
import ContactForm from "@/components/contact/ContactForm";
import { footerNavigation } from "@/data/navigation";
import { socialIcons } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to Maplecode. Describe the system and the deadline, and we will tell you what we would do first.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="pt-32 pb-24 md:pt-40">
      <div className="container-wide">
        <Reveal>
          <Breadcrumb items={[{ label: "Contact" }]} />
        </Reveal>

        <div className="mt-10 grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          {/* left: pitch + offices */}
          <div>
            <Reveal>
              <Badge>Let&rsquo;s talk</Badge>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-6 text-[length:var(--text-h1)] font-medium leading-[1.02] tracking-[-0.03em] text-ink">
                Start a conversation.
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
                Describe the system and the deadline. We will come back with what we
                would do first — including when the answer is that you do not need us.
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-12 grid gap-8 sm:grid-cols-2">
                {footerNavigation.offices.map((office) => (
                  <div key={office.city}>
                    <p className="font-display font-medium text-ink">{office.city}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{office.address}</p>
                    {office.phone && (
                      <a
                        href={`tel:${office.phone.replace(/[^+\d]/g, "")}`}
                        className="mt-2 inline-block font-mono text-xs text-muted hover:text-ink"
                      >
                        {office.phone}
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 flex gap-3">
                {footerNavigation.social.map((s) => {
                  const Icon = socialIcons[s.icon];
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-ink-soft transition-colors hover:border-ink hover:text-ink"
                    >
                      {Icon && <Icon className="h-4 w-4" />}
                    </a>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* right: form */}
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
