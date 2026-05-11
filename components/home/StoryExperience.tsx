"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../Reveal";
import { BigLeaf, FernSprig, LeafBranch, CurveDivider } from "../Decor";

export default function StoryExperience() {
  return (
    <section className="relative">
      <div className="text-[var(--bg-moss)]">
        <CurveDivider />
      </div>

      <div className="relative bg-[var(--bg-moss)] overflow-hidden">
        <BigLeaf className="absolute -bottom-12 -right-10 w-72 h-[440px] text-[var(--accent)] opacity-15 rotate-12 hidden md:block" />
        <FernSprig className="absolute top-20 left-0 w-24 h-72 text-[var(--accent)] opacity-25 hidden md:block" />

        <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 py-24 md:py-32">
          <div className="grid grid-cols-12 gap-x-6 lg:gap-x-14 gap-y-12 items-center">
            {/* LEFT — layered images */}
            <div className="col-span-12 lg:col-span-6 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
                className="relative aspect-[5/6] blob-mask-2 shadow-soft"
              >
                <img
                  src="https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=1200&q=85&auto=format&fit=crop"
                  alt="Cafe atmosphere"
                  className="w-full h-full object-cover image-warm"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30, y: 30 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1.2, delay: 0.3 }}
                className="absolute -bottom-6 -right-2 md:-right-10 w-44 md:w-56 rounded-[28px] overflow-hidden shadow-soft border-[6px] border-[var(--bg-moss)] animate-drift"
              >
                <div className="aspect-[4/5]">
                  <img
                    src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&q=85&auto=format&fit=crop"
                    alt="Slow pour"
                    className="w-full h-full object-cover image-warm"
                  />
                </div>
              </motion.div>

              <LeafBranch className="absolute -top-6 -left-6 w-40 h-12 text-[var(--accent)] opacity-50 hidden md:block animate-sway" />
            </div>

            {/* RIGHT — text + stats + CTA */}
            <div className="col-span-12 lg:col-span-6">
              <Reveal>
                <p className="script-label mb-3">— our small story</p>
                <h2 className="display text-[clamp(2.4rem,5.4vw,4.6rem)] mb-8">
                  A cafe grown in the shade of a <em>garden</em>.
                </h2>
                <p className="text-muted text-[16px] leading-[1.85] max-w-[520px] mb-7">
                  Ten years ago, we planted a small room with two coffee machines and a window full of light. Today, that window is still here — and so is most of the team.
                </p>
                <p className="text-muted text-[16px] leading-[1.85] max-w-[520px] mb-10">
                  We grow what we can on the rooftop. We buy the rest from people we can name. The menu changes with the season; the welcome doesn't.
                </p>

                <div className="grid grid-cols-3 gap-4 md:gap-8 mb-10 pt-8 border-t border-[var(--accent)]/30">
                  {[
                    ["12k", "+", "happy guests"],
                    ["50", "+", "signature recipes"],
                    ["100", "%", "natural sourcing"],
                  ].map(([n, s, l], i) => (
                    <div key={i}>
                      <p className="font-display text-3xl md:text-4xl mb-1.5 leading-none">
                        {n}<span className="text-[var(--accent)]">{s}</span>
                      </p>
                      <p className="eyebrow !text-[10px] leading-snug">{l}</p>
                    </div>
                  ))}
                </div>

                <Link href="/story" className="btn btn-primary">
                  Read our story
                  <ArrowUpRight size={14} strokeWidth={1.6} />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      <div className="text-[var(--bg-moss)] rotate-180">
        <CurveDivider />
      </div>
    </section>
  );
}
