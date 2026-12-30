"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import NumberFlow from "@number-flow/react";
import { ArrowRight, X } from "lucide-react";
import { useMotionPreference } from "@/hooks/use-motion-preference";
import { Action, Segments } from "./pro-public/primitives";
export default function TrialStatusBanner({
  daysLeft = 4,
}: {
  daysLeft?: number;
}) {
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [billing, setBilling] = useState("Yearly");
  const [continued, setContinued] = useState(false);
  const reduced = useMotionPreference();
  return (
    <div className="w-full max-w-[780px] font-sans text-neutral-900 dark:text-neutral-100">
      {dismissed ? (
        <button
          onClick={() => setDismissed(false)}
          className="mx-auto block text-xs text-neutral-500"
        >
          Restore trial banner
        </button>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 p-4">
            <div
              className="flex items-center gap-0.5"
              role="meter"
              aria-label="Trial days remaining"
              aria-valuemin={0}
              aria-valuemax={14}
              aria-valuenow={daysLeft}
            >
              {Array.from({ length: 14 }, (_, i) => (
                <span
                  key={i}
                  title={`Trial day ${i + 1}`}
                  className={`w-[3px] rounded-full ${i < 14 - daysLeft ? "h-3 bg-neutral-200 dark:bg-neutral-700" : daysLeft <= 3 ? "h-4 bg-rose-500" : "h-4 bg-neutral-900 dark:bg-white"}`}
                />
              ))}
            </div>
            <span className="min-w-0 flex-1 text-xs">
              <strong className="font-medium">{daysLeft} days left</strong>
              <span className="text-neutral-500"> in your Pro trial</span>
            </span>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className={`rounded-lg border px-3 py-2 text-[11px] ${open ? "border-neutral-200 dark:border-neutral-700" : "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-black"}`}
            >
              {open ? "Not now" : "Upgrade"}
            </button>
            <button
              aria-label="Dismiss trial banner"
              onClick={() => setDismissed(true)}
              className="p-1 text-neutral-400"
            >
              <X size={13} />
            </button>
          </div>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.25 }}
                className="overflow-hidden"
              >
                <div className="flex flex-wrap items-center gap-4 border-neutral-100 border-t p-4 dark:border-neutral-800">
                  <Segments
                    items={["Monthly", "Yearly"]}
                    value={billing}
                    onChange={setBilling}
                    label="Trial billing period"
                  />
                  <span className="text-xs">
                    <NumberFlow
                      value={billing === "Yearly" ? 16 : 20}
                      prefix="$"
                      className="font-medium"
                    />
                    <span className="ml-1 text-neutral-500">
                      per seat / month
                    </span>
                  </span>
                  <Action
                    className="ml-auto"
                    onClick={() => setContinued(true)}
                  >
                    {continued ? "Plan selected" : "Continue"}
                    <ArrowRight size={12} />
                  </Action>
                </div>
                {continued && (
                  <p
                    role="status"
                    className="px-4 pb-4 text-[10px] text-neutral-400"
                  >
                    Local preview · no subscription was created.
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
