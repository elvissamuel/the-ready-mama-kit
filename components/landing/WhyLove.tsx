"use client";

import { Reveal } from "@/components/landing/Reveal";
import { highlights } from "@/lib/kit-data";
import { motion, useReducedMotion } from "framer-motion";
import { Globe2, Smartphone, Zap } from "lucide-react";

const icons = {
  smartphone: Smartphone,
  globe: Globe2,
  zap: Zap,
} as const;

export function WhyLove() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="love" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-coral">
            Why moms love this kit
          </p>
          <h2 className="font-display mt-3 max-w-2xl text-3xl font-semibold text-plum md:text-5xl">
            Built for real life—not perfect Pinterest pregnancies
          </h2>
        </Reveal>

        <motion.div
          className="mt-12 grid gap-6 md:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {highlights.map((card, i) => {
            const Icon = icons[card.icon];
            return (
              <motion.article
                key={card.title}
                variants={{
                  hidden: { opacity: 0, y: 28 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className="group relative overflow-hidden rounded-3xl border border-plum/10 bg-white p-8 shadow-sm"
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -6, boxShadow: "0 24px 48px -12px rgba(74,55,40,0.18)" }
                }
              >
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br from-coral/20 to-sage/20 blur-xl transition-opacity group-hover:opacity-100" />
                <div className="relative">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-plum/5 text-plum">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold text-plum">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-plum/70 md:text-base">
                    {card.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}