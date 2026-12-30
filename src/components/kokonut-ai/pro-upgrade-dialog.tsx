"use client";
import { useRef, useState } from "react";
import { motion } from "motion/react";
import NumberFlow from "@number-flow/react";
import { ArrowRight, Check, X } from "lucide-react";
import { useMotionPreference } from "@/hooks/use-motion-preference";
import { Action, Avatar, Panel, Segments } from "./pro-public/primitives";
export default function UpgradeDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [plan, setPlan] = useState("Pro");
  const [billing, setBilling] = useState("Yearly");
  const [done, setDone] = useState(false);
  const reduced = useMotionPreference();
  const annual = plan === "Pro" ? 190 : 490;
  const monthly = plan === "Pro" ? 19 : 49;
  const price = billing === "Yearly" ? annual / 12 : monthly;
  const close = () => {
    dialog.current?.close();
    setOpen(false);
    trigger.current?.focus();
  };
  return (
    <>
      <button
        ref={trigger}
        onClick={() => {
          setDone(false);
          setOpen(true);
          dialog.current?.showModal();
        }}
        className="rounded-full border border-neutral-300 bg-white px-4 py-2.5 font-sans text-xs text-neutral-800 dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
      >
        New project <span className="ml-1 text-neutral-400">3/3</span>
      </button>
      <dialog
        style={{
          width: "min(440px, calc(100% - 24px))",
          maxWidth: "calc(100% - 24px)",
        }}
        ref={dialog}
        aria-labelledby="pro-upgrade-title"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClose={() => {
          setOpen(false);
          trigger.current?.focus();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="fixed inset-0 m-auto max-h-[92dvh] w-[min(440px,calc(100%-24px))] max-w-[calc(100%-24px)] overflow-auto border-0 bg-transparent p-0 font-sans text-neutral-900 backdrop:bg-black/30 dark:text-neutral-100"
      >
        {open && (
          <motion.div
            initial={{
              opacity: 0,
              y: reduced ? 0 : 12,
              scale: reduced ? 1 : 0.98,
            }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: reduced ? 0 : 0.25 }}
            className="rounded-[24px] border border-neutral-200 bg-neutral-100 p-1 shadow-2xl dark:border-neutral-800 dark:bg-neutral-900"
          >
            <div className="flex items-center gap-2 px-3 py-3">
              <div className="flex -space-x-2">
                {["Ana Moreno", "Jules Laurent", "Sam Okafor"].map((n) => (
                  <Avatar
                    key={n}
                    name={n}
                    className="size-6 border-2 border-neutral-100 dark:border-neutral-900"
                  />
                ))}
              </div>
              <h3 id="pro-upgrade-title" className="flex-1 text-xs">
                Upgrade Northwind{" "}
                <span className="text-neutral-500">· Free plan</span>
              </h3>
              <button
                aria-label="Close upgrade dialog"
                onClick={close}
                className="p-1"
              >
                <X size={14} />
              </button>
            </div>
            <Panel>
              <div className="flex items-center gap-2 text-[11px] text-neutral-500">
                <span className="flex gap-0.5" aria-hidden="true">
                  {[0, 1, 2].map((i) => (
                    <i
                      key={i}
                      className="h-3 w-[3px] rounded bg-neutral-900 dark:bg-white"
                    />
                  ))}
                </span>
                3 of 3 projects used
              </div>
              <p className="mt-4 text-sm leading-relaxed">
                Make room for your next project. Your existing work stays right
                where it is.
              </p>
              <div className="mt-5 flex items-center justify-between text-xs">
                <span>Plan</span>
                <Segments
                  items={["Monthly", "Yearly"]}
                  value={billing}
                  onChange={setBilling}
                  label="Upgrade billing period"
                />
              </div>
              <div
                className="mt-3 grid grid-cols-2 gap-2"
                role="radiogroup"
                aria-label="Plan"
              >
                {["Pro", "Team"].map((p) => (
                  <button
                    key={p}
                    role="radio"
                    aria-checked={plan === p}
                    tabIndex={plan === p ? 0 : -1}
                    onKeyDown={(e) => {
                      if (
                        ["ArrowLeft", "ArrowRight", "Home", "End"].includes(
                          e.key,
                        )
                      ) {
                        e.preventDefault();
                        const next =
                          e.key === "Home"
                            ? "Pro"
                            : e.key === "End"
                              ? "Team"
                              : p === "Pro"
                                ? "Team"
                                : "Pro";
                        setPlan(next);
                        const nodes =
                          e.currentTarget.parentElement?.querySelectorAll(
                            "button",
                          );
                        (
                          nodes?.[next === "Pro" ? 0 : 1] as HTMLButtonElement
                        )?.focus();
                      }
                    }}
                    onClick={() => {
                      setPlan(p);
                      setDone(false);
                    }}
                    className={`rounded-2xl border p-3 text-left ${plan === p ? "border-neutral-900 ring-1 ring-neutral-900 dark:border-white dark:ring-white" : "border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900"}`}
                  >
                    <span className="flex items-center justify-between text-xs">
                      {p}
                      {plan === p && <Check size={12} />}
                    </span>
                    <span className="mt-3 block">
                      <NumberFlow
                        value={
                          billing === "Yearly"
                            ? (p === "Pro" ? 190 : 490) / 12
                            : p === "Pro"
                              ? 19
                              : 49
                        }
                        format={{
                          style: "currency",
                          currency: "USD",
                          maximumFractionDigits: 2,
                        }}
                        className="text-xl tracking-tight"
                      />
                      <small className="text-[10px] text-neutral-400">
                        /mo
                      </small>
                    </span>
                    <span className="mt-1 block text-[10px] text-neutral-400">
                      {billing === "Yearly"
                        ? `$${p === "Pro" ? 190 : 490} yearly`
                        : "Billed monthly"}
                    </span>
                    <span className="mt-3 block text-[11px] leading-relaxed text-neutral-500">
                      {p === "Pro"
                        ? "A focused workspace for independent work."
                        : "Room for shared projects and collaboration."}
                    </span>
                  </button>
                ))}
              </div>
              <p className="mt-5 text-xs">What changes with {plan}</p>
              <dl className="mt-2 text-xs">
                {[
                  ["Projects", "3 → Unlimited"],
                  ["Seats", plan === "Pro" ? "1" : "5"],
                  ["Version history", "7 days → 90 days"],
                  ["Support", "Community → Email"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex justify-between border-neutral-100 border-b py-2.5 last:border-0 dark:border-neutral-800"
                  >
                    <dt className="text-neutral-500">{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 flex items-center justify-between">
                <button
                  className="px-1 py-2 text-xs text-neutral-500"
                  onClick={close}
                >
                  Not now
                </button>
                <Action onClick={() => setDone(true)}>
                  {done ? "Plan selected" : `Upgrade to ${plan}`}
                  <ArrowRight size={12} />
                </Action>
              </div>
              {done && (
                <p role="status" className="mt-3 text-[10px] text-emerald-600">
                  Local demo only. No payment or subscription.
                </p>
              )}
            </Panel>
            <p className="px-3 py-3 text-[10px] text-neutral-500">
              <NumberFlow
                value={billing === "Yearly" ? annual : price}
                format={{ style: "currency", currency: "USD" }}
              />{" "}
              due today ·{" "}
              {billing === "Yearly" ? "renews yearly" : "renews monthly"}
            </p>
          </motion.div>
        )}
      </dialog>
    </>
  );
}
