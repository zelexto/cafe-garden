"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, Users, Mail, Phone, User, ArrowUpRight, Check, MapPin } from "lucide-react";
import Reveal from "../Reveal";
import { BigLeaf, FernSprig, LeafBranch, LeafSprig, CircularText } from "../Decor";

const times = ["Morning · 08–11", "Lunch · 12–14", "Afternoon · 15–17", "Evening · 18–21"];
const seats = ["Window", "Terrace", "Fig tree", "Long table"];
const occasions = ["Just a visit", "Birthday", "Anniversary", "Working alone", "First time"];

export default function ReservationsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [seating, setSeating] = useState(times[0]);
  const [seat, setSeat] = useState(seats[0]);
  const [occasion, setOccasion] = useState(occasions[0]);
  const [guests, setGuests] = useState(2);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <Hero />
      <section className="relative py-16 md:py-24 overflow-hidden">
        <BigLeaf className="absolute -top-20 -right-12 w-44 h-72 text-[var(--bg-moss)] opacity-70 rotate-12 hidden md:block" />
        <LeafSprig className="absolute bottom-32 -left-6 w-16 h-44 text-[var(--accent)] opacity-30 hidden md:block" />

        <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-12 gap-x-10 gap-y-16">
            <div className="col-span-12 lg:col-span-7">
              <Reveal>
                <div className="relative bg-[var(--bg-cream)] p-6 md:p-12 rounded-[36px] border border-[var(--line)] shadow-soft">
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
                          <p className="script-label mb-2">— save a seat</p>
                          <h2 className="display text-[clamp(1.8rem,3vw,2.4rem)]">
                            When would you like to <em>come</em>?
                          </h2>
                        </div>

                        <div>
                          <p className="label">Time of day</p>
                          <div className="flex flex-wrap gap-2.5 mt-2">
                            {times.map((s) => {
                              const active = seating === s;
                              return (
                                <button
                                  key={s}
                                  type="button"
                                  onClick={() => setSeating(s)}
                                  className={`px-4 py-2.5 rounded-full text-[12px] tracking-[0.12em] uppercase border transition-all duration-400 ${
                                    active
                                      ? "bg-[var(--accent)] text-[var(--bg-cream)] border-[var(--accent)]"
                                      : "border-[var(--line)] text-muted hover:border-[var(--accent)] hover:text-[var(--accent)]"
                                  }`}
                                >
                                  {s}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
                          <div>
                            <p className="label flex items-center gap-2"><Calendar size={13} strokeWidth={1.6} /> Date</p>
                            <input type="date" className="field" required />
                          </div>
                          <div>
                            <p className="label flex items-center gap-2"><Clock size={13} strokeWidth={1.6} /> Time</p>
                            <input type="time" className="field" required />
                          </div>
                        </div>

                        <div>
                          <p className="label flex items-center gap-2"><Users size={13} strokeWidth={1.6} /> Guests</p>
                          <div className="flex items-center gap-2.5 flex-wrap mt-2">
                            {[1, 2, 3, 4, 5, 6, 8].map((n) => {
                              const active = guests === n;
                              return (
                                <button
                                  key={n}
                                  type="button"
                                  onClick={() => setGuests(n)}
                                  className={`w-12 h-12 rounded-full font-display text-lg transition-all duration-400 ${
                                    active
                                      ? "bg-[var(--fg)] text-[var(--bg-cream)] scale-110"
                                      : "bg-[var(--bg-moss)] hover:bg-[var(--accent)] hover:text-[var(--bg-cream)]"
                                  }`}
                                >
                                  {n === 8 ? "8+" : n}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div>
                          <p className="label">Seat preference</p>
                          <div className="flex flex-wrap gap-2.5 mt-2">
                            {seats.map((s) => {
                              const active = seat === s;
                              return (
                                <button
                                  key={s}
                                  type="button"
                                  onClick={() => setSeat(s)}
                                  className={`px-4 py-2.5 rounded-full text-[12px] tracking-[0.12em] uppercase border transition-all duration-400 ${
                                    active
                                      ? "bg-[var(--fg)] text-[var(--bg-cream)] border-[var(--fg)]"
                                      : "border-[var(--line)] text-muted hover:border-[var(--accent)] hover:text-[var(--accent)]"
                                  }`}
                                >
                                  {s}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
                          <div>
                            <p className="label flex items-center gap-2"><User size={13} strokeWidth={1.6} /> Your name</p>
                            <input type="text" placeholder="Full name" className="field" required />
                          </div>
                          <div>
                            <p className="label flex items-center gap-2"><Phone size={13} strokeWidth={1.6} /> Phone</p>
                            <input type="tel" placeholder="+351 …" className="field" required />
                          </div>
                          <div className="md:col-span-2">
                            <p className="label flex items-center gap-2"><Mail size={13} strokeWidth={1.6} /> Email</p>
                            <input type="email" placeholder="you@home.com" className="field" required />
                          </div>
                        </div>

                        <div>
                          <p className="label">Occasion</p>
                          <div className="flex flex-wrap gap-2.5 mt-2">
                            {occasions.map((o) => {
                              const active = occasion === o;
                              return (
                                <button
                                  key={o}
                                  type="button"
                                  onClick={() => setOccasion(o)}
                                  className={`px-4 py-2.5 rounded-full text-[12px] tracking-[0.12em] uppercase border transition-all duration-400 ${
                                    active
                                      ? "bg-[var(--accent)] text-[var(--bg-cream)] border-[var(--accent)]"
                                      : "border-[var(--line)] text-muted hover:border-[var(--accent)] hover:text-[var(--accent)]"
                                  }`}
                                >
                                  {o}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div>
                          <p className="label">A note (optional)</p>
                          <textarea
                            rows={3}
                            placeholder="Dietary needs, a small celebration, anything else…"
                            className="field resize-none"
                          />
                        </div>

                        <div className="pt-2">
                          <button type="submit" className="btn btn-primary">
                            Send reservation
                            <ArrowUpRight size={14} strokeWidth={1.6} />
                          </button>
                          <p className="mt-5 text-xs text-subtle leading-relaxed">
                            We answer the same day. For groups of nine or more, please email hello@garden-cafe.com.
                          </p>
                        </div>
                      </motion.form>
                    ) : (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="py-12 text-center"
                      >
                        <motion.div
                          initial={{ scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                          className="w-16 h-16 mx-auto rounded-full bg-[var(--bg-moss)] flex items-center justify-center mb-8"
                        >
                          <Check size={22} strokeWidth={1.6} className="text-[var(--accent)]" />
                        </motion.div>
                        <h3 className="display text-[clamp(1.8rem,3.4vw,2.6rem)] mb-5">
                          Your seat is <em>kept</em>.
                        </h3>
                        <p className="text-muted max-w-[420px] mx-auto leading-[1.85] mb-8">
                          We'll send a quiet confirmation to your inbox shortly. If anything changes, simply reply — no rush.
                        </p>
                        <button
                          onClick={() => setSubmitted(false)}
                          className="link-line text-[12px] tracking-[0.22em] uppercase"
                        >
                          Make another reservation
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            </div>

            <div className="col-span-12 lg:col-span-4 lg:col-start-9 space-y-8">
              <Reveal delay={0.1}>
                <motion.div whileHover={{ y: -4 }} className="rounded-[28px] p-6 md:p-7 bg-[var(--bg-moss)] border border-[var(--line)] shadow-card">
                  <p className="script-label mb-2">— visit us</p>
                  <p className="font-display text-2xl leading-snug mb-2">14 Fern Walk</p>
                  <p className="text-muted leading-relaxed mb-4 text-[14px]">
                    Garden Quarter<br />
                    Lisbon, 1250-118
                  </p>
                  <a href="https://maps.google.com" className="link-line text-[11px] tracking-[0.22em] uppercase font-medium text-[var(--accent)]">
                    Open in maps <ArrowUpRight size={12} strokeWidth={1.6} />
                  </a>
                </motion.div>
              </Reveal>

              <Reveal delay={0.15}>
                <motion.div whileHover={{ y: -4 }} className="rounded-[28px] p-6 md:p-7 bg-[var(--bg-soft)] border border-[var(--line)] shadow-card">
                  <p className="script-label mb-2">— our hours</p>
                  <ul className="space-y-2.5 text-[14.5px] mt-2">
                    <li className="flex justify-between gap-3 border-b border-[var(--line-soft)] pb-2">
                      <span className="text-muted">Tue — Fri</span>
                      <span className="font-display">08 — 19</span>
                    </li>
                    <li className="flex justify-between gap-3 border-b border-[var(--line-soft)] pb-2">
                      <span className="text-muted">Sat — Sun</span>
                      <span className="font-display">08 — 22</span>
                    </li>
                    <li className="flex justify-between gap-3">
                      <span className="text-muted">Monday</span>
                      <span className="font-display italic text-subtle">closed</span>
                    </li>
                  </ul>
                </motion.div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="rounded-[24px] p-5 border border-dashed border-[var(--accent)]">
                  <p className="font-script text-2xl text-[var(--accent)] mb-2">— a small note</p>
                  <p className="text-muted text-[13.5px] leading-[1.85]">
                    Tables are held for fifteen minutes. Running late? Send a message — we'll save it longer.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <MapSection />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative pt-28 md:pt-36 pb-10 md:pb-14 overflow-hidden">
      <FernSprig className="absolute top-32 right-12 w-20 h-48 text-[var(--accent)] opacity-40 hidden md:block animate-sway" />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-12 gap-x-10 gap-y-8 items-end">
          <div className="col-span-12 lg:col-span-7">
            <p className="script-label mb-3">— reservations</p>
            <h1 className="display text-[clamp(2.8rem,7vw,6.4rem)]">
              Save your <em>favourite spot</em>.
            </h1>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <p className="text-muted text-[15px] leading-[1.85] max-w-[360px]">
              Pick a time, write a small note. We'll save the seat that fits the day — window, terrace, or the long table under the fig tree.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function MapSection() {
  return (
    <section className="pb-24 md:pb-32">
      <div className="max-w-[1440px] mx-auto px-3 md:px-6">
        <Reveal>
          <div className="relative aspect-[16/9] md:aspect-[2.4/1] w-full overflow-hidden rounded-[36px] border border-[var(--line)] shadow-soft">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d99775.50032925373!2d-9.234440193554687!3d38.74362720000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd19331a61e4f33f%3A0x400ebbde49036d0!2sLisbon!5e0!3m2!1sen!2spt!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Map to Zelexto Garden Cafe"
              className="block grayscale-[10%] saturate-[1.02]"
            />
            <div className="absolute top-6 left-6 bg-[var(--bg-cream)] px-5 py-4 rounded-2xl border border-[var(--line)] shadow-card pointer-events-none">
              <div className="flex items-center gap-3">
                <MapPin size={16} strokeWidth={1.6} className="text-[var(--accent)]" />
                <div>
                  <p className="font-display text-base leading-tight">Zelexto Garden Cafe</p>
                  <p className="text-[10px] tracking-[0.3em] uppercase text-subtle mt-0.5">14 Fern Walk · Lisbon</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
