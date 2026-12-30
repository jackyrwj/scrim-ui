"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import SlideTextButton from "@/components/ui/slide-text-button";

const ROTATING_PHRASES = [
  "better AI interfaces",
  "tactile micro-interactions",
  "physics-driven motion",
  "living design systems",
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function HeroAnimatedHeader({
  designSystemsCount,
  figmaCount,
  componentCount,
}: {
  designSystemsCount: number;
  figmaCount: number;
  componentCount: number;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ROTATING_PHRASES.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="mx-auto max-w-4xl text-center">
      <motion.div
        initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.45, ease: EASE_OUT }}
        className="pointer-events-auto mb-5 flex justify-center"
      >
        <Link
          href="/design-systems"
          className="group inline-flex items-center gap-2 rounded-full border border-(--border) bg-(--card)/85 px-3.5 py-1.5 text-xs font-medium text-(--muted-foreground) shadow-(--shadow-sm) backdrop-blur-md transition-all duration-200 hover:border-(--foreground)/25 hover:text-(--foreground)"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span>
            Design Systems Hub · {designSystemsCount} systems &amp; {figmaCount} Figma kits
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.55, delay: 0.06, ease: EASE_OUT }}
        className="display-title display-title--hero relative z-10 text-4xl leading-[1.08] font-semibold tracking-[-0.04em] sm:text-6xl"
      >
        <span className="block">Design and build</span>
        <span className="relative mt-1 inline-flex h-[1.2em] w-full items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={ROTATING_PHRASES[index]}
              initial={{ y: "85%", opacity: 0, filter: "blur(6px)" }}
              animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
              exit={{ y: "-85%", opacity: 0, filter: "blur(6px)" }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="display-title--hero inline-block pb-[0.08em]"
            >
              {ROTATING_PHRASES[index]}
            </motion.span>
          </AnimatePresence>
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.14, ease: EASE_OUT }}
        className="relative z-0 mx-auto mt-3 max-w-2xl text-balance text-base leading-7 text-(--muted-foreground) sm:text-lg sm:leading-8"
      >
        Copy-ready motion &amp; AI React components, complete agent patterns, browser tools, and{" "}
        {designSystemsCount} official design systems in one workspace.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2, ease: EASE_OUT }}
        className="pointer-events-auto mt-6 flex flex-wrap items-center justify-center gap-3"
      >
        <SlideTextButton
          href="/components"
          text="Browse Components"
          hoverText={`Explore ${componentCount} Flagship Components →`}
          className="h-11 rounded-full px-6 text-sm shadow-(--shadow-md) md:min-w-52"
        />
        <SlideTextButton
          href="/design-systems"
          text="Design Systems Hub"
          hoverText={`${designSystemsCount} Official Systems →`}
          variant="ghost"
          className="h-11 rounded-full border-(--border) bg-(--card)/85 px-6 text-sm shadow-(--shadow-sm) backdrop-blur-md md:min-w-52"
        />
      </motion.div>
    </div>
  );
}
