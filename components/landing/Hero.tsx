"use client";

import { heroPills } from "@/lib/kit-data";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import Image from "next/image";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="hero-mesh pointer-events-none absolute inset-0" aria-hidden />
      <div className="hero-grain pointer-events-none absolute inset-0 opacity-40" aria-hidden />

      {!reduceMotion && (
        <>
          <motion.div
            className="blob blob-a absolute -left-20 top-24 h-72 w-72 rounded-full bg-coral/30 blur-3xl"
            animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="blob blob-b absolute -right-16 top-40 h-80 w-80 rounded-full bg-sage/35 blur-3xl"
            animate={{ x: [0, -25, 0], y: [0, 25, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}

      <motion.div
        className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-14"
        variants={reduceMotion ? undefined : container}
        initial={reduceMotion ? false : "hidden"}
        animate={reduceMotion ? undefined : "show"}
      >
        <div>
          {/* <motion.div
            variants={reduceMotion ? undefined : item}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-plum/10 bg-white/70 px-4 py-2 text-xs font-medium text-plum/80 shadow-sm backdrop-blur-sm md:text-sm"
          >
            <ShieldCheck className="h-4 w-4 text-sage" aria-hidden />
            WHO-aligned guidance · Tailored for African kitchens & clinics
          </motion.div> */}

          <motion.h1
            variants={reduceMotion ? undefined : item}
            className="font-display max-w-xl text-4xl font-semibold leading-[1.06] tracking-tight text-plum md:text-5xl lg:text-6xl"
          >
            Your pregnancy-to-postpartum{" "}
            <span className="bg-gradient-to-r from-coral via-sage to-plum bg-clip-text text-transparent italic">
              starter kit
            </span>
          </motion.h1>

          <motion.p
            variants={reduceMotion ? undefined : item}
            className="mt-6 max-w-xl text-lg leading-relaxed text-plum/75 md:text-xl"
          >
            Birth Prep Playbook + Local Meal Guide + Newborn Tracker + Doctor
            Question Cards + Partner Cheat Sheet—everything you need for a safe
            pregnancy, smooth hospital delivery, and stress-free recovery on your
            phone.
          </motion.p>

          <motion.div
            variants={reduceMotion ? undefined : item}
            className="mt-8 flex flex-wrap gap-2"
          >
            {heroPills.map((pill) => (
              <motion.span
                key={pill}
                className="rounded-full border border-plum/10 bg-white/60 px-3 py-1.5 text-xs font-medium text-plum/80 backdrop-blur-sm md:text-sm"
                whileHover={reduceMotion ? undefined : { y: -2, scale: 1.02 }}
              >
                {pill}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            variants={reduceMotion ? undefined : item}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <motion.a
              href="#buy"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-coral px-8 py-4 text-base font-semibold text-white shadow-xl shadow-coral/30"
              whileHover={reduceMotion ? undefined : { scale: 1.02, y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              Get the Survival Kit
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </motion.a>
            <a
              href="#inside"
              className="inline-flex items-center justify-center rounded-full border border-plum/15 bg-white/50 px-8 py-4 text-base font-semibold text-plum backdrop-blur-sm transition-colors hover:border-plum/25 hover:bg-white/80"
            >
              See what’s inside
            </a>
          </motion.div>

          <motion.div
            variants={reduceMotion ? undefined : item}
            className="mt-12 grid gap-3 sm:grid-cols-3"
          >
            {[
              { value: "5", label: "Essential guides in one bundle" },
              { value: "14", label: "Days of local meal planning" },
              { value: "6 wks", label: "Recovery tracking built in" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/60 bg-white/50 p-4 backdrop-blur-md transition-transform hover:-translate-y-1 md:p-5"
              >
                <p className="font-display text-2xl font-semibold text-plum md:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-plum/65 md:text-sm">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          variants={reduceMotion ? undefined : item}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <motion.div
            className="relative"
            whileHover={reduceMotion ? undefined : { y: -4 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
          >
            <div
              className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-coral/25 via-sage/20 to-plum/15 blur-sm"
              aria-hidden
            />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-plum/10 bg-white/40 shadow-2xl shadow-plum/15 ring-1 ring-white/60">
              <div className="relative aspect-[4/5] w-full sm:aspect-[5/6]">
                <Image
                  src="/hero-maternal.jpg"
                  alt="Expectant mother resting peacefully, representing calm pregnancy preparation"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-plum/55 via-plum/10 to-transparent"
                  aria-hidden
                />
                <p className="absolute bottom-5 left-5 right-5 text-sm font-medium leading-snug text-cream/95 md:text-base">
                  Real guidance for real mothers—from first clinic visit through
                  your first weeks at home.
                </p>
              </div>
            </div>

            {!reduceMotion && (
              <motion.div
                className="absolute -bottom-4 -left-3 rounded-2xl border border-white/70 bg-white/90 px-4 py-3 shadow-lg backdrop-blur-md md:-left-6"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.55, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-display text-lg font-semibold text-plum">5-in-1</p>
                <p className="text-xs text-plum/65">Digital survival bundle</p>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}