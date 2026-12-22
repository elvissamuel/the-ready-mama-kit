"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "#story", label: "Why this kit" },
  { href: "#inside", label: "What’s inside" },
  { href: "#love", label: "Why moms love it" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 24);
  });

  return (
  <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,backdrop-filter] duration-500 ${
        scrolled || open
          ? "border-b border-plum/5 bg-cream/80 shadow-sm backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <Link
          href="/"
          className="font-display text-lg font-semibold tracking-tight text-plum md:text-xl"
        >
          The Ready Mama Kit
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-plum/70 transition-colors hover:text-coral"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <motion.a
            href="#buy"
            className="hidden rounded-full bg-plum px-5 py-2.5 text-sm font-semibold text-cream shadow-lg shadow-plum/20 md:inline-flex"
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.98 }}
          >
            Buy Now
          </motion.a>
          <button
            type="button"
            className="inline-flex rounded-full border border-plum/10 bg-white/60 p-2.5 text-plum md:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <motion.div
        initial={false}
        animate={open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        className="overflow-hidden border-b border-plum/5 bg-cream/95 backdrop-blur-xl md:hidden"
      >
        <ul className="flex flex-col gap-1 px-5 pb-5">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block rounded-xl px-3 py-3 text-sm font-medium text-plum/80"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#buy"
              className="mt-2 block rounded-full bg-plum px-4 py-3 text-center text-sm font-semibold text-cream"
              onClick={() => setOpen(false)}
            >
              Buy Now
            </a>
          </li>
        </ul>
      </motion.div>
    </header>
  );
}