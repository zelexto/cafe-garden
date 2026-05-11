"use client";

import { Coffee, Leaf, Sprout, Sofa } from "lucide-react";
import Reveal from "../Reveal";
import { CurveDivider, LeafBranch } from "../Decor";

const features = [
  {
    icon: <Coffee size={22} strokeWidth={1.4} />,
    label: "Specialty Coffee",
    body: "Single-origin beans rested fourteen days, poured by hand. Each cup, a small ritual.",
  },
  {
    icon: <Sprout size={22} strokeWidth={1.4} />,
    label: "Natural Ingredients",
    body: "Garden herbs, organic dairy, stone-milled flour. We source small, we cook honest.",
  },
  {
    icon: <Leaf size={22} strokeWidth={1.4} />,
    label: "Homemade Goodness",
    body: "Croissants folded daily, jams stirred at dawn. Recipes that taste of a real kitchen.",
  },
  {
    icon: <Sofa size={22} strokeWidth={1.4} />,
    label: "Cozy Ambience",
    body: "Wooden tables, soft music, a quiet ceiling of plants. A room you don't want to leave.",
  },
];

export default function ExperienceStrip() {
  return (
    <section className="relative">
      <div className="text-[var(--bg-olive)]">
        <CurveDivider />
      </div>

      <div className="relative bg-[var(--bg-olive)] text-[var(--bg-cream)] overflow-hidden">
        <LeafBranch className="absolute top-12 -left-12 w-72 h-20 text-[var(--bg-cream)]/15 hidden md:block" />
        <LeafBranch className="absolute bottom-16 -right-12 w-72 h-20 text-[var(--bg-cream)]/15 hidden md:block -scale-x-100" />

        <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 py-20 md:py-28">
          <Reveal>
            <div className="text-center mb-14 md:mb-20">
              <p className="script-label text-[var(--bg-cream)]/80 mb-3" style={{ color: "rgba(250,245,233,0.85)" }}>— what makes us, us</p>
              <h2 className="display text-[clamp(2.4rem,5.4vw,4.8rem)]">
                A quiet kind of <em>luxury</em>.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 lg:gap-14">
            {features.map((f, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="text-center md:text-left">
                  <div className="w-14 h-14 rounded-full bg-[var(--bg-cream)]/12 border border-[var(--bg-cream)]/20 flex items-center justify-center mb-6 mx-auto md:mx-0">
                    {f.icon}
                  </div>
                  <h3 className="font-display text-2xl leading-tight mb-3">{f.label}</h3>
                  <p className="text-[var(--bg-cream)]/75 text-[14.5px] leading-[1.8] max-w-[300px] mx-auto md:mx-0">
                    {f.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="text-[var(--bg-olive)] rotate-180">
        <CurveDivider />
      </div>
    </section>
  );
}
