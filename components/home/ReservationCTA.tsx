"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarHeart, ArrowUpRight } from "lucide-react";
import Reveal from "../Reveal";
import { BigLeaf, FernSprig, LeafBranch, Sun } from "../Decor";

export default function ReservationCTA() {
  return (
    <section className="relative py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-3 md:px-6">
        <div className="relative rounded-[44px] overflow-hidden p-8 md:p-14 lg:p-20"
             style={{
               background: "linear-gradient(135deg, #c47156 0%, #b9694d 45%, #9a553e 100%)",
             }}>
          <Sun className="absolute -top-10 -right-10 w-56 h-56 text-[#f5e8d2]/35 animate-spin-slow hidden md:block" />
          <BigLeaf className="absolute -bottom-12 -left-10 w-44 h-72 text-[#f5e8d2]/20 -rotate-12 hidden md:block" />
          <FernSprig className="absolute top-8 right-12 w-16 h-44 text-[#f5e8d2]/30 hidden md:block animate-sway" />
          <LeafBranch className="absolute bottom-8 right-20 w-44 h-12 text-[#f5e8d2]/25 hidden md:block" />

          <Reveal>
            <div className="relative grid grid-cols-12 gap-y-10 gap-x-6 lg:gap-x-12 items-center text-[#fcf2dd]">
              {/* LEFT — icon + heading */}
              <div className="col-span-12 lg:col-span-5">
                <motion.div
                  initial={{ scale: 0.7, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
                  className="w-14 h-14 rounded-full bg-[#fcf2dd]/15 border border-[#fcf2dd]/25 flex items-center justify-center mb-7"
                >
                  <CalendarHeart size={20} strokeWidth={1.4} />
                </motion.div>
                <p className="font-script text-[clamp(1.5rem,2.4vw,2rem)] text-[#fcf2dd]/90 mb-3">— join us under the leaves</p>
                <h2 className="display text-[clamp(2.4rem,6vw,5rem)]">
                  Reserve your <em>favourite spot</em>.
                </h2>
              </div>

              {/* CENTER — paragraph */}
              <div className="col-span-12 lg:col-span-4">
                <p className="text-[#fcf2dd]/85 text-[15.5px] leading-[1.85] max-w-[420px]">
                  Choose a window for the morning, a long table for friends, or the corner under the fig tree for a quiet afternoon. We'll keep the seat warm.
                </p>
              </div>

              {/* RIGHT — buttons */}
              <div className="col-span-12 lg:col-span-3 lg:text-right flex flex-col gap-3 items-start lg:items-end">
                <Link href="/reservations" className="btn btn-terra">
                  Book a table
                  <ArrowUpRight size={14} strokeWidth={1.6} />
                </Link>
                <Link
                  href="/contact"
                  className="btn"
                  style={{
                    background: "transparent",
                    color: "#fcf2dd",
                    border: "1px solid rgba(252,242,221,0.55)",
                  }}
                >
                  Contact cafe
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
