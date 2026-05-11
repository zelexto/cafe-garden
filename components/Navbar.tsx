"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Leaf } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeSwitcher from "./ThemeSwitcher";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/story", label: "Our Story" },
  { href: "/reservations", label: "Reservations" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-2 backdrop-blur-md bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] border-b border-[var(--line-soft)]"
          : "py-3 md:py-4 bg-transparent"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 flex items-center justify-between h-14 md:h-16">
        <Link href="/" className="group inline-flex items-center gap-3">
          <span className="relative w-11 h-11 rounded-full bg-[var(--bg-moss)] flex items-center justify-center group-hover:bg-[var(--accent)] transition-colors duration-500">
            <Leaf size={16} strokeWidth={1.6} className="text-[var(--accent)] group-hover:text-[var(--bg-cream)] transition-colors duration-500 -rotate-12" />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-[19px] tracking-tight">Garden</span>
            <span className="text-[9px] tracking-[0.34em] uppercase text-subtle">Zelexto · est. 2015</span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-9">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-[13px] tracking-[0.05em] font-medium transition-colors duration-300 ${
                  active ? "text-[var(--accent)]" : "text-muted hover:text-[var(--fg)]"
                }`}
              >
                {link.label}
                {active && (
                  <motion.span layoutId="nav-dot" className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--accent)]" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeSwitcher />
          <Link
            href="/reservations"
            className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent)] text-[var(--bg-cream)] text-[11px] tracking-[0.18em] uppercase font-medium hover:bg-[var(--fg)] transition-colors duration-500"
          >
            Reserve
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden w-11 h-11 rounded-full bg-[var(--bg-cream)] border border-[var(--line)] flex items-center justify-center"
            aria-label="Menu"
          >
            {open ? <X size={17} strokeWidth={1.6} /> : <Menu size={17} strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            className="lg:hidden border-t border-[var(--line-soft)] bg-[var(--bg)]"
          >
            <nav className="px-6 py-10 max-w-[1440px] mx-auto">
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  className="border-b border-[var(--line-soft)]"
                >
                  <Link href={link.href} className="block py-4 font-display text-3xl hover:text-[var(--accent)] transition-colors">
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <Link
                href="/reservations"
                className="mt-8 inline-flex items-center justify-center w-full px-6 py-4 rounded-full bg-[var(--accent)] text-[var(--bg-cream)] text-[12px] tracking-[0.22em] uppercase font-medium"
              >
                Reserve a Table
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
