"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { useState } from "react";

export function FloatingBuy() {
  const { scrollY } = useScroll();
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => {
    setVisible(v > 480);
  });

  if (!visible) return null;

  return (
    <motion.div
      className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2 md:hidden"
      initial={reduceMotion ? false : { y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 380, damping: 28 }
      }
    >
      <a
        href="#buy"
        className="flex items-center gap-2 rounded-full bg-plum px-6 py-3.5 text-sm font-semibold text-cream shadow-xl shadow-plum/30"
      >
        Buy Now
      </a>
    </motion.div>
  );
}