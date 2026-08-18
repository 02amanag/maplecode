import Link from "next/link";
import Image from "next/image";
import { footerNavigation } from "@/data/navigation";
import { socialIcons } from "@/components/ui/icons";

const columns = [
  { title: "Practices", links: footerNavigation.services },
  { title: "Technologies", links: footerNavigation.technologies },
  { title: "Company", links: footerNavigation.company },
].filter((c) => c.links.length > 0);

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="section-dark grain relative overflow-hidden">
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
                className="h-12 w-auto brightness-0 invert opacity-90"
              />
            </Link>
            <p className="mt-6 max-w-sm text-paper/60 leading-relaxed">
              AI-native engineering for enterprise transformation. Senior teams,
              documented handover, systems you can run without us.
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
                    className="grid h-10 w-10 place-items-center rounded-full border border-paper/15 text-paper/70 transition-colors hover:border-paper hover:text-paper"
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
                <h4 className="mb-4 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-paper/40">
                  {col.title}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-paper/70 transition-colors hover:text-paper"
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
        <div className="mt-16 grid gap-8 border-t border-paper/10 pt-12 sm:grid-cols-2 lg:grid-cols-3">
          {footerNavigation.offices.map((office) => (
            <div key={office.city}>
              <p className="font-heading font-medium text-paper">{office.city}</p>
              <p className="mt-2 text-sm leading-relaxed text-paper/55">{office.address}</p>
              {office.phone && (
                <a
                  href={`tel:${office.phone.replace(/[^+\d]/g, "")}`}
                  className="mt-2 inline-block font-mono text-xs text-paper/70 hover:text-paper"
                >
                  {office.phone}
                </a>
              )}
            </div>
          ))}
        </div>
        )}

        {/* bottom row */}
        <div className="mt-16 flex flex-col gap-4 border-t border-paper/10 pt-8 text-sm text-paper/50 md:flex-row md:items-center md:justify-between">
          <p>&copy; {year} Maplecode. All rights reserved.</p>
          {footerNavigation.legal.length > 0 && (
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {footerNavigation.legal.map((link) => (
                <Link key={link.href} href={link.href} className="transition-colors hover:text-paper">
                  {link.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* oversized wordmark watermark */}
      <span className="pointer-events-none absolute -bottom-10 left-0 select-none px-4 font-heading text-[22vw] font-semibold leading-none text-paper/3">
        Maplecode
      </span>
    </footer>
  );
}
