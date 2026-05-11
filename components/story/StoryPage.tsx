"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../Reveal";
import { BigLeaf, FernSprig, LeafBranch, LeafSprig, CurveDivider, CircularText } from "../Decor";

export default function StoryPage() {
  return (
    <div>
      <Cover />
      <Philosophy />
      <Process />
      <Timeline />
      <Team />
      <Closing />
    </div>
  );
}

function Cover() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, -90]);

  return (
    <section ref={ref} className="relative pt-28 md:pt-36 pb-20 md:pb-28 overflow-hidden">
      <BigLeaf className="absolute -top-20 -left-12 w-44 h-72 text-[var(--bg-moss)] opacity-70 -rotate-12 hidden md:block" />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-12 gap-x-6 lg:gap-x-14 gap-y-12 items-end">
          <div className="col-span-12 lg:col-span-6">
            <p className="script-label mb-3">— our story</p>
            <h1 className="display text-[clamp(2.8rem,7vw,6.8rem)] mb-10">
              We started small, in the shade of a <em>garden</em>.
            </h1>
            <p className="text-muted text-[17px] leading-[1.85] max-w-[480px] mb-5">
              Garden opened in the spring of 2015 on Fern Walk, in a building whose courtyard hadn't been opened in twenty years. We tore the boards off, planted three figs, and put two coffee machines under the window.
            </p>
            <p className="text-muted text-[17px] leading-[1.85] max-w-[480px]">
              Ten years later the figs are now a small canopy. The coffee machines have new neighbours. The window is exactly where it was.
            </p>
          </div>

          <motion.div
            style={{ y: imgY }}
            className="col-span-12 lg:col-span-6 relative"
          >
            <div className="relative aspect-[5/6] blob-mask shadow-soft">
              <img
                src="https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=1400&q=85&auto=format&fit=crop"
                alt="A morning in the garden cafe"
                className="w-full h-full object-cover image-warm"
              />
            </div>
            <FernSprig className="absolute -top-6 -right-6 w-24 h-56 text-[var(--accent)] opacity-50 hidden md:block animate-sway" />
            <div className="absolute -bottom-4 -left-6 hidden md:flex w-28 h-28 rounded-full bg-[var(--bg-moss)] items-center justify-center font-script text-2xl text-[var(--accent)] -rotate-12 shadow-card">
              est. 2015
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section className="relative">
      <div className="text-[var(--bg-soft)]">
        <CurveDivider />
      </div>

      <div className="surface-soft relative py-24 md:py-32 overflow-hidden">
        <LeafSprig className="absolute top-16 left-12 w-16 h-52 text-[var(--accent)] opacity-30 hidden md:block" />

        <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <Reveal>
            <div className="text-center mb-16 md:mb-24">
              <p className="script-label mb-3">— our philosophy</p>
              <h2 className="display text-[clamp(2.4rem,5.4vw,4.6rem)] max-w-[860px] mx-auto">
                Make small things, by hand, in <em>harmony</em> with the season.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-10">
            {[
              {
                word: "Slow",
                body: "We measure in hours, not minutes. Dough rests overnight. Coffee is poured by hand. The water at the table is always cold.",
                color: "var(--bg-moss)",
              },
              {
                word: "Source",
                body: "Garden herbs from the rooftop. Coffee from one cooperative. Dairy from one farm. Smaller is honest.",
                color: "var(--bg-cream)",
              },
              {
                word: "Welcome",
                body: "Tables for one, tables for many. The window seat is held for whoever needs it most that morning. A bowl of water by the door.",
                color: "var(--bg-stone)",
              },
            ].map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="rounded-[32px] p-8 md:p-10 h-full border border-[var(--line)] shadow-card"
                  style={{ backgroundColor: p.color }}
                >
                  <span className="font-display italic text-[var(--accent)] text-2xl mb-3 inline-block">0{i + 1}.</span>
                  <h3 className="font-display text-3xl mb-4 italic">{p.word}</h3>
                  <p className="text-muted text-[15px] leading-[1.85]">{p.body}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="text-[var(--bg-soft)] rotate-180">
        <CurveDivider />
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="py-24 md:py-32 relative">
      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 space-y-28 md:space-y-36">
        <Reveal>
          <div className="grid grid-cols-12 gap-x-6 lg:gap-x-14 gap-y-12 items-center">
            <div className="col-span-12 lg:col-span-7 relative">
              <div className="relative aspect-[5/4] blob-mask shadow-card">
                <img
                  src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=1400&q=85&auto=format&fit=crop"
                  alt="Hand pouring coffee"
                  className="w-full h-full object-cover image-warm"
                />
              </div>
              <LeafBranch className="absolute -bottom-8 -left-8 w-44 h-12 text-[var(--accent)] opacity-50 hidden md:block" />
            </div>

            <div className="col-span-12 lg:col-span-5">
              <p className="script-label mb-3">— handcraft, not theatre</p>
              <h3 className="display text-[clamp(1.8rem,3.4vw,2.8rem)] mb-6">
                Every cup is poured by a hand that <em>remembers</em> yours.
              </h3>
              <p className="text-muted text-[15.5px] leading-[1.85] max-w-[460px]">
                We do not chase perfect. We chase honest — beans rested fourteen days, water at the right temperature, milk steamed without violence. The drink is small, quiet, and the better for it.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-12 gap-x-6 lg:gap-x-14 gap-y-12 items-center">
            <div className="col-span-12 lg:col-span-5 lg:order-1">
              <p className="script-label mb-3">— from the rooftop</p>
              <h3 className="display text-[clamp(1.8rem,3.4vw,2.8rem)] mb-6">
                A small <em>garden</em>, two stories above the kitchen.
              </h3>
              <p className="text-muted text-[15.5px] leading-[1.85] max-w-[460px]">
                We grow what we can on the roof — herbs, garlic shoots, edible flowers, tomatoes in summer. The rest comes from people we can name. Nothing travels far. Nothing arrives in plastic.
              </p>
              <ul className="mt-7 space-y-3 text-[14.5px]">
                {[
                  ["Rooftop garden", "60 m² of herbs and seasonal vegetables"],
                  ["Local farms", "Eight, all within 40 km"],
                  ["Coffee", "One cooperative, two single origins"],
                ].map(([k, v], i) => (
                  <li key={i} className="flex gap-4 border-t border-[var(--line-soft)] pt-3">
                    <span className="numeral text-[var(--accent)] font-display italic w-12 shrink-0">0{i + 1}.</span>
                    <div className="flex-1">
                      <p className="font-display text-lg leading-tight">{k}</p>
                      <p className="text-muted">{v}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-12 lg:col-span-7 lg:order-2 lg:col-start-6 relative">
              <div className="relative aspect-[5/4] blob-mask-2 shadow-card">
                <img
                  src="https://images.unsplash.com/photo-1525193612562-0ec53b0e5d7c?w=1400&q=85&auto=format&fit=crop"
                  alt="Garden seating"
                  className="w-full h-full object-cover image-warm"
                />
              </div>
              <FernSprig className="absolute -top-4 -right-4 w-20 h-48 text-[var(--accent)] opacity-50 hidden md:block" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Timeline() {
  const items = [
    { year: "2015", title: "A door opens", body: "We unlock the back courtyard for the first time in twenty years. Plant three figs. Open the cafe on the same Friday." },
    { year: "2017", title: "Inês joins the kitchen", body: "Our head baker brings her grandmother's croissant recipe. We never write it down." },
    { year: "2019", title: "The rooftop garden", body: "Sixty square metres of herbs and edible flowers begin to grow above the kitchen. We start cooking with what we pick that morning." },
    { year: "2022", title: "The brunch room", body: "We open the back wall to the courtyard. Six tables under a fig tree. The garden becomes the cafe." },
    { year: "2025", title: "Ten quiet years", body: "Today, Garden is what it was meant to be — small, slow, and a little stubborn about all of it." },
  ];

  return (
    <section className="surface-cream py-24 md:py-32 relative overflow-hidden">
      <BigLeaf className="absolute -bottom-12 -right-12 w-44 h-72 text-[var(--accent)] opacity-10 rotate-12 hidden md:block" />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="mb-16 md:mb-20">
            <p className="script-label mb-3">— ten years</p>
            <h2 className="display text-[clamp(2.2rem,5.2vw,4.4rem)] max-w-[820px]">
              Our story in five small <em>marks</em>.
            </h2>
          </div>
        </Reveal>

        <div className="space-y-12 md:space-y-16">
          {items.map((it, i) => (
            <Reveal key={i} delay={i * 0.04}>
              <div className="grid grid-cols-12 gap-x-6 lg:gap-x-12 items-baseline border-t border-[var(--line-soft)] pt-8 md:pt-10">
                <div className="col-span-3 md:col-span-2">
                  <p className="font-display italic text-[clamp(2rem,4.5vw,3.6rem)] text-[var(--accent)]">{it.year}</p>
                </div>
                <div className="col-span-9 md:col-span-5">
                  <h3 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-tight">{it.title}</h3>
                </div>
                <div className="col-span-12 md:col-span-5 mt-4 md:mt-0">
                  <p className="text-muted text-[15px] leading-[1.85] max-w-[480px]">{it.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Team() {
  const people = [
    { name: "Mateus", role: "head barista", img: "https://images.unsplash.com/photo-1539571696857-5a6c2cdb1410?w=700&q=85&auto=format&fit=crop" },
    { name: "Inês", role: "head baker", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=700&q=85&auto=format&fit=crop" },
    { name: "Andre", role: "kitchen", img: "https://images.unsplash.com/photo-1559548331-f9cb98001426?w=700&q=85&auto=format&fit=crop" },
    { name: "Sofia", role: "pastry & seasons", img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=700&q=85&auto=format&fit=crop" },
  ];

  return (
    <section className="py-24 md:py-32 relative">
      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="grid grid-cols-12 gap-x-10 gap-y-8 items-end mb-14 md:mb-20">
            <div className="col-span-12 lg:col-span-7">
              <p className="script-label mb-3">— the small team</p>
              <h2 className="display text-[clamp(2.2rem,5vw,4.4rem)]">
                The hands behind the <em>garden</em>.
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-4 lg:col-start-9">
              <p className="text-muted text-[15px] leading-[1.85] max-w-[400px]">
                A short list. Most of us have been here longer than the menu. We grow slowly, and only when someone joins who already feels like a friend.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-7">
          {people.map((p, i) => (
            <Reveal key={i} delay={i * 0.07}>
              <figure className={`group ${i % 2 === 1 ? "lg:translate-y-10" : ""}`}>
                <div className={`relative aspect-[3/4] overflow-hidden ${i % 2 === 0 ? "blob-mask" : "blob-mask-2"} shadow-card`}>
                  <img
                    src={p.img}
                    alt={p.name}
                    className="absolute inset-0 w-full h-full object-cover image-warm transition-transform duration-[1800ms] group-hover:scale-[1.06]"
                  />
                </div>
                <figcaption className="mt-4 text-center md:text-left">
                  <p className="font-display text-xl leading-tight">{p.name}</p>
                  <p className="script-label !text-xl !text-[var(--accent)]">— {p.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[var(--accent)]/15 hidden md:block">
        <CircularText className="w-72 h-72 md:w-96 md:h-96 animate-spin-slow" />
      </div>
      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 text-center">
        <Reveal>
          <h2 className="display text-[clamp(2rem,5vw,4.2rem)] max-w-[920px] mx-auto mb-10">
            Come find your <em>corner</em> of the garden.
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/reservations" className="btn btn-primary">
              Reserve a table
              <ArrowUpRight size={14} strokeWidth={1.6} />
            </Link>
            <Link href="/menu" className="btn btn-ghost">
              See the menu
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
