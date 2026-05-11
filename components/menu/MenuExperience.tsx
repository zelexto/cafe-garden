"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowDownRight, Coffee, Croissant, Cake, EggFried, Sparkles } from "lucide-react";
import Reveal from "../Reveal";
import { BigLeaf, FernSprig, LeafBranch, LeafSprig, CurveDivider } from "../Decor";

type Item = {
  name: string;
  description: string;
  price: string;
  tag?: string;
};

type Cat = {
  id: string;
  label: string;
  icon: React.ReactNode;
  intro: string;
  hero: string;
  hours: string;
  chef: { name: string; quote: string };
  bg: string;
  featured: Item & { image: string };
  items: Item[];
};

const data: Cat[] = [
  {
    id: "coffee",
    label: "Signature Coffee",
    icon: <Coffee size={15} strokeWidth={1.6} />,
    intro:
      "Single-origin beans from small Sintra farms, rested fourteen days, hand-poured at the right temperature. Quiet, generous, dependable.",
    hero: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1400&q=85&auto=format&fit=crop",
    hours: "Served from 08:00",
    bg: "var(--bg-soft)",
    chef: { name: "Mateus — head barista", quote: "We measure the cup in seconds. The kindness shows." },
    featured: {
      name: "Garden latte",
      description: "Double shot espresso, oat milk steamed silky, hand-stirred matcha foam, a single garden mint leaf.",
      price: "5.40",
      tag: "house pour",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=1200&q=85&auto=format&fit=crop",
    },
    items: [
      { name: "Cortado de la casa", description: "House espresso, milk steamed silky", price: "4.20" },
      { name: "Honey oat latte", description: "Wildflower honey, oat milk, double shot", price: "5.10", tag: "most loved" },
      { name: "Slow drip — Yirgacheffe", description: "Floral, blueberry, gentle citrus", price: "5.40" },
      { name: "Cardamom mocha", description: "Dark cocoa, ground cardamom, whole milk", price: "5.60" },
      { name: "Iced black, slow", description: "Twelve-hour cold brew, cherrywood note", price: "4.80" },
      { name: "Hojicha latte", description: "Roasted green tea, brown butter milk", price: "5.40", tag: "new" },
    ],
  },
  {
    id: "bakery",
    label: "Fresh Bakery",
    icon: <Croissant size={15} strokeWidth={1.6} />,
    intro:
      "Twenty-eight folds. Slow proves. Wood-fed ovens lit before sunrise. The case fills at six and empties before three.",
    hero: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1400&q=85&auto=format&fit=crop",
    hours: "From 07:00 — until sold out",
    bg: "var(--bg-cream)",
    chef: { name: "Inês — head baker", quote: "I want the bread to taste like the room it was made in." },
    featured: {
      name: "Pistachio croissant",
      description: "Twenty-eight folds, Bronte pistachio cream, candied rose petals, finished with sea salt.",
      price: "5.20",
      tag: "baker's choice",
      image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1200&q=85&auto=format&fit=crop",
    },
    items: [
      { name: "Brown butter croissant", description: "Twenty-eight folds, gently dark", price: "3.80" },
      { name: "Strawberry danish", description: "Custard nest, sun-ripened strawberries", price: "4.40" },
      { name: "Cardamom & orange bun", description: "Knotted by hand, pearl sugar", price: "3.90" },
      { name: "Country sourdough", description: "Three flours, thirty-six hour ferment", price: "7.40" },
      { name: "Olive & fennel focaccia", description: "Hand-stretched, sea salt", price: "4.80" },
      { name: "Almond tart", description: "Vanilla cream, toasted slivers", price: "4.40" },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    icon: <Cake size={15} strokeWidth={1.6} />,
    intro:
      "Small sweet endings, served on cool ceramic. Each one made the same morning — never frozen, never hurried.",
    hero: "https://images.unsplash.com/photo-1542124948-dc391252a940?w=1400&q=85&auto=format&fit=crop",
    hours: "From midday",
    bg: "var(--bg-soft)",
    chef: { name: "Sofia — pastry & seasons", quote: "A dessert is the kindest sentence at the end of a meal." },
    featured: {
      name: "Honey olive-oil cake",
      description: "Sicilian lemon, almond crumble, wildflower honey glaze, chamomile cream on the side.",
      price: "6.80",
      tag: "pastry pick",
      image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=1200&q=85&auto=format&fit=crop",
    },
    items: [
      { name: "Burnt basque", description: "Caramelised top, soft centre, sea salt", price: "6.40" },
      { name: "Dark chocolate pot", description: "70% Valrhona, salt, shortbread spoon", price: "6.80" },
      { name: "Pistachio rose cake", description: "Sponge, rose buttercream, petals", price: "7.20" },
      { name: "Pear & honey tart", description: "Poached pears, vanilla custard", price: "7.20" },
      { name: "Cardamom panna cotta", description: "Cream, cardamom, honey", price: "6.60" },
      { name: "Fig leaf custard", description: "Infused custard, brown butter shell", price: "5.40", tag: "limited" },
    ],
  },
  {
    id: "breakfast",
    label: "Breakfast",
    icon: <EggFried size={15} strokeWidth={1.6} />,
    intro:
      "Plates for the unhurried. Eggs cooked slowly, garden tomatoes, warm bread on clay. Served all day, eaten at the speed of conversation.",
    hero: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=1400&q=85&auto=format&fit=crop",
    hours: "Served 08:00 — 16:00",
    bg: "var(--bg-cream)",
    chef: { name: "Andre — kitchen", quote: "A plate should know the place it was made in. Ours does." },
    featured: {
      name: "Garden brunch plate",
      description: "Two olive-oil eggs, slow tomato confit, fresh ricotta, country focaccia, garden herbs, late-harvest olives.",
      price: "14.40",
      tag: "chef's pick",
      image: "https://images.unsplash.com/photo-1481931715705-36f5f6ab6a50?w=1200&q=85&auto=format&fit=crop",
    },
    items: [
      { name: "Honey ricotta toast", description: "Sourdough, ricotta, honey, figs", price: "11.20" },
      { name: "Soft eggs on focaccia", description: "Hand-stretched focaccia, chive ricotta", price: "10.80" },
      { name: "Garden bowl", description: "Quinoa, squash, greens, herb tahini", price: "13.80" },
      { name: "Mushrooms on toast", description: "Wild mushrooms, brown butter, thyme", price: "11.80" },
      { name: "Avocado & labneh", description: "Smashed avocado, labneh, dukkah", price: "10.80" },
      { name: "Yoghurt parfait", description: "Greek yoghurt, granola, chamomile honey", price: "7.60" },
    ],
  },
  {
    id: "seasonal",
    label: "Seasonal Specials",
    icon: <Sparkles size={15} strokeWidth={1.6} />,
    intro:
      "Whatever the season is doing, the menu does too. These are the small things we make while they're in their season — never longer.",
    hero: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1400&q=85&auto=format&fit=crop",
    hours: "Changes weekly",
    bg: "var(--bg-soft)",
    chef: { name: "Sofia — pastry & seasons", quote: "Cook the thing while it still tastes of where it grew." },
    featured: {
      name: "Stone fruit galette",
      description: "Buttered free-form crust, sun-warmed peach and apricot, almond cream, raw sugar.",
      price: "6.80",
      tag: "this month",
      image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1200&q=85&auto=format&fit=crop",
    },
    items: [
      { name: "Heirloom tomato & burrata", description: "Tomatoes, burrata, basil oil", price: "12.40", tag: "summer" },
      { name: "Lemon ricotta cake", description: "Sicilian lemon, ricotta, almond", price: "6.20" },
      { name: "Roasted pepper salad", description: "Charred peppers, capers, anchovy", price: "10.80" },
      { name: "Watermelon & feta", description: "Watermelon, mint, salt-cured feta", price: "9.40" },
      { name: "Plum & thyme cake", description: "Olive oil sponge, sugared plums", price: "5.60" },
      { name: "Iced peach tea", description: "Cold-brewed peach, mint, honey", price: "4.80" },
    ],
  },
];

export default function MenuExperience() {
  const [active, setActive] = useState(data[0].id);
  const cat = data.find((c) => c.id === active)!;

  return (
    <div>
      <Hero />
      <CategoryNav active={active} setActive={setActive} />

      <AnimatePresence mode="wait">
        <motion.section
          key={cat.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative py-20 md:py-28 overflow-hidden"
          style={{ backgroundColor: cat.bg }}
        >
          <FernSprig className="absolute top-12 -right-6 w-20 h-56 text-[var(--accent)] opacity-25 hidden md:block" />
          <LeafBranch className="absolute bottom-10 -left-10 w-72 h-20 text-[var(--accent)] opacity-30 hidden md:block" />

          <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
            <Reveal>
              <div className="mb-14 md:mb-20">
                <div className="flex items-baseline gap-5 mb-6">
                  <span className="script-label">— {cat.label.toLowerCase()}</span>
                  <span className="w-12 h-px bg-[var(--line)]" />
                  <span className="eyebrow">{cat.hours}</span>
                </div>
                <h2 className="display text-[clamp(2.4rem,5.8vw,5rem)] mb-10">
                  {cat.label.split(" ").slice(0, -1).join(" ")}{" "}
                  <em className="italic text-[var(--accent)]">{cat.label.split(" ").slice(-1)}</em>.
                </h2>
                <div className="grid grid-cols-12 gap-x-10 gap-y-8 items-end">
                  <div className="col-span-12 lg:col-span-6">
                    <p className="text-muted text-[16px] leading-[1.85] max-w-[480px]">{cat.intro}</p>
                  </div>
                  <div className="col-span-12 lg:col-span-5 lg:col-start-8 border-l-2 border-[var(--accent)] pl-6">
                    <p className="font-display italic text-xl leading-[1.5] mb-4">"{cat.chef.quote}"</p>
                    <p className="eyebrow !text-[10px]">{cat.chef.name}</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="grid grid-cols-12 gap-x-6 lg:gap-x-12 gap-y-12 items-center">
                <div className="col-span-12 lg:col-span-7 relative">
                  <motion.div
                    whileHover={{ scale: 1.012 }}
                    transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
                    className="relative aspect-[5/4] rounded-[36px] overflow-hidden shadow-soft"
                  >
                    <img src={cat.featured.image} alt={cat.featured.name} className="w-full h-full object-cover image-warm" />
                    <span className="absolute top-5 left-5 px-3.5 py-1.5 rounded-full bg-[var(--bg-cream)]/95 backdrop-blur text-[10px] tracking-[0.28em] uppercase font-medium">
                      {cat.featured.tag}
                    </span>
                    <span className="absolute top-5 right-5 px-3.5 py-1.5 rounded-full bg-[var(--accent)] text-[var(--bg-cream)] font-display text-base leading-none">
                      €{cat.featured.price}
                    </span>
                  </motion.div>
                  <div className="mt-7">
                    <h3 className="font-display text-[clamp(1.8rem,3vw,2.6rem)] mb-2 leading-tight">{cat.featured.name}</h3>
                    <p className="text-muted text-[15px] leading-[1.75] max-w-[520px]">{cat.featured.description}</p>
                  </div>
                </div>

                <div className="col-span-12 lg:col-span-5">
                  <ul className="divide-y divide-[var(--line-soft)]">
                    {cat.items.map((it, i) => (
                      <li key={i} className="py-5">
                        <div className="flex items-baseline gap-3">
                          <h4 className="font-display text-xl flex-shrink-0">{it.name}</h4>
                          <span className="flex-1 border-b border-dotted border-[var(--line)] translate-y-[-3px]" />
                          <p className="font-display text-lg whitespace-nowrap">€{it.price}</p>
                        </div>
                        <p className="text-muted text-[13.5px] mt-1 leading-relaxed max-w-[420px]">{it.description}</p>
                        {it.tag && <span className="font-script text-base text-[var(--accent)]">— {it.tag}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </motion.section>
      </AnimatePresence>

      <Closing />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative pt-28 md:pt-36 pb-10 md:pb-14 overflow-hidden">
      <BigLeaf className="absolute -top-12 -right-12 w-44 h-72 text-[var(--bg-moss)] opacity-70 -rotate-12 hidden md:block" />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-12 gap-x-10 gap-y-8 items-end">
          <div className="col-span-12 lg:col-span-7">
            <p className="script-label mb-3">— the menu</p>
            <h1 className="display text-[clamp(2.8rem,7.4vw,6.8rem)]">
              Small plates, <em>made by hand</em>, written down in order.
            </h1>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <p className="text-muted text-[15px] leading-[1.85] max-w-[400px]">
              Five short chapters from the kitchen — coffee, bakery, desserts, breakfast, and what this week's market arrived with.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function CategoryNav({ active, setActive }: { active: string; setActive: (id: string) => void }) {
  return (
    <section className="surface-cream py-5 md:py-6 sticky top-[64px] md:top-[72px] z-30 border-y border-[var(--line)] backdrop-blur-md bg-[color-mix(in_srgb,var(--bg-cream)_85%,transparent)]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        <div className="flex items-center gap-2 md:gap-3 overflow-x-auto no-scrollbar">
          {data.map((c) => {
            const on = active === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={`inline-flex items-center gap-2 px-4 md:px-5 py-3 rounded-full text-[12px] md:text-[13px] tracking-[0.05em] font-medium transition-all duration-400 shrink-0 ${
                  on
                    ? "bg-[var(--accent)] text-[var(--bg-cream)]"
                    : "bg-[var(--bg-soft)] text-muted hover:bg-[var(--bg-moss)] hover:text-[var(--fg)]"
                }`}
              >
                {c.icon}
                {c.label}
              </button>
            );
          })}
          <Link
            href="/reservations"
            className="ml-auto hidden md:inline-flex items-center gap-1.5 px-5 py-3 rounded-full text-[11px] tracking-[0.22em] uppercase font-medium border border-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg-cream)] transition-all duration-500 shrink-0"
          >
            Reserve <ArrowUpRight size={12} strokeWidth={1.6} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="surface-soft py-24 md:py-32 relative overflow-hidden">
      <LeafSprig className="absolute top-10 left-1/4 w-16 h-44 text-[var(--accent)] opacity-25 hidden md:block" />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="grid grid-cols-12 gap-x-10 gap-y-8 items-center">
            <div className="col-span-12 lg:col-span-7">
              <p className="script-label mb-3">— a small note</p>
              <h3 className="display text-[clamp(2rem,4.6vw,3.6rem)]">
                Prefer to come <em>hungry</em>?
                <br />
                We'll save the seat by the window.
              </h3>
            </div>
            <div className="col-span-12 lg:col-span-4 lg:col-start-9 flex flex-col gap-3">
              <Link href="/reservations" className="btn btn-primary">
                Reserve a table
                <ArrowUpRight size={14} strokeWidth={1.6} />
              </Link>
              <Link href="/contact" className="btn btn-ghost">
                Order for an event
                <ArrowDownRight size={14} strokeWidth={1.6} />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
