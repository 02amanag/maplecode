import Link from "next/link";
import Image from "next/image";
import { footerNavigation } from "@/data/navigation";
import { socialIcons } from "@/components/ui/icons";
import { BranchGlyph } from "@/components/brand/BranchRail";

const columns = [
  { title: "Practices", links: footerNavigation.services },
  { title: "Technologies", links: footerNavigation.technologies },
  { title: "Company", links: footerNavigation.company },
].filter((c) => c.links.length > 0);

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="surface-dark-deep on-dark wash-dark relative overflow-hidden">
      <div className="container-wide relative z-10 py-20 lg:py-28">
        {/* top: wordmark + nav */}
        <div className="grid gap-14 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Link href="/" className="inline-flex items-center" aria-label="Maple Code home">
              <Image
                src="/logo.png"
                alt="Maple Code"
                width={725}
                height={381}
                className="h-12 w-auto"
              />
            </Link>
            <p className="mt-6 max-w-sm leading-relaxed text-canvas/60">
              A small senior engineering team. We build systems, modernize the ones
              you already run, and hand them over documented.
            </p>
            {footerNavigation.social.length > 0 && (
            <div className="mt-8 flex gap-3">
              {footerNavigation.social.map((s) => {
                const Icon = socialIcons[s.icon];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid h-10 w-10 place-items-center rounded-[3px] border border-canvas/15 text-canvas/70 transition-colors hover:border-canvas hover:text-canvas"
                  >
                    {Icon && <Icon className="h-4 w-4" />}
                  </a>
                );
              })}
            </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="mb-4 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-canvas/40">
                  {col.title}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-canvas/70 transition-colors hover:text-canvas"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* offices */}
        {footerNavigation.offices.length > 0 && (
        <div className="mt-16 grid gap-8 border-t border-canvas/10 pt-12 sm:grid-cols-2 lg:grid-cols-3">
          {footerNavigation.offices.map((office) => (
            <div key={office.city}>
              <p className="font-display font-medium text-canvas">{office.city}</p>
              <p className="mt-2 text-sm leading-relaxed text-canvas/55">{office.address}</p>
              {office.phone && (
                <a
                  href={`tel:${office.phone.replace(/[^+\d]/g, "")}`}
                  className="mt-2 inline-block font-mono text-xs text-canvas/70 hover:text-canvas"
                >
                  {office.phone}
                </a>
              )}
            </div>
          ))}
        </div>
        )}

        {/* the rail terminates here */}
        <BranchGlyph className="mt-16 opacity-60" />

        {/* bottom row */}
        <div className="mt-8 flex flex-col gap-4 border-t border-canvas/10 pt-8 text-sm text-canvas/50 md:flex-row md:items-center md:justify-between">
          <p>&copy; {year} Maplecode. All rights reserved.</p>
          {footerNavigation.legal.length > 0 && (
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {footerNavigation.legal.map((link) => (
                <Link key={link.href} href={link.href} className="transition-colors hover:text-canvas">
                  {link.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

    </footer>
  );
}
