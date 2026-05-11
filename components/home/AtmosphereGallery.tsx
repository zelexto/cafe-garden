"use client";

import { motion } from "framer-motion";
import Reveal from "../Reveal";
import { LeafBranch } from "../Decor";

const photos = [
  { src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&q=85&auto=format&fit=crop", alt: "Botanical interior", w: "w-[280px] md:w-[360px]", aspect: "aspect-[4/5]" },
  { src: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1200&q=85&auto=format&fit=crop", alt: "Tea ritual", w: "w-[320px] md:w-[440px]", aspect: "aspect-[4/3]" },
  { src: "https://images.unsplash.com/photo-1525193612562-0ec53b0e5d7c?w=1200&q=85&auto=format&fit=crop", alt: "Sunlit table", w: "w-[280px] md:w-[360px]", aspect: "aspect-[4/5]" },
  { src: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=1200&q=85&auto=format&fit=crop", alt: "Slow pour", w: "w-[280px] md:w-[340px]", aspect: "aspect-square" },
  { src: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=1200&q=85&auto=format&fit=crop", alt: "Coffee bar", w: "w-[320px] md:w-[440px]", aspect: "aspect-[4/3]" },
  { src: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1200&q=85&auto=format&fit=crop", alt: "Croissant", w: "w-[280px] md:w-[360px]", aspect: "aspect-[4/5]" },
];

export default function AtmosphereGallery() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="grid grid-cols-12 gap-x-10 gap-y-8 items-end mb-14 md:mb-16">
            <div className="col-span-12 lg:col-span-7">
              <p className="script-label mb-3">— a quiet album</p>
              <h2 className="display text-[clamp(2.4rem,5.6vw,5rem)]">
                The atmosphere, <em>in pictures</em>.
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-4 lg:col-start-9">
              <p className="text-muted text-[15px] leading-[1.85] max-w-[400px]">
                Six small frames from inside the cafe — taken between sun and lunch, between conversations.
              </p>
              <div className="mt-5 text-[var(--accent)]/60">
                <LeafBranch className="w-28 h-8" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Edge-to-edge cinematic strip */}
      <Reveal>
        <div className="flex gap-5 md:gap-7 px-6 md:px-10 lg:px-14 overflow-x-auto no-scrollbar pb-4 snap-x">
          {photos.map((p, i) => (
            <motion.figure
              key={i}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.6 }}
              className={`group shrink-0 ${p.w} snap-start`}
            >
              <div className={`relative ${p.aspect} rounded-[28px] overflow-hidden shadow-card`}>
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover image-warm transition-transform duration-[1600ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.06]"
                />
              </div>
            </motion.figure>
          ))}
          <div className="shrink-0 w-6 md:w-10 lg:w-14" />
        </div>
      </Reveal>
    </section>
  );
}
