"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import SlideTextButton from "@/components/ui/slide-text-button";

const ROTATING_PHRASES = [
  "better AI interfaces",
  "tactile micro-interactions",
  "physics-driven motion",
  "living design systems",
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

type PhrasePhase = "in" | "out" | "enter";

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
  const [phase, setPhase] = useState<PhrasePhase>("in");

  useEffect(() => {
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let holdTimer: number | null = null;
    let swapTimer: number | null = null;
    let raf1: number | null = null;
    let raf2: number | null = null;

    const clearAll = () => {
      if (holdTimer !== null) window.clearTimeout(holdTimer);
      if (swapTimer !== null) window.clearTimeout(swapTimer);
      if (raf1 !== null) window.cancelAnimationFrame(raf1);
      if (raf2 !== null) window.cancelAnimationFrame(raf2);
      holdTimer = null;
      swapTimer = null;
      raf1 = null;
      raf2 = null;
    };

    const scheduleNext = () => {
      clearAll();
      if (document.visibilityState !== "visible") return;

      holdTimer = window.setTimeout(() => {
        if (document.visibilityState !== "visible") return;

        if (reducedMotion) {
          setIndex((prev) => (prev + 1) % ROTATING_PHRASES.length);
          scheduleNext();
          return;
        }

        setPhase("out");
        swapTimer = window.setTimeout(() => {
          if (document.visibilityState !== "visible") {
            setPhase("in");
            return;
          }
          setIndex((prev) => (prev + 1) % ROTATING_PHRASES.length);
          setPhase("enter");
          raf1 = window.requestAnimationFrame(() => {
            raf2 = window.requestAnimationFrame(() => {
              setPhase("in");
              scheduleNext();
            });
          });
        }, 220);
      }, 2800);
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        setPhase("in");
        scheduleNext();
      } else {
        clearAll();
        setPhase("in");
      }
    };

    scheduleNext();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      clearAll();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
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
        className="display-title display-title--hero relative z-10 text-4xl leading-[1.12] font-semibold tracking-[-0.04em] sm:text-6xl"
      >
        <span className="block">Design and build{" "}</span>
        <span className="mt-1 block h-[1.24em] w-full overflow-hidden">
          <span
            className="display-title--hero block whitespace-nowrap pb-[0.08em] will-change-transform"
            style={
              phase === "out"
                ? {
                    transform: "translate3d(0, -55%, 0)",
                    opacity: 0,
                    transition:
                      "transform 220ms cubic-bezier(0.4, 0, 1, 1), opacity 180ms ease-in",
                  }
                : phase === "enter"
                  ? {
                      transform: "translate3d(0, 55%, 0)",
                      opacity: 0,
                      transition: "none",
                    }
                  : {
                      transform: "translate3d(0, 0, 0)",
                      opacity: 1,
                      transition:
                        "transform 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease-out",
                    }
            }
          >
            {ROTATING_PHRASES[index]}
          </span>
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.14, ease: EASE_OUT }}
        className="relative z-0 mx-auto mt-3 max-w-2xl text-balance text-base leading-7 text-(--muted-foreground) sm:text-lg sm:leading-8"
      >
        Copy-ready motion &amp; AI React components, complete agent patterns, and{" "}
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
      </motion.div>
    </div>
  );
}
