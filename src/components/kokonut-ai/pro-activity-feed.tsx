"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import {
  ArrowUp,
  GitMerge,
  MessageSquare,
  Pause,
  Play,
  Plus,
  Rocket,
  UserPlus,
} from "lucide-react";
import { useMotionPreference } from "@/hooks/use-motion-preference";
import { Avatar } from "./pro-public/primitives";
const seeds = [
  {
    name: "Maya Lin",
    action: "merged #412",
    title: "Improve checkout rounding",
    project: "storefront",
    detail: "+128 −42 in 6 files",
    time: "42s",
    icon: GitMerge,
    color: "#8b5cf6",
  },
  {
    name: "Theo Park",
    action: "commented on",
    title: "Pricing copy",
    project: "marketing",
    detail: "“The shorter heading works well.”",
    time: "4m",
    icon: MessageSquare,
    color: "#7299e7",
  },
  {
    name: "Ana Ruiz",
    action: "deployed v2.14",
    title: "to production",
    project: "api",
    detail: "Ready in 38s",
    time: "19m",
    icon: Rocket,
    color: "#659d81",
  },
  {
    name: "Sam Okafor",
    action: "opened #418",
    title: "Fix date picker position",
    project: "storefront",
    detail: "Bug · High priority",
    time: "1h",
    icon: Plus,
    color: "#d28b7a",
  },
  {
    name: "Priya Nair",
    action: "invited a teammate",
    title: "to the workspace",
    project: "workspace",
    detail: "Viewer access to two projects",
    time: "2h",
    icon: UserPlus,
    color: "#828282",
  },
];
export default function ActivityFeed() {
  const [rows, setRows] = useState(seeds.map((s, i) => ({ ...s, id: i })));
  const [pending, setPending] = useState<typeof rows>([]);
  const [paused, setPaused] = useState(false);
  const id = useRef(5);
  const reading = useRef(false);
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const reduced = useMotionPreference();
  const next = () => {
    const n = id.current++;
    return { ...seeds[n % 5], id: n, time: "now" };
  };
  const arrive = () => {
    const item = next();
    if (reading.current) setPending((p) => [item, ...p].slice(0, 8));
    else setRows((p) => [item, ...p].slice(0, 7));
  };
  useEffect(() => {
    if (paused || reduced || !visible) return;
    const timer = setInterval(() => {
      if (!document.hidden) arrive();
    }, 4200);
    return () => clearInterval(timer);
  }, [paused, reduced, visible]);
  return (
    <div
      ref={ref}
      className="w-full max-w-[400px] rounded-2xl border border-neutral-200 bg-white p-1.5 font-sans text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
    >
      <div className="flex items-center gap-2 px-3 py-3">
        <h3 className="text-xs">Activity</h3>
        <span className="text-[10px] text-neutral-400">
          {paused ? "Paused" : "Live"}
        </span>
        <button
          aria-label={paused ? "Resume feed" : "Pause feed"}
          aria-pressed={paused}
          onClick={() => setPaused((v) => !v)}
          className="ml-auto p-1 text-neutral-400"
        >
          {paused ? <Play size={12} /> : <Pause size={12} />}
        </button>
      </div>
      <div
        onMouseEnter={() => (reading.current = true)}
        onMouseLeave={() => (reading.current = false)}
        onFocusCapture={() => (reading.current = true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node))
            reading.current = false;
        }}
        tabIndex={0}
        aria-label="Recent activity"
        className="relative max-h-[400px] overflow-auto rounded-xl border border-neutral-100 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900"
      >
        <AnimatePresence initial={false}>
          {pending.length > 0 && (
            <motion.button
              key="new"
              initial={{ opacity: 0, y: reduced ? 0 : -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setRows((old) => [...pending, ...old].slice(0, 7));
                setPending([]);
              }}
              className="sticky top-2 z-20 mx-auto mt-2 flex items-center gap-1 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[10px] shadow-sm dark:border-neutral-700 dark:bg-neutral-800"
            >
              <ArrowUp size={11} />
              {pending.length} new events
            </motion.button>
          )}
        </AnimatePresence>
        <motion.ul layout={!reduced} className="m-0 list-none p-1">
          <AnimatePresence initial={false} mode="popLayout">
            {rows.map((row) => {
              const Icon = row.icon;
              return (
                <motion.li
                  key={row.id}
                  layout={!reduced}
                  initial={{ opacity: 0, y: reduced ? 0 : -18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.3 }}
                  className="flex items-start gap-3 rounded-lg px-2 py-3"
                >
                  <div className="relative">
                    <Avatar name={row.name} />
                    <span
                      className="absolute -right-1 -bottom-1 rounded-full bg-white p-0.5 dark:bg-neutral-950"
                      style={{ color: row.color }}
                    >
                      <Icon size={10} />
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11px]">
                      <strong className="font-medium">{row.name}</strong>
                      <span className="text-neutral-500"> {row.action} </span>
                      {row.title}
                    </p>
                    <p className="mt-1 truncate text-[10px] text-neutral-400">
                      <span className="mr-1 rounded bg-neutral-100 px-1 dark:bg-neutral-800">
                        {row.project}
                      </span>
                      {row.detail}
                    </p>
                  </div>
                  <span className="shrink-0 text-[10px] text-neutral-400">
                    {row.time}
                  </span>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </div>
      <button
        onClick={arrive}
        className="mx-auto my-2 block text-[10px] text-neutral-400"
      >
        Add demo event
      </button>
    </div>
  );
}
