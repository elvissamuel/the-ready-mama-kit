"use client";

import { Reveal } from "@/components/landing/Reveal";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";

export function FinalCta() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="buy" className="relative scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-plum/10 bg-gradient-to-br from-plum via-[#3d2e24] to-[#2a2118] px-8 py-14 text-center shadow-2xl shadow-plum/25 md:px-16 md:py-20">
            {!reduceMotion && (
              <motion.div
                className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-coral/30 blur-3xl"
                animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.6, 0.4] }}
                transition={{ duration: 8, repeat: Infinity }}
              />
            )}
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/10 px-4 py-1.5 text-xs font-medium text-cream/90">
                <Sparkles className="h-3.5 w-3.5" aria-hidden />
                Instant digital download
              </span>
              <h2 className="font-display mx-auto mt-6 max-w-2xl text-3xl font-semibold text-cream md:text-5xl">
                Step into motherhood with confidence
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-cream/80 md:text-lg">
                Click Buy Now to download your Survival Kit today—playbooks,
                meal guides, trackers, and emergency cards ready on your phone
                when you need them most.
              </p>
              <motion.a
                href="#"
                aria-label="Buy the Ready Mama Kit"
                className="mt-10 inline-flex items-center justify-center rounded-full bg-coral px-10 py-4 text-lg font-semibold text-white shadow-xl shadow-black/20"
                whileHover={reduceMotion ? undefined : { scale: 1.03, y: -2 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              >
                Buy Now
              </motion.a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}