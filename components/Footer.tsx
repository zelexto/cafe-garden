"use client";

import Link from "next/link";
import { Instagram, ArrowUpRight, ArrowRight } from "lucide-react";
import { LeafBranch, FernSprig, CircularText, CurveDivider } from "./Decor";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative">
      <div className="text-[var(--bg-soft)]">
        <CurveDivider />
      </div>

      <div className="relative surface-soft overflow-hidden">
        <FernSprig className="absolute top-16 -right-6 w-40 h-80 text-[var(--accent)] opacity-25 hidden md:block" />
        <FernSprig className="absolute bottom-32 -left-6 w-32 h-64 text-[var(--accent)] opacity-25 hidden md:block rotate-180" />

        <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 pt-20 md:pt-28 pb-12">
          <div className="grid grid-cols-12 gap-x-10 gap-y-14">
            <div className="col-span-12 lg:col-span-6">
              <p className="script-label mb-2">— a slow letter, monthly</p>
              <h3 className="display text-4xl md:text-5xl lg:text-6xl mb-6 max-w-[520px]">
                Words from the <em>garden</em>, gently.
              </h3>
              <p className="text-muted text-[15px] leading-[1.8] mb-8 max-w-[460px]">
                Seasonal menus, garden notes, slow recipes, the occasional photograph. Four to six times a year — nothing more.
              </p>
              <form className="relative max-w-[460px]">
                <input
                  type="email"
                  placeholder="your.email@morning.com"
                  className="field pr-16"
                />
                <button
                  type="submit"
                  className="absolute top-1/2 right-2 -translate-y-1/2 w-11 h-11 rounded-full bg-[var(--accent)] text-[var(--bg-cream)] flex items-center justify-center hover:bg-[var(--fg)] transition-colors"
                  aria-label="Subscribe"
                >
                  <ArrowRight size={15} strokeWidth={1.6} />
                </button>
              </form>
            </div>

            <div className="col-span-12 lg:col-span-6 grid grid-cols-2 md:grid-cols-3 gap-8">
              <div>
                <p className="eyebrow mb-5">Visit</p>
                <p className="font-display text-xl leading-snug mb-2">14 Fern Walk</p>
                <p className="text-muted text-sm leading-relaxed mb-4">
                  Garden Quarter<br />
                  Lisbon, 1250-118
                </p>
                <a href="#" className="link-line text-[11px] tracking-[0.24em] uppercase font-medium text-[var(--accent)]">
                  Open in maps <ArrowUpRight size={12} strokeWidth={1.6} />
                </a>
              </div>

              <div>
                <p className="eyebrow mb-5">Hours</p>
                <ul className="space-y-2.5 text-sm">
                  <li className="flex justify-between gap-3"><span className="text-muted">Tue — Fri</span><span className="font-display">08 — 19</span></li>
                  <li className="flex justify-between gap-3"><span className="text-muted">Sat — Sun</span><span className="font-display">08 — 22</span></li>
                  <li className="flex justify-between gap-3"><span className="text-muted">Monday</span><span className="font-display italic text-subtle">closed</span></li>
                </ul>
              </div>

              <div className="col-span-2 md:col-span-1">
                <p className="eyebrow mb-5">Wander</p>
                <ul className="space-y-2.5 text-sm">
                  {[
                    ["/", "Home"],
                    ["/menu", "Menu"],
                    ["/story", "Our story"],
                    ["/reservations", "Reservations"],
                    ["/contact", "Contact"],
                  ].map(([h, l]) => (
                    <li key={h}>
                      <Link href={h} className="link-line text-muted hover:text-[var(--accent)] transition-colors">
                        {l}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="my-16 flex items-center gap-6 text-[var(--accent)]/40">
            <span className="flex-1 h-px bg-[var(--line)]" />
            <LeafBranch className="w-32 h-10" />
            <span className="flex-1 h-px bg-[var(--line)]" />
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="relative w-14 h-14 text-[var(--accent)]">
                <CircularText className="w-full h-full animate-spin-slow" />
              </div>
              <div>
                <p className="font-display text-xl leading-none">Garden Cafe</p>
                <p className="eyebrow !text-[9px] mt-1">A Zelexto kitchen</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a href="#" aria-label="Instagram" className="w-11 h-11 rounded-full border border-[var(--line)] bg-[var(--bg-cream)] flex items-center justify-center hover:bg-[var(--accent)] hover:text-[var(--bg-cream)] hover:border-[var(--accent)] transition-all duration-500">
                <Instagram size={14} strokeWidth={1.6} />
              </a>
              <a href="#" aria-label="Pinterest" className="w-11 h-11 rounded-full border border-[var(--line)] bg-[var(--bg-cream)] flex items-center justify-center hover:bg-[var(--accent)] hover:text-[var(--bg-cream)] hover:border-[var(--accent)] transition-all duration-500">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden>
                  <path d="M12 0a12 12 0 0 0-4.4 23.2c-.1-1-.2-2.4 0-3.5l1.5-6.2s-.4-.8-.4-1.9c0-1.8 1-3.2 2.4-3.2 1.1 0 1.6.8 1.6 1.8 0 1.1-.7 2.8-1.1 4.3-.3 1.3.7 2.4 1.9 2.4 2.3 0 4.1-2.5 4.1-6 0-3.1-2.2-5.3-5.4-5.3a5.6 5.6 0 0 0-5.8 5.6c0 1.1.4 2.3 1 3 .1.1.1.2.1.4l-.4 1.4c0 .2-.2.3-.4.2-1.6-.7-2.6-3-2.6-4.9 0-4 2.9-7.7 8.3-7.7 4.4 0 7.7 3.1 7.7 7.3 0 4.3-2.7 7.8-6.5 7.8-1.3 0-2.5-.7-2.9-1.5l-.8 3c-.3 1.1-1 2.4-1.5 3.3A12 12 0 1 0 12 0z" />
                </svg>
              </a>
              <a href="#" aria-label="Email" className="w-11 h-11 rounded-full border border-[var(--line)] bg-[var(--bg-cream)] flex items-center justify-center hover:bg-[var(--accent)] hover:text-[var(--bg-cream)] hover:border-[var(--accent)] transition-all duration-500">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                  <path d="M4 6h16v12H4z" />
                  <path d="M4 7l8 6 8-6" />
                </svg>
              </a>
            </div>

            <p className="text-[11px] tracking-[0.22em] uppercase text-subtle">
              © {year} Garden Cafe · Grown with care
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
