"use client";
import { useRef, useState } from "react";
import { motion } from "motion/react";
import NumberFlow from "@number-flow/react";
import { useMotionPreference } from "@/hooks/use-motion-preference";
import { Avatar, Segments } from "./pro-public/primitives";
const names = [
  "Sana Iqbal",
  "Inès Laurent",
  "Tom Reyes",
  "Leo Brandt",
  "Olga Petrova",
  "Maya Okafor",
  "Kai Nakamura",
  "Ruth Adeyemi",
  "Alex Moreau",
  "Joel Sørensen",
  "Dev Patel",
  "Hana Kim",
];
const orders = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  [5, 3, 1, 8, 0, 7, 2, 10, 4, 6, 11, 9],
  [8, 2, 5, 0, 11, 3, 1, 4, 10, 6, 9, 7],
];
export default function Leaderboard() {
  const [period, setPeriod] = useState("Week");
  const old = useRef(orders[0]);
  const own = useRef<HTMLLIElement | null>(null);
  const reduced = useMotionPreference();
  const order = orders[["Week", "Month", "Quarter"].indexOf(period)];
  const rank = order.indexOf(8) + 1;
  const score = (r: number) =>
    (15000 - r * 790) * (["Week", "Month", "Quarter"].indexOf(period) + 1);
  return (
    <div className="w-full max-w-[450px] overflow-hidden rounded-[24px] border border-neutral-200 bg-white font-sans text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="flex flex-wrap items-center justify-between gap-3 border-neutral-100 border-b p-5 dark:border-neutral-800">
        <div>
          <h3 className="text-sm">Closed revenue</h3>
          <p className="mt-0.5 text-[11px] text-neutral-400">Sales team</p>
        </div>
        <Segments
          items={["Week", "Month", "Quarter"]}
          value={period}
          label="Leaderboard period"
          onChange={(v) => {
            old.current = order;
            setPeriod(v);
          }}
        />
      </div>
      <ol
        className="m-0 h-[310px] list-none overflow-auto p-2"
        aria-label={`${period} rankings`}
      >
        {order.map((id, i) => (
          <motion.li
            ref={id === 8 ? own : undefined}
            key={id}
            layout={!reduced}
            transition={{
              type: "spring",
              duration: reduced ? 0 : 0.7,
              bounce: 0,
            }}
            style={{
              position: "relative",
              zIndex: old.current.indexOf(id) > i ? 2 : 1,
            }}
            className={`flex items-center gap-3 rounded-xl px-3 py-3 ${id === 8 ? "bg-violet-50 dark:bg-violet-950/40" : ""}`}
          >
            <span
              className={`flex size-6 shrink-0 items-center justify-center rounded-full text-xs ${i === 0 ? "bg-neutral-900 text-white dark:bg-white dark:text-black" : "text-neutral-400"}`}
            >
              {i + 1}
            </span>
            <Avatar
              name={names[id]}
              className={
                id === 8 ? "bg-violet-600 text-white dark:bg-violet-500" : ""
              }
            />
            <div className="min-w-0 flex-1">
              <span className="text-xs">
                {names[id]}
                {id === 8 && (
                  <span className="ml-1 text-[9px] text-violet-500">You</span>
                )}
              </span>
              <motion.div
                className="mt-2 h-[3px] rounded-full bg-neutral-300 dark:bg-neutral-700"
                animate={{ width: `${100 - i * 5}%` }}
                transition={{ duration: reduced ? 0 : 0.6 }}
              />
            </div>
            <NumberFlow
              value={score(i)}
              format={{
                style: "currency",
                currency: "USD",
                maximumFractionDigits: 0,
              }}
              className="shrink-0 text-xs"
            />
            <span
              className={`w-5 text-right text-[10px] ${id % 2 ? "text-rose-500" : "text-emerald-600"}`}
            >
              {id % 2 ? "▼" : "▲"}
              {(id % 4) + 1}
            </span>
          </motion.li>
        ))}
      </ol>
      <button
        className="mx-2 flex w-[calc(100%-16px)] items-center gap-3 rounded-xl bg-violet-50 px-5 py-3 text-left text-xs dark:bg-violet-950/40"
        onClick={() =>
          own.current?.scrollIntoView({
            behavior: reduced ? "instant" : "smooth",
            block: "nearest",
          })
        }
      >
        <span className="text-neutral-400">{rank}</span>
        <Avatar name="Alex Moreau" className="bg-violet-600 text-white" />
        <span>
          Alex Moreau <small className="text-violet-500">You</small>
        </span>
        <NumberFlow value={score(rank - 1)} prefix="$" className="ml-auto" />
      </button>
      <p className="px-5 py-4 text-[11px] text-neutral-400" aria-live="polite">
        You’re {rank} of 12 · {period.toLowerCase()} rankings
      </p>
    </div>
  );
}
