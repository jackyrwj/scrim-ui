"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { type ReactNode, useEffect, useState } from "react";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function TileSkeleton({ height = "h-44" }: { height?: string }) {
  return (
    <div
      className={`${height} w-full animate-pulse rounded-xl bg-(--muted)/70`}
      aria-hidden="true"
    />
  );
}

const StatusIsland = dynamic(() => import("@/components/kokonut-ai/status-island"), {
  ssr: false,
  loading: () => <TileSkeleton height="h-44" />,
});

const LiquidGauge = dynamic(() => import("@/components/kokonut-ai/liquid-gauge"), {
  ssr: false,
  loading: () => <TileSkeleton height="h-44" />,
});

const DetentDial = dynamic(() => import("@/components/kokonut-ai/detent-dial"), {
  ssr: false,
  loading: () => <TileSkeleton height="h-44" />,
});

const SplitFlapText = dynamic(() => import("@/components/kokonut-ai/split-flap-text"), {
  ssr: false,
  loading: () => <TileSkeleton height="h-40" />,
});

const LiquidSlider = dynamic(() => import("@/components/kokonut-ai/liquid-slider"), {
  ssr: false,
  loading: () => <TileSkeleton height="h-40" />,
});

const PullCord = dynamic(() => import("@/components/kokonut-ai/pull-cord"), {
  ssr: false,
  loading: () => <TileSkeleton height="h-40" />,
});

const BenchoLiqToggle = dynamic(() => import("@/components/bencho/liq-toggle/Toggle"), {
  ssr: false,
  loading: () => <TileSkeleton height="h-40" />,
});

const BenchoEyeTracker = dynamic(() => import("@/components/bencho/eye-tracker/Watcher"), {
  ssr: false,
  loading: () => <TileSkeleton height="h-40" />,
});

const BenchoDock = dynamic(() => import("@/components/bencho/dock/GlassDock"), {
  ssr: false,
  loading: () => <TileSkeleton height="h-40" />,
});

const TearButton = dynamic(() => import("@/components/kokonut-ai/tear-button"), {
  ssr: false,
  loading: () => <TileSkeleton height="h-40" />,
});

const SlideToConfirm = dynamic(() => import("@/components/kokonut-ai/slide-to-confirm"), {
  ssr: false,
  loading: () => <TileSkeleton height="h-40" />,
});

const HoldButton = dynamic(() => import("@/components/kokonut-ai/hold-button"), {
  ssr: false,
  loading: () => <TileSkeleton height="h-40" />,
});

function LiveLiquidGauge() {
  const [value, setValue] = useState(54);
  const [userControlled, setUserControlled] = useState(false);

  useEffect(() => {
    if (userControlled) return;
    const levels = [74, 42, 82, 58];
    let step = 0;
    const timer = window.setInterval(() => {
      setValue(levels[step % levels.length]);
      step += 1;
    }, 3200);
    return () => window.clearInterval(timer);
  }, [userControlled]);

  return (
    <LiquidGauge
      value={value}
      onValueChange={(next) => {
        setUserControlled(true);
        setValue(next);
      }}
      label="Context"
    />
  );
}

interface BentoTileProps {
  title: string;
  hint: string;
  href: string;
  delay?: number;
  className?: string;
  stageClassName?: string;
  children: ReactNode;
}

function BentoTile({
  title,
  hint,
  href,
  delay = 0,
  className = "",
  stageClassName = "",
  children,
}: BentoTileProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: EASE_OUT }}
      className={`group/tile flex flex-col overflow-hidden rounded-2xl border border-(--border) bg-(--card)/95 shadow-(--shadow-sm) backdrop-blur-md transition-[border-color,box-shadow] duration-200 hover:border-(--foreground)/20 hover:shadow-(--shadow-md) ${className}`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-(--border)/70 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500/80"
          />
          <span className="truncate text-xs font-medium tracking-[-0.01em] text-(--foreground)">
            {title}
          </span>
          <span className="hidden truncate text-[11px] text-(--muted-foreground) sm:inline">
            · {hint}
          </span>
        </div>
        <Link
          href={href}
          className="inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium text-(--muted-foreground) transition-colors hover:bg-(--muted) hover:text-(--foreground)"
        >
          <span>Code</span>
          <ArrowUpRight className="h-3 w-3 transition-transform duration-150 group-hover/tile:translate-x-0.5 group-hover/tile:-translate-y-0.5" />
        </Link>
      </div>

      <div
        className={`relative flex flex-1 items-center justify-center overflow-hidden bg-(--stage)/70 p-5 sm:p-6 ${stageClassName}`}
      >
        {children}
      </div>
    </motion.div>
  );
}

export function HeroBentoShowcase() {
  return (
    <div className="pointer-events-auto mx-auto w-full max-w-[1280px] px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.24, ease: EASE_OUT }}
        className="mb-3 flex items-center justify-between px-1 text-[11px] font-medium text-(--muted-foreground)"
      >
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span>Live Motion Lab — drag, spin, pull, slide &amp; tear directly</span>
        </div>
        <Link
          href="/components"
          className="hidden items-center gap-1 transition-colors hover:text-(--foreground) sm:inline-flex"
        >
          <span>Explore all 141 flagship components</span>
          <ArrowUpRight className="h-3 w-3" />
        </Link>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
        {/* Row 1: Hero Physical Motion Trio */}
        <BentoTile
          title="Status Island"
          hint="Morphing dynamic pill"
          href="/components/status-island"
          delay={0.26}
          className="lg:col-span-4"
          stageClassName="min-h-[260px]"
        >
          <StatusIsland />
        </BentoTile>

        <BentoTile
          title="Liquid Gauge"
          hint="Live waves · drag to fill"
          href="/components/liquid-gauge"
          delay={0.32}
          className="lg:col-span-4"
          stageClassName="min-h-[260px]"
        >
          <LiveLiquidGauge />
        </BentoTile>

        <BentoTile
          title="Detent Dial"
          hint="Drag & spin ticks"
          href="/components/detent-dial"
          delay={0.38}
          className="md:col-span-2 lg:col-span-4"
          stageClassName="min-h-[260px]"
        >
          <DetentDial />
        </BentoTile>

        {/* Row 2: Mechanical & Elastic Controls */}
        <BentoTile
          title="Split Flap Display"
          hint="Auto-cycling mechanical board"
          href="/components/split-flap-text"
          delay={0.42}
          className="lg:col-span-5"
          stageClassName="min-h-[240px]"
        >
          <SplitFlapText
            words={["SCRIM UI", "MOTION LAB", "60FPS CRAFT", "AI PATTERNS"]}
            interval={2400}
          />
        </BentoTile>

        <BentoTile
          title="Liquid Slider"
          hint="Elastic spring scrub"
          href="/components/liquid-slider"
          delay={0.46}
          className="lg:col-span-4"
          stageClassName="min-h-[240px]"
        >
          <div className="w-full max-w-xs">
            <LiquidSlider />
          </div>
        </BentoTile>

        <BentoTile
          title="Pull Cord Switch"
          hint="Pull down to toggle"
          href="/components/pull-cord"
          delay={0.5}
          className="md:col-span-2 lg:col-span-3"
          stageClassName="min-h-[240px]"
        >
          <PullCord />
        </BentoTile>

        {/* Row 3: Bencho Signature Physics Trio */}
        <BentoTile
          title="Liquid Toggle"
          hint="Metaball goo switch · Bencho"
          href="/components/bencho-liq-toggle"
          delay={0.54}
          className="lg:col-span-4"
          stageClassName="bencho-scope min-h-[210px]"
        >
          <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
            <defs>
              <filter id="liq-goo" x="-50%" y="-50%" width="200%" height="200%" colorInterpolationFilters="sRGB">
                <feGaussianBlur in="SourceGraphic" stdDeviation={7} result="smear" />
                <feColorMatrix
                  in="smear"
                  type="matrix"
                  values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10"
                />
              </filter>
            </defs>
          </svg>
          <BenchoLiqToggle />
        </BentoTile>

        <BentoTile
          title="Eye Tracker"
          hint="Follows your cursor · Bencho"
          href="/components/bencho-eye-tracker"
          delay={0.58}
          className="lg:col-span-4"
          stageClassName="bencho-scope min-h-[210px]"
        >
          <BenchoEyeTracker />
        </BentoTile>

        <BentoTile
          title="Magnifying Dock"
          hint="Spring wave dock · Bencho"
          href="/components/bencho-dock"
          delay={0.62}
          className="md:col-span-2 lg:col-span-4"
          stageClassName="bencho-scope min-h-[210px]"
        >
          <BenchoDock />
        </BentoTile>
      </div>
    </div>
  );
}
