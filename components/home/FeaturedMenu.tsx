"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "../Reveal";
import { LeafSprig } from "../Decor";

type Item = {
  name: string;
  description: string;
  price: string;
  tag?: string;
  image: string;
};

const items: Item[] = [
  {
    name: "Garden latte",
    description: "Double shot, oat milk, hand-stirred matcha foam, garden mint.",
    price: "5.40",
    tag: "house pour",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=900&q=85&auto=format&fit=crop",
  },
  {
    name: "Honey ricotta toast",
    description: "Sourdough, fresh ricotta, wildflower honey, blistered figs.",
    price: "11.20",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=900&q=85&auto=format&fit=crop",
  },
  {
    name: "Pistachio croissant",
    description: "Twenty-eight folds, Bronte pistachio cream, rose petals.",
    price: "5.20",
    tag: "best loved",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900&q=85&auto=format&fit=crop",
  },
  {
    name: "Garden bowl",
    description: "Quinoa, roasted squash, garden greens, herb tahini.",
    price: "13.80",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900&q=85&auto=format&fit=crop",
  },
  {
    name: "Olive oil cake",
    description: "Sicilian lemon, almond crumble, chamomile cream.",
    price: "6.40",
    image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=900&q=85&auto=format&fit=crop",
  },
  {
    name: "Slow brunch plate",
    description: "Soft eggs, herb yoghurt, country toast, garden tomato.",
    price: "14.40",
    tag: "chef's pick",
    image: "https://images.unsplash.com/photo-1481931715705-36f5f6ab6a50?w=900&q=85&auto=format&fit=crop",
  },
];

export default function FeaturedMenu() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: number) => {
    if (!trackRef.current) return;
    const w = trackRef.current.clientWidth;
    trackRef.current.scrollBy({ left: dir * (w * 0.7), behavior: "smooth" });
  };

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <LeafSprig className="absolute top-24 right-0 w-20 h-56 text-[var(--accent)] opacity-30 hidden md:block" />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="grid grid-cols-12 gap-x-10 gap-y-10 items-end mb-14 md:mb-20">
            <div className="col-span-12 lg:col-span-7">
              <p className="script-label mb-3">— from our table</p>
              <h2 className="display text-[clamp(2.4rem,6vw,5.6rem)]">
                Small plates, <em>slow joy</em>.
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-4 lg:col-start-9">
              <p className="text-muted text-[15px] leading-[1.85] max-w-[420px] mb-5">
                A short list, made by hand each morning. We change it gently with the season — never with the trend.
              </p>
              <div className="flex items-center gap-5">
                <Link href="/menu" className="link-line text-[12px] tracking-[0.22em] uppercase font-medium text-[var(--accent)]">
                  Full menu <ArrowUpRight size={13} strokeWidth={1.6} />
                </Link>
                <div className="ml-auto flex items-center gap-2">
                  <button
                    onClick={() => scrollBy(-1)}
                    aria-label="Previous"
                    className="w-11 h-11 rounded-full border border-[var(--line)] flex items-center justify-center hover:bg-[var(--accent)] hover:text-[var(--bg-cream)] hover:border-[var(--accent)] transition-all duration-500"
                  >
                    <ChevronLeft size={15} strokeWidth={1.6} />
                  </button>
                  <button
                    onClick={() => scrollBy(1)}
                    aria-label="Next"
                    className="w-11 h-11 rounded-full border border-[var(--line)] flex items-center justify-center hover:bg-[var(--accent)] hover:text-[var(--bg-cream)] hover:border-[var(--accent)] transition-all duration-500"
                  >
                    <ChevronRight size={15} strokeWidth={1.6} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Horizontal scrolling track — extends to viewport edge */}
      <Reveal>
        <div
          ref={trackRef}
          className="flex gap-5 md:gap-7 px-6 md:px-10 lg:px-14 overflow-x-auto no-scrollbar pb-6 snap-x snap-mandatory"
        >
          {items.map((item, i) => (
            <Card key={i} item={item} />
          ))}
          <div className="shrink-0 w-6 md:w-10 lg:w-14" />
        </div>
      </Reveal>
    </section>
  );
}

function Card({ item }: { item: Item }) {
  return (
    <motion.figure
      whileHover={{ y: -6 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className="group shrink-0 w-[280px] sm:w-[320px] md:w-[340px] bg-[var(--bg-cream)] rounded-[32px] p-3 shadow-card border border-[var(--line)] snap-start"
    >
      <div className="relative aspect-[5/4] rounded-[24px] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="absolute inset-0 w-full h-full object-cover image-warm transition-transform duration-[1600ms] group-hover:scale-[1.06]"
        />
        {item.tag && (
          <span className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-[var(--bg-cream)]/95 backdrop-blur text-[10px] tracking-[0.22em] uppercase font-medium">
            {item.tag}
          </span>
        )}
      </div>
      <figcaption className="px-3 pt-5 pb-3">
        <div className="flex items-baseline justify-between gap-4 mb-2">
          <h3 className="font-display text-xl leading-tight">{item.name}</h3>
          <span className="font-display text-lg shrink-0">€{item.price}</span>
        </div>
        <p className="text-muted text-[13.5px] leading-relaxed">{item.description}</p>
        <div className="mt-5 flex items-center justify-between">
          <span className="script-label !text-xl">— add to table</span>
          <span className="w-10 h-10 rounded-full bg-[var(--accent)] text-[var(--bg-cream)] flex items-center justify-center group-hover:bg-[var(--fg)] transition-colors duration-500">
            <Plus size={14} strokeWidth={2} />
          </span>
        </div>
      </figcaption>
    </motion.figure>
  );
}
