"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { navigation, type NavItem } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "@/components/ui/icons";

function MaplecodeLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 158 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Maplecode"
      role="img"
    >
      {/* Maple leaf */}
      <path
        d="M14 1.5L15.8 7.6L20.2 5.4L17.6 12.2L24.8 10.4L17.6 19.6L19.2 25L14 22.4L8.8 25L10.4 19.6L3.2 10.4L10.4 12.2L7.8 5.4L12.2 7.6Z"
        fill="#337bff"
      />
      <line x1="14" y1="22.4" x2="14" y2="30.5" stroke="#337bff" strokeWidth="2.2" strokeLinecap="round" />
      {/* Wordmark */}
      <text
        x="31"
        y="23.5"
        fontFamily="system-ui,-apple-system,'Segoe UI',Helvetica,Arial,sans-serif"
        fontSize="19.5"
        fontWeight="500"
        letterSpacing="-0.4"
        fill="currentColor"
      >
        maplecode
      </text>
    </svg>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const enter = (label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(label);
  };
  const leave = () => {
    timeoutRef.current = setTimeout(() => setActiveMenu(null), 140);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-line bg-paper/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <nav className="container-wide">
          <div className="flex h-18 items-center justify-between lg:h-20">
            <Link href="/" className="flex shrink-0 items-center" aria-label="Maplecode home">
              <MaplecodeLogo className="h-8 w-auto md:h-9" />
            </Link>

            {/* Desktop nav */}
            <div className="hidden items-center gap-0.5 lg:flex">
              {navigation.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => enter(item.label)}
                  onMouseLeave={leave}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-1 rounded-full px-3.5 py-2 text-sm transition-colors",
                      activeMenu === item.label ? "text-ink" : "text-ink-soft hover:text-ink"
                    )}
                  >
                    {item.label}
                    {item.children && (
                      <svg
                        className={cn(
                          "h-3 w-3 transition-transform duration-200",
                          activeMenu === item.label && "rotate-180"
                        )}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </Link>
                  <AnimatePresence>
                    {item.children && activeMenu === item.label && (
                      <MegaMenu item={item} />
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/contact"
                className="hidden items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-ink-soft sm:inline-flex"
              >
                Let&rsquo;s talk
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>

              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="p-2 lg:hidden"
                aria-label="Toggle menu"
              >
                <div className="flex h-4 w-6 flex-col justify-between">
                  <span className={cn("block h-[1.5px] origin-center bg-ink transition-all duration-300", mobileOpen && "translate-y-[7px] rotate-45")} />
                  <span className={cn("block h-[1.5px] bg-ink transition-all duration-300", mobileOpen && "scale-x-0 opacity-0")} />
                  <span className={cn("block h-[1.5px] origin-center bg-ink transition-all duration-300", mobileOpen && "-translate-y-[7px] -rotate-45")} />
                </div>
              </button>
            </div>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && <MobileMenu items={navigation} onClose={() => setMobileOpen(false)} />}
      </AnimatePresence>
    </>
  );
}

function MenuLink({ link }: { link: { label: string; href: string } }) {
  return (
    <Link
      href={link.href}
      className="group/i flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm text-ink-soft transition-colors hover:bg-paper-2 hover:text-ink"
    >
      <span>{link.label}</span>
      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 -translate-x-1 text-accent opacity-0 transition-all duration-200 group-hover/i:translate-x-0 group-hover/i:opacity-100" />
    </Link>
  );
}

function MegaMenu({ item }: { item: NavItem }) {
  const groups = item.children ?? [];
  const single = groups.length === 1;
  const cols = groups.length;
  const width =
    cols >= 4 ? "w-[940px]" : cols === 3 ? "w-[800px]" : single ? "w-[660px]" : "w-[560px]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="absolute left-1/2 top-full -translate-x-1/2 pt-3"
    >
      <div
        className={cn(
          "overflow-hidden rounded-2xl border border-[#337bff]/15 shadow-[0_32px_80px_-20px_rgba(14,14,16,0.28)]",
          width
        )}
        style={{
          background:
            "linear-gradient(135deg, #f5f5f5 0%, #f0f0f0 55%, #eaf0ff 100%)",
        }}
      >
        <div className="flex">
          {single ? (
            <div className="grid flex-1 grid-cols-2 gap-x-4 gap-y-0.5 p-6">
              {groups[0].items.map((link) => (
                <MenuLink key={link.href} link={link} />
              ))}
            </div>
          ) : (
            <div
              className={cn(
                "grid flex-1 gap-x-5 gap-y-7 p-7",
                cols >= 4 ? "grid-cols-4" : cols === 3 ? "grid-cols-3" : "grid-cols-2"
              )}
            >
              {groups.map((group) => (
                <div key={group.title}>
                  <h4 className="mb-3 flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-accent">
                    <span className="h-px w-3.5 bg-accent" />
                    {group.title}
                  </h4>
                  <ul className="space-y-0.5">
                    {group.items.map((link) => (
                      <li key={link.href}>
                        <MenuLink link={link} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {single && (
            <div className="bg-ink-glow relative m-2.5 hidden w-[220px] shrink-0 flex-col justify-between overflow-hidden rounded-xl p-6 text-paper md:flex">
              <div>
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-paper/55">
                  Not sure where to start?
                </span>
                <p className="mt-4 font-heading text-base font-medium leading-snug text-paper">
                  Tell us your goal — we&rsquo;ll map the right team and stack.
                </p>
              </div>
              <Link
                href="/contact"
                className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-paper-2"
              >
                Talk to an expert
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function MobileMenu({ items, onClose }: { items: NavItem[]; onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-40 lg:hidden"
    >
      <div className="absolute inset-0 bg-ink/20 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 32, stiffness: 320 }}
        className="absolute right-0 top-0 bottom-0 w-full max-w-sm overflow-y-auto border-l border-line bg-paper"
      >
        <div className="p-6 pt-24">
          {items.map((item) => (
            <div key={item.label} className="border-b border-line">
              <button
                onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                className="flex w-full items-center justify-between py-4 text-left"
              >
                <span className="font-heading text-lg font-medium text-ink">{item.label}</span>
                {item.children && (
                  <svg
                    className={cn("h-4 w-4 text-muted transition-transform", expanded === item.label && "rotate-180")}
                    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </button>
              <AnimatePresence>
                {expanded === item.label && item.children && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-4 pb-5 pl-3">
                      {item.children.map((group) => (
                        <div key={group.title}>
                          <p className="mb-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">
                            {group.title}
                          </p>
                          <ul className="space-y-1">
                            {group.items.map((link) => (
                              <li key={link.href}>
                                <Link href={link.href} onClick={onClose} className="block py-1.5 text-sm text-ink-soft hover:text-ink">
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
          <Link
            href="/contact"
            onClick={onClose}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 font-medium text-paper"
          >
            Let&rsquo;s talk
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}
