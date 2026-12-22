"use client";

import { Reveal } from "@/components/landing/Reveal";
import { kitItems } from "@/lib/kit-data";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  BookOpen,
  ChevronDown,
  ClipboardList,
  HeartHandshake,
  UtensilsCrossed,
} from "lucide-react";
import { useState } from "react";

const icons = {
  book: BookOpen,
  utensils: UtensilsCrossed,
  chart: ClipboardList,
  alert: AlertCircle,
  heart: HeartHandshake,
} as const;

export function KitContents() {
  const [activeId, setActiveId] = useState<string>(kitItems[0].id);
  const reduceMotion = useReducedMotion();

  return (
    <section id="inside" className="relative py-20 md:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-plum/10 to-transparent" />
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-sage">
            Everything you get
          </p>
          <h2 className="font-display mt-3 max-w-2xl text-3xl font-semibold text-plum md:text-5xl">
            Here is everything inside your kit
          </h2>
          <p className="mt-4 max-w-2xl text-plum/70">
            Tap each item to explore. Designed for your phone, your market, and
            your clinic visits.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <Reveal delay={0.05} className="space-y-3">
            {kitItems.map((item, index) => {
              const Icon = icons[item.icon];
              const isActive = activeId === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`group w-full rounded-2xl border p-4 text-left transition-colors md:p-5 ${
                    isActive
                      ? "border-coral/30 bg-white shadow-lg shadow-coral/10"
                      : "border-plum/10 bg-white/60 hover:border-plum/20 hover:bg-white"
                  }`}
                  whileHover={reduceMotion ? undefined : { y: -2 }}
                  layout={reduceMotion ? false : true}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        isActive
                          ? "bg-coral text-white"
                          : "bg-plum/5 text-plum group-hover:bg-plum/10"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <motion.div className="min-w-0 flex-1">
                      <motion.div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-plum/40">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="rounded-full bg-sage/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-sage">
                          {item.badge}
                        </span>
                      </motion.div>
                      <p className="mt-1 font-semibold text-plum">{item.title}</p>
                    </motion.div>
                    <ChevronDown
                      className={`mt-1 h-5 w-5 shrink-0 text-plum/40 transition-transform ${
                        isActive ? "rotate-180 text-coral" : ""
                      }`}
                    />
                  </div>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.p
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden pl-[3.75rem] pr-8 pt-3 text-sm leading-relaxed text-plum/70"
                      >
                        {item.description}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </Reveal>

          <Reveal delay={0.1} direction="left">
            <motion.div
              key={activeId}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="sticky top-28 overflow-hidden rounded-3xl border border-plum/10 bg-plum text-cream shadow-2xl shadow-plum/20"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(107,127,60,0.35),transparent_50%)]" />
              <div className="relative p-8 md:p-10">
                <p className="text-sm font-medium text-cream/70">Featured guide</p>
                <h3 className="font-display mt-2 text-2xl font-semibold md:text-3xl">
                  {kitItems.find((k) => k.id === activeId)?.title}
                </h3>
                <p className="mt-4 leading-relaxed text-cream/85">
                  {kitItems.find((k) => k.id === activeId)?.description}
                </p>
                <ul className="mt-8 space-y-3 text-sm text-cream/80">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                    Instant PDF &amp; mobile-ready formats
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                    Practical for real African homes &amp; hospitals
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                    Keep forever—no subscription
                  </li>
                </ul>
                <a
                  href="#buy"
                  className="mt-10 inline-flex rounded-full bg-cream px-6 py-3 text-sm font-semibold text-plum transition hover:bg-white"
                >
                  Unlock full bundle
                </a>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}