"use client";
import { useEffect, useRef, useState } from "react";
import * as Menu from "@radix-ui/react-dropdown-menu";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  ChevronDown,
  GitBranch,
  GitMerge,
  Layers,
  LoaderCircle,
} from "lucide-react";
import { useMotionPreference } from "@/hooks/use-motion-preference";
const actions = [
  {
    label: "Merge pull request",
    pending: "Merging",
    done: "Merged",
    description: "Keep every commit in the branch.",
    icon: GitMerge,
  },
  {
    label: "Squash and merge",
    pending: "Squashing",
    done: "Squashed",
    description: "Combine the branch into one commit.",
    icon: Layers,
  },
  {
    label: "Rebase and merge",
    pending: "Rebasing",
    done: "Rebased",
    description: "Replay commits on the target branch.",
    icon: GitBranch,
  },
];
export default function SplitButton({ storageKey }: { storageKey?: string }) {
  const [choice, setChoice] = useState(0);
  const [status, setStatus] = useState<"idle" | "pending" | "done">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduced = useMotionPreference();
  useEffect(() => {
    if (storageKey) {
      try {
        const n = Number(localStorage.getItem(storageKey));
        if (n >= 0 && n < 3) setChoice(n);
      } catch {}
    }
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [storageKey]);
  const selected = actions[choice];
  const Icon = selected.icon;
  const choose = (i: number) => {
    setChoice(i);
    setStatus("idle");
    if (storageKey) {
      try {
        localStorage.setItem(storageKey, String(i));
      } catch {}
    }
  };
  return (
    <div className="flex flex-col items-center gap-5 font-sans">
      <div className="flex rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950">
        <button
          disabled={status === "pending"}
          onClick={() => {
            setStatus("pending");
            timer.current = setTimeout(() => {
              setStatus("done");
              timer.current = null;
            }, 950);
          }}
          className="flex min-h-10 items-center gap-2 rounded-l-full px-4 text-xs disabled:opacity-60"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={status + "-" + choice}
              initial={{ opacity: 0, y: reduced ? 0 : 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduced ? 0 : -5 }}
              transition={{ duration: reduced ? 0 : 0.16 }}
              className="flex items-center gap-2"
            >
              {status === "pending" ? (
                <motion.span
                  animate={reduced ? {} : { rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  <LoaderCircle size={13} />
                </motion.span>
              ) : status === "done" ? (
                <Check size={13} />
              ) : (
                <Icon size={13} />
              )}
              <span>
                {status === "pending"
                  ? selected.pending
                  : status === "done"
                    ? selected.done
                    : selected.label}
              </span>
            </motion.span>
          </AnimatePresence>
        </button>
        <Menu.Root>
          <Menu.Trigger
            aria-label="Choose how to merge"
            disabled={status === "pending"}
            className="my-2 border-white/20 border-l px-3 dark:border-black/15"
          >
            <ChevronDown size={13} />
          </Menu.Trigger>
          <Menu.Portal>
            <Menu.Content
              align="end"
              sideOffset={8}
              className="z-[100] w-[285px] rounded-xl border border-neutral-200 bg-white p-1.5 font-sans text-neutral-900 shadow-lg dark:border-neutral-800 dark:bg-neutral-950 dark:text-white"
            >
              {actions.map((action, i) => {
                const I = action.icon;
                return (
                  <Menu.Item
                    key={action.label}
                    onSelect={() => choose(i)}
                    className="flex cursor-default items-start gap-3 rounded-lg p-3 outline-none data-[highlighted]:bg-neutral-100 dark:data-[highlighted]:bg-neutral-900"
                  >
                    <I size={14} className="mt-0.5 shrink-0" />
                    <span className="flex-1">
                      <span className="block text-xs">{action.label}</span>
                      <span className="mt-1 block text-[10px] text-neutral-400">
                        {action.description}
                      </span>
                    </span>
                    {choice === i && <Check size={12} />}
                  </Menu.Item>
                );
              })}
            </Menu.Content>
          </Menu.Portal>
        </Menu.Root>
      </div>
      {status === "done" && (
        <p role="status" className="text-[10px] text-neutral-400">
          Demo complete · no repository was changed.
        </p>
      )}
    </div>
  );
}
