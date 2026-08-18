import Link from "next/link";
import { Button } from "@/components/ui/Button";

const quickLinks = [
  { label: "Services", href: "/services" },
  { label: "Technologies", href: "/technologies" },
  { label: "Industries", href: "/industries" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center pt-32 pb-20">
      <div className="container-wide text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Error 404</p>
        <h1 className="mt-6 text-[length:var(--text-display)] font-medium leading-none tracking-[-0.04em] text-ink">
          Lost the thread.
        </h1>
        <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
          The page you&rsquo;re after doesn&rsquo;t exist or has moved. Let&rsquo;s get
          you back on track.
        </p>
        <div className="mt-9 flex justify-center">
          <Button href="/" size="lg" arrow>
            Back home
          </Button>
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2 font-mono text-sm text-muted">
          {quickLinks.map((l) => (
            <Link key={l.href} href={l.href} className="link-underline hover:text-ink">
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
