"use client";

import { useState } from "react";
import { ArrowLeftRight, Eye, EyeOff, RotateCcw, Sparkles, Compass, Zap } from "lucide-react";

import ElementAlongPath, {
  ElementAlongPathItem,
} from "@/components/fancy/components/blocks/element-along-svg-path";
import { cn } from "@/lib/utils";

type PathPresetKey = "wave" | "infinity" | "track";

const PATH_PRESETS: Record<
  PathPresetKey,
  {
    label: string;
    path: string;
    duration: number;
  }
> = {
  wave: {
    label: "Wave",
    path: "M 36 132 C 110 28, 175 162, 235 88 C 285 28, 335 128, 384 56",
    duration: 4,
  },
  infinity: {
    label: "Infinity",
    path: "M 210 95 C 210 38, 344 38, 344 95 C 344 152, 210 152, 210 95 C 210 38, 76 38, 76 95 C 76 152, 210 152, 210 95 Z",
    duration: 5.4,
  },
  track: {
    label: "Track",
    path: "M 110 42 L 310 42 A 53 53 0 0 1 310 148 L 110 148 A 53 53 0 0 1 110 42 Z",
    duration: 4.8,
  },
};

const NODES = [
  {
    id: "prompt",
    label: "Prompt",
    icon: Sparkles,
    accent: "bg-sky-500/15 text-sky-600 border-sky-500/30 dark:text-sky-300 dark:border-sky-400/30",
    dot: "bg-sky-500",
  },
  {
    id: "route",
    label: "Route",
    icon: Compass,
    accent: "bg-violet-500/15 text-violet-600 border-violet-500/30 dark:text-violet-300 dark:border-violet-400/30",
    dot: "bg-violet-500",
  },
  {
    id: "stream",
    label: "Stream",
    icon: Zap,
    accent: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30 dark:text-emerald-300 dark:border-emerald-400/30",
    dot: "bg-emerald-500",
  },
] as const;

export default function ElementAlongPathDemo() {
  const [preset, setPreset] = useState<PathPresetKey>("infinity");
  const [direction, setDirection] = useState<"normal" | "reverse">("normal");
  const [showPath, setShowPath] = useState(true);
  const [speedMultiplier, setSpeedMultiplier] = useState<1 | 1.5 | 0.5>(1);
  const [selectedNode, setSelectedNode] = useState<string>("Prompt");
  const [replayKey, setReplayKey] = useState(0);

  const current = PATH_PRESETS[preset];
  const duration = Number((current.duration / speedMultiplier).toFixed(2));

  return (
    <div className="flex w-full max-w-[440px] flex-col items-center gap-3 select-none">
      {/* Top interactive toolbar */}
      <div className="flex w-full flex-wrap items-center justify-between gap-2 px-1">
        <div
          className="inline-flex items-center rounded-full border border-(--border) bg-(--card) p-0.5 shadow-(--shadow-sm)"
          role="tablist"
          aria-label="SVG path preset"
        >
          {(Object.keys(PATH_PRESETS) as PathPresetKey[]).map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={preset === key}
              onClick={() => setPreset(key)}
              className={cn(
                "rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                preset === key
                  ? "bg-(--foreground) text-(--background)"
                  : "text-(--muted-foreground) hover:text-(--foreground)",
              )}
            >
              {PATH_PRESETS[key].label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setDirection((d) => (d === "normal" ? "reverse" : "normal"))}
            title="Toggle path direction"
            className="inline-flex items-center gap-1 rounded-full border border-(--border) bg-(--card) px-2.5 py-1 text-[11px] font-medium text-(--foreground) shadow-(--shadow-sm) transition-colors hover:bg-(--muted)"
          >
            <ArrowLeftRight className="h-3 w-3 text-(--muted-foreground)" />
            <span>{direction === "normal" ? "Fwd" : "Rev"}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setSpeedMultiplier((s) => (s === 1 ? 1.5 : s === 1.5 ? 0.5 : 1))
            }
            title="Cycle playback speed"
            className="inline-flex items-center rounded-full border border-(--border) bg-(--card) px-2.5 py-1 font-mono text-[11px] font-medium text-(--foreground) shadow-(--shadow-sm) transition-colors hover:bg-(--muted)"
          >
            {speedMultiplier}x
          </button>

          <button
            type="button"
            onClick={() => setShowPath((v) => !v)}
            title={showPath ? "Hide SVG guide path" : "Show SVG guide path"}
            aria-label={showPath ? "Hide SVG guide path" : "Show SVG guide path"}
            className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-(--border) bg-(--card) text-(--muted-foreground) shadow-(--shadow-sm) transition-colors hover:text-(--foreground)"
          >
            {showPath ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
          </button>

          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            title="Replay path animation"
            aria-label="Replay path animation"
            className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-(--border) bg-(--card) text-(--muted-foreground) shadow-(--shadow-sm) transition-colors hover:text-(--foreground)"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Motion stage — fixed 420x190 coordinates match CSS offset-path pixel space */}
      <div className="relative flex w-full items-center justify-center overflow-hidden rounded-2xl border border-(--border) bg-(--card) shadow-(--shadow-sm)">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, var(--border) 1px, transparent 0)",
            backgroundSize: "16px 16px",
          }}
        />

        <div className="relative h-[190px] w-[420px] shrink-0">
          {showPath && (
            <svg
              aria-hidden="true"
              viewBox="0 0 420 190"
              className="pointer-events-none absolute inset-0 h-full w-full text-(--muted-foreground)/25"
            >
              <path
                d={current.path}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            </svg>
          )}

          <ElementAlongPath
            key={`${preset}-${direction}-${speedMultiplier}-${replayKey}`}
            path={current.path}
            pathId={`element-path-${preset}`}
            showPath={false}
            viewBox="0 0 420 190"
            width={420}
            height={190}
            animationType="auto"
            direction={direction}
            duration={duration}
            className="h-[190px] w-[420px]"
          >
            {NODES.map((node, index) => {
              const Icon = node.icon;
              return (
                <ElementAlongPathItem
                  key={node.id}
                  startOffset={0}
                  transition={{
                    duration,
                    repeat: Infinity,
                    ease: "linear",
                    delay: index * (duration / NODES.length),
                  }}
                  className="pointer-events-auto"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedNode(node.label)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium backdrop-blur-md transition-transform duration-200 hover:scale-110",
                      "bg-(--background)/90 shadow-(--shadow-sm)",
                      node.accent,
                      selectedNode === node.label && "ring-2 ring-(--foreground)/20",
                    )}
                  >
                    <span className={cn("h-1.5 w-1.5 rounded-full", node.dot)} />
                    <Icon className="h-3 w-3" />
                    <span>{node.label}</span>
                  </button>
                </ElementAlongPathItem>
              );
            })}
          </ElementAlongPath>
        </div>

        {/* Status badge */}
        <div className="pointer-events-none absolute right-2.5 bottom-2 flex items-center gap-1.5 rounded-full border border-(--border) bg-(--background)/85 px-2.5 py-0.5 text-[10px] text-(--muted-foreground) backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span>
            {selectedNode} · {current.label} ({duration}s)
          </span>
        </div>
      </div>
    </div>
  );
}
