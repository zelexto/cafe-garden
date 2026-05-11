"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDownRight, ArrowUpRight, Coffee, Leaf } from "lucide-react";
import { BigLeaf, FernSprig, LeafBranch, Sun } from "../Decor";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0.4]);

  return (
    <section ref={ref} className="relative pt-28 md:pt-36 pb-20 md:pb-28 overflow-hidden">
      {/* Decorative background */}
      <Sun className="absolute top-32 right-1/4 w-40 h-40 text-[var(--accent-gold)] opacity-20 animate-spin-slow hidden md:block" />
      <BigLeaf className="absolute -bottom-20 -left-10 w-56 h-96 text-[var(--bg-moss)] opacity-70 -rotate-12 hidden md:block" />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-12 gap-x-6 lg:gap-x-12 gap-y-12 items-center">
          {/* LEFT */}
          <motion.div style={{ opacity: fade }} className="col-span-12 lg:col-span-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="flex items-center gap-3 mb-7"
            >
              <Leaf size={16} strokeWidth={1.6} className="text-[var(--accent)]" />
              <span className="script-label !text-2xl">growing slowly, since 2015</span>
            </motion.div>

            <h1 className="display text-[clamp(2.8rem,7.8vw,7.4rem)]">
              <motion.span
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.05, delay: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
                className="block"
              >
                Coffee in
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.05, delay: 0.32, ease: [0.2, 0.8, 0.2, 1] }}
                className="block"
              >
                harmony with
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.05, delay: 0.46, ease: [0.2, 0.8, 0.2, 1] }}
                className="block italic text-[var(--accent)]"
              >
                Nature.
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.62 }}
              className="mt-10 max-w-[460px] text-[16.5px] leading-[1.8] text-muted"
            >
              A botanical luxury cafe in the heart of the city — where single-origin coffee, sunlit plants and slow lunches blend into a quiet kind of beautiful.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.76 }}
              className="mt-10 flex flex-col sm:flex-row gap-3"
            >
              <Link href="/menu" className="btn btn-primary">
                Explore the menu
                <ArrowUpRight size={14} strokeWidth={1.6} />
              </Link>
              <Link href="/story" className="btn btn-ghost">
                Our story
                <ArrowDownRight size={14} strokeWidth={1.6} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="mt-14 hidden md:flex items-center gap-8 pt-8 border-t border-[var(--line-soft)]"
            >
              <div>
                <p className="font-display text-3xl mb-1">12k<span className="text-[var(--accent)]">+</span></p>
                <p className="eyebrow !text-[10px]">happy guests</p>
              </div>
              <span className="w-px h-10 bg-[var(--line)]" />
              <div>
                <p className="font-display text-3xl mb-1">50<span className="text-[var(--accent)]">+</span></p>
                <p className="eyebrow !text-[10px]">signature plates</p>
              </div>
              <span className="w-px h-10 bg-[var(--line)]" />
              <div>
                <p className="font-display text-3xl mb-1">100<span className="text-[var(--accent)]">%</span></p>
                <p className="eyebrow !text-[10px]">natural sourcing</p>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT */}
          <div className="col-span-12 lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.3, delay: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
              style={{ y: imageY }}
              className="relative aspect-[4/5] md:aspect-[5/6] w-full blob-mask shadow-soft"
            >
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1400&q=85&auto=format&fit=crop"
                alt="Botanical cafe interior with sunlight"
                className="w-full h-full object-cover image-warm"
              />
            </motion.div>

            <FernSprig className="absolute -top-6 -right-6 w-20 h-44 text-[var(--accent)] opacity-60 hidden md:block animate-sway" />
            <LeafBranch className="absolute -bottom-4 -left-10 w-56 h-16 text-[var(--accent)] opacity-50 hidden md:block" />

            {/* Floating feature card */}
            <motion.div
              initial={{ opacity: 0, x: 30, y: 30 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 1.2, delay: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
              style={{ y: cardY }}
              className="absolute right-4 md:-right-6 lg:-right-10 bottom-10 md:bottom-16 w-56 md:w-64 bg-[var(--bg-cream)] rounded-[28px] p-5 shadow-soft border border-[var(--line)] animate-drift"
            >
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-9 h-9 rounded-full bg-[var(--bg-moss)] flex items-center justify-center">
                  <Coffee size={14} strokeWidth={1.6} className="text-[var(--accent)]" />
                </span>
                <p className="eyebrow !text-[10px]">today's pour</p>
              </div>
              <p className="font-display text-xl leading-tight mb-1.5">House blend, slow drip</p>
              <p className="text-muted text-[12.5px] leading-relaxed mb-3">Yirgacheffe — floral, almond, soft citrus finish.</p>
              <div className="flex items-center justify-between pt-2 border-t border-[var(--line-soft)]">
                <span className="script-label !text-xl">— pour №47</span>
                <span className="font-display text-lg">€5.40</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
