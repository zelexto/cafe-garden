"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Instagram, ArrowUpRight, Check } from "lucide-react";
import Reveal from "../Reveal";
import { BigLeaf, FernSprig, LeafBranch, LeafSprig, CircularText } from "../Decor";

const reasons = ["A reservation", "A private event", "A custom cake", "Press & writing", "Just to say hello"];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [reason, setReason] = useState(reasons[0]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <Hero />
      <Blocks />
      <FormSection submitted={submitted} reason={reason} setReason={setReason} onSubmit={onSubmit} />
      <Closing />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative pt-28 md:pt-36 pb-16 md:pb-20 overflow-hidden">
      <BigLeaf className="absolute -top-20 -left-12 w-44 h-72 text-[var(--bg-moss)] opacity-70 -rotate-12 hidden md:block" />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-12 gap-x-10 gap-y-12 items-end">
          <div className="col-span-12 lg:col-span-7">
            <p className="script-label mb-3">— write to us</p>
            <h1 className="display text-[clamp(2.8rem,7.4vw,6.8rem)]">
              We answer slowly, <em>always with care</em>.
            </h1>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="col-span-12 lg:col-span-4 lg:col-start-9 relative"
          >
            <div className="relative aspect-[4/5] blob-mask shadow-soft">
              <img
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=900&q=85&auto=format&fit=crop"
                alt="A morning at Garden"
                className="w-full h-full object-cover image-warm"
              />
            </div>
            <FernSprig className="absolute -bottom-6 -right-4 w-16 h-44 text-[var(--accent)] opacity-50 hidden md:block animate-sway" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Blocks() {
  const items = [
    {
      icon: <Mail size={16} strokeWidth={1.6} />,
      label: "Write",
      title: "hello@garden-cafe.com",
      subtitle: "press@garden-cafe.com",
      action: { text: "Send a letter", href: "mailto:hello@garden-cafe.com" },
      color: "var(--bg-moss)",
    },
    {
      icon: <Phone size={16} strokeWidth={1.6} />,
      label: "Call",
      title: "+351 21 555 0142",
      subtitle: "Tue — Sat, 09 — 18",
      action: { text: "Call now", href: "tel:+351215550142" },
      color: "var(--bg-soft)",
    },
    {
      icon: <MapPin size={16} strokeWidth={1.6} />,
      label: "Visit",
      title: "14 Fern Walk",
      subtitle: "Garden Quarter, Lisbon",
      action: { text: "Open in maps", href: "https://maps.google.com" },
      color: "var(--bg-stone)",
    },
  ];

  return (
    <section className="surface-cream py-20 md:py-28 relative overflow-hidden">
      <LeafBranch className="absolute top-10 -right-12 w-72 h-20 text-[var(--accent)] opacity-25 hidden md:block" />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <p className="script-label mb-10">— three small ways</p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {items.map((it, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                className="rounded-[32px] p-8 md:p-10 h-full flex flex-col border border-[var(--line)] shadow-card"
                style={{ backgroundColor: it.color }}
              >
                <div className="w-12 h-12 rounded-full bg-[var(--bg-cream)] flex items-center justify-center mb-7 text-[var(--accent)]">
                  {it.icon}
                </div>
                <p className="eyebrow mb-3">{it.label}</p>
                <p className="font-display text-2xl leading-tight mb-1">{it.title}</p>
                <p className="text-muted text-[13.5px] mb-8 flex-1">{it.subtitle}</p>
                <a href={it.action.href} className="link-line text-[11px] tracking-[0.22em] uppercase font-medium self-start text-[var(--accent)]">
                  {it.action.text} <ArrowUpRight size={12} strokeWidth={1.6} />
                </a>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FormSection({
  submitted,
  reason,
  setReason,
  onSubmit,
}: {
  submitted: boolean;
  reason: string;
  setReason: (s: string) => void;
  onSubmit: (e: FormEvent) => void;
}) {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <LeafSprig className="absolute bottom-12 left-12 w-20 h-56 text-[var(--accent)] opacity-25 hidden md:block" />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-12 gap-x-10 gap-y-16">
          <div className="col-span-12 lg:col-span-5">
            <Reveal>
              <p className="script-label mb-3">— send a letter</p>
              <h2 className="display text-[clamp(2rem,4.4vw,3.8rem)] mb-7">
                Tell us what's on your <em>mind</em>.
              </h2>
              <p className="text-muted text-[16px] leading-[1.85] max-w-[440px] mb-10">
                Whether it's a reservation, a small celebration, a custom cake, or simply a kind word — we read every letter that arrives, slowly, alongside the morning bake.
              </p>

              <div>
                <p className="eyebrow mb-4">find us</p>
                <div className="flex items-center gap-3">
                  <a href="#" aria-label="Instagram" className="w-11 h-11 rounded-full border border-[var(--line)] bg-[var(--bg-cream)] flex items-center justify-center hover:bg-[var(--accent)] hover:text-[var(--bg-cream)] hover:border-[var(--accent)] transition-all duration-500">
                    <Instagram size={15} strokeWidth={1.6} />
                  </a>
                  <a href="#" aria-label="Pinterest" className="w-11 h-11 rounded-full border border-[var(--line)] bg-[var(--bg-cream)] flex items-center justify-center hover:bg-[var(--accent)] hover:text-[var(--bg-cream)] hover:border-[var(--accent)] transition-all duration-500">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden>
                      <path d="M12 0a12 12 0 0 0-4.4 23.2c-.1-1-.2-2.4 0-3.5l1.5-6.2s-.4-.8-.4-1.9c0-1.8 1-3.2 2.4-3.2 1.1 0 1.6.8 1.6 1.8 0 1.1-.7 2.8-1.1 4.3-.3 1.3.7 2.4 1.9 2.4 2.3 0 4.1-2.5 4.1-6 0-3.1-2.2-5.3-5.4-5.3a5.6 5.6 0 0 0-5.8 5.6c0 1.1.4 2.3 1 3 .1.1.1.2.1.4l-.4 1.4c0 .2-.2.3-.4.2-1.6-.7-2.6-3-2.6-4.9 0-4 2.9-7.7 8.3-7.7 4.4 0 7.7 3.1 7.7 7.3 0 4.3-2.7 7.8-6.5 7.8-1.3 0-2.5-.7-2.9-1.5l-.8 3c-.3 1.1-1 2.4-1.5 3.3A12 12 0 1 0 12 0z" />
                    </svg>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <Reveal delay={0.05}>
              <div className="surface-soft rounded-[36px] p-7 md:p-12 border border-[var(--line)] shadow-soft">
                <AnimatePresence mode="wait">
                  {!submitted ? (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={onSubmit}
                      className="space-y-9"
                    >
                      <div>
                        <p className="label">What's it about?</p>
                        <div className="flex flex-wrap gap-2.5 mt-2">
                          {reasons.map((r) => {
                            const active = reason === r;
                            return (
                              <button
                                key={r}
                                type="button"
                                onClick={() => setReason(r)}
                                className={`px-4 py-2.5 rounded-full text-[12px] tracking-[0.12em] uppercase border transition-all duration-400 ${
                                  active
                                    ? "bg-[var(--accent)] text-[var(--bg-cream)] border-[var(--accent)]"
                                    : "border-[var(--line)] text-muted hover:border-[var(--accent)] hover:text-[var(--accent)]"
                                }`}
                              >
                                {r}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
                        <div>
                          <p className="label">Name</p>
                          <input type="text" placeholder="Full name" className="field" required />
                        </div>
                        <div>
                          <p className="label">Email</p>
                          <input type="email" placeholder="you@home.com" className="field" required />
                        </div>
                      </div>

                      <div>
                        <p className="label">Subject</p>
                        <input type="text" placeholder="A short title" className="field" />
                      </div>

                      <div>
                        <p className="label">Your letter</p>
                        <textarea
                          rows={5}
                          placeholder="Write as much or as little as feels right…"
                          className="field resize-none"
                          required
                        />
                      </div>

                      <div className="pt-2">
                        <button type="submit" className="btn btn-primary">
                          Send letter
                          <ArrowUpRight size={14} strokeWidth={1.6} />
                        </button>
                      </div>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="ok"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="py-12 text-center"
                    >
                      <div className="w-14 h-14 mx-auto rounded-full bg-[var(--bg-moss)] flex items-center justify-center mb-7">
                        <Check size={20} strokeWidth={1.6} className="text-[var(--accent)]" />
                      </div>
                      <h3 className="display text-[clamp(1.8rem,3vw,2.4rem)] mb-4">
                        Letter <em>received</em>.
                      </h3>
                      <p className="text-muted max-w-[420px] mx-auto leading-[1.85]">
                        Thank you for writing. We'll reply from a quiet desk, alongside the morning bake — usually within a day or two.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="pb-24 md:pb-32 pt-8 relative">
      <div className="max-w-[1440px] mx-auto px-3 md:px-6">
        <Reveal>
          <div className="relative aspect-[16/9] md:aspect-[2.4/1] w-full overflow-hidden rounded-[36px]">
            <img
              src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=2000&q=85&auto=format&fit=crop"
              alt="Cafe view"
              className="w-full h-full object-cover image-warm"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(20,18,12,0.6)] via-transparent to-transparent" />
            <CircularText className="absolute top-8 right-8 w-24 h-24 text-[var(--bg-cream)]/45 animate-spin-slow hidden md:block" />
            <div className="absolute bottom-8 md:bottom-14 left-8 md:left-14 right-8">
              <p className="font-script text-3xl md:text-5xl text-[var(--bg-cream)] mb-3">— see you on fern walk.</p>
              <p className="text-[var(--bg-cream)]/85 text-[12px] tracking-[0.3em] uppercase">14 Fern Walk · Garden Quarter, Lisbon</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
