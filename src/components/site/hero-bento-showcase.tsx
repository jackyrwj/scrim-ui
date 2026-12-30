"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { kokonutAIComponents } from "@/lib/kokonut-ai-catalog";
import { type AutoDemoMode, useAutoDemo } from "@/lib/use-auto-demo";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function TileSkeleton({ height = "h-44" }: { height?: string }) {
  return (
    <div
      className={`${height} w-full animate-pulse rounded-xl bg-(--muted)/70`}
      aria-hidden="true"
    />
  );
}

const AppleActivityCard = dynamic(() => import("@/components/kokonut-ai/apple-activity-card"), {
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

const FlowField = dynamic(() => import("@/components/kokonut-ai/flow-field"), {
  ssr: false,
  loading: () => <TileSkeleton height="h-44" />,
});

const CausticsBackground = dynamic(() => import("@/components/kokonut-ai/caustics-background"), {
  ssr: false,
  loading: () => <TileSkeleton height="h-44" />,
});

const AIVoice = dynamic(() => import("@/components/kokonut-ai/ai-voice"), {
  ssr: false,
  loading: () => <TileSkeleton height="h-44" />,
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

function LiveDetentDial() {
  const [value, setValue] = useState(21);
  const [userControlled, setUserControlled] = useState(false);

  useEffect(() => {
    if (userControlled) return;
    const stops = [24.5, 18.5, 26.5, 22];
    let step = 0;
    const timer = window.setInterval(() => {
      setValue(stops[step % stops.length]);
      step += 1;
    }, 2800);
    return () => window.clearInterval(timer);
  }, [userControlled]);

  return (
    <DetentDial
      value={value}
      onValueChange={(next) => {
        setUserControlled(true);
        setValue(next);
      }}
    />
  );
}

function LiveLiquidSlider() {
  const [value, setValue] = useState(1200);
  const [userControlled, setUserControlled] = useState(false);

  useEffect(() => {
    if (userControlled) return;
    const levels = [1650, 650, 1800, 1050];
    let step = 0;
    const timer = window.setInterval(() => {
      setValue(levels[step % levels.length]);
      step += 1;
    }, 2800);
    return () => window.clearInterval(timer);
  }, [userControlled]);

  return (
    <LiquidSlider
      value={value}
      onValueChange={(next) => {
        setUserControlled(true);
        setValue(next);
      }}
    />
  );
}

interface BentoTileProps {
  title: string;
  hint: string;
  href: string;
  delay?: number;
  autoDemo?: AutoDemoMode;
  className?: string;
  stageClassName?: string;
  children: ReactNode;
}

function BentoTile({
  title,
  hint,
  href,
  delay = 0,
  autoDemo = "none",
  className = "",
  stageClassName = "",
  children,
}: BentoTileProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  useAutoDemo(stageRef, {
    enabled: autoDemo !== "none",
    mode: autoDemo,
    seed: title,
    intervalMs: 2400,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: EASE_OUT }}
      className={`group/tile flex flex-col ${className}`}
    >
      <div
        ref={stageRef}
        className={`relative flex flex-1 items-center justify-center overflow-hidden rounded-[22px] bg-[#f4f5f7] p-5 ring-1 ring-inset ring-black/[0.055] transition-[background-color,box-shadow] duration-300 group-hover/tile:bg-[#eff0f4] group-hover/tile:ring-black/[0.13] sm:p-6 dark:bg-[#131316] dark:ring-white/[0.08] dark:group-hover/tile:bg-[#17171b] dark:group-hover/tile:ring-white/[0.16] ${stageClassName}`}
      >
        {children}
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
        <div className="flex min-w-0 items-center gap-2">
          <span className="truncate text-[13.5px] font-medium tracking-[-0.012em] text-(--foreground)">
            {title}
          </span>
          <span className="hidden truncate text-[11px] text-(--muted-foreground) sm:inline">
            {hint}
          </span>
        </div>
        <Link
          href={href}
          className="inline-flex shrink-0 items-center gap-0.5 text-[11px] font-medium text-(--muted-foreground) transition-colors hover:text-(--foreground)"
        >
          <span>Code</span>
          <ArrowUpRight className="h-3 w-3 transition-transform duration-150 group-hover/tile:translate-x-0.5 group-hover/tile:-translate-y-0.5" />
        </Link>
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
          <span>Explore all {kokonutAIComponents.length} flagship components</span>
          <ArrowUpRight className="h-3 w-3" />
        </Link>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
        {/* Row 1: Hero Physical Motion Trio — Liquid Gauge leads slot #1 */}
        <BentoTile
          title="Liquid Gauge"
          hint="Live waves · drag to fill"
          href="/components/liquid-gauge"
          delay={0.26}
          className="lg:col-span-4"
          stageClassName="min-h-[260px]"
        >
          <LiveLiquidGauge />
        </BentoTile>

        <BentoTile
          title="Caustics Water"
          hint="Real-time shimmering light"
          href="/components/caustics-background"
          delay={0.32}
          className="lg:col-span-4"
          stageClassName="min-h-[260px] !p-0"
        >
          <div className="relative h-[260px] w-full overflow-hidden">
            <CausticsBackground />
          </div>
        </BentoTile>

        <BentoTile
          title="Detent Dial"
          hint="Auto-sweeping · drag to spin"
          href="/components/detent-dial"
          delay={0.38}
          className="md:col-span-2 lg:col-span-4"
          stageClassName="min-h-[260px]"
        >
          <LiveDetentDial />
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
          hint="Auto-breathing · drag to pour"
          href="/components/liquid-slider"
          delay={0.46}
          className="lg:col-span-4"
          stageClassName="min-h-[240px]"
        >
          <div className="w-full max-w-xs">
            <LiveLiquidSlider />
          </div>
        </BentoTile>

        <BentoTile
          title="Pull Cord Switch"
          hint="Auto-toggling · pull to switch"
          href="/components/pull-cord"
          delay={0.5}
          autoDemo="click"
          className="md:col-span-2 lg:col-span-3"
          stageClassName="min-h-[240px]"
        >
          <PullCord />
        </BentoTile>

        {/* Row 3: Always-Alive Shaders & AI Motion Trio */}
        <BentoTile
          title="Flow Field"
          hint="Live particle currents"
          href="/components/flow-field"
          delay={0.54}
          className="lg:col-span-4"
          stageClassName="min-h-[220px] !p-0"
        >
          <div className="relative h-[220px] w-full overflow-hidden">
            <FlowField />
          </div>
        </BentoTile>

        <BentoTile
          title="Apple Activity Rings"
          hint="Animated concentric rings"
          href="/components/apple-activity-card"
          delay={0.58}
          autoDemo="click"
          className="lg:col-span-4"
          stageClassName="min-h-[220px]"
        >
          <AppleActivityCard />
        </BentoTile>

        <BentoTile
          title="AI Voice Waveform"
          hint="Live scrolling audio spectrum"
          href="/components/ai-voice"
          delay={0.62}
          className="md:col-span-2 lg:col-span-4"
          stageClassName="min-h-[220px]"
        >
          <AIVoice />
        </BentoTile>
      </div>
    </div>
  );
}
