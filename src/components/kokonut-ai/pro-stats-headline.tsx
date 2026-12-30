"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";
import { useMotionPreference } from "@/hooks/use-motion-preference";
import { Avatar } from "./pro-public/primitives";
function Count({
  to,
  visible,
  suffix,
  decimals = 0,
}: {
  to: number;
  visible: boolean;
  suffix: string;
  decimals?: number;
}) {
  const [value, setValue] = useState(0);
  const reduced = useMotionPreference();
  useEffect(() => {
    if (!visible) return;
    if (reduced) {
      setValue(to);
      return;
    }
    const a = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: setValue,
    });
    return () => a.stop();
  }, [visible, to, reduced]);
  return (
    <span>
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}
export default function StatsHeadline() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true });
  return (
    <div
      ref={ref}
      className="w-full max-w-[680px] font-sans text-neutral-900 dark:text-white"
    >
      <h3 className="text-center text-[clamp(28px,4vw,46px)] leading-[1.08] tracking-[-1.8px]">
        Give your ideas a head start.
        <br />
        <span className="text-neutral-500">Build one piece at a time.</span>
      </h3>
      <p className="mx-auto mt-5 max-w-[400px] text-center text-sm leading-relaxed text-neutral-500">
        Thoughtful components that feel at home in your product.
      </p>
      <div className="mt-12 rounded-[24px] bg-neutral-100 p-1 dark:bg-neutral-900">
        <div className="flex items-center gap-3 px-3 py-3 text-[11px] text-neutral-500">
          <div className="flex -space-x-2">
            {["Ana Moreno", "Jules Laurent", "Sam Okafor", "Maya Chen"].map(
              (n) => (
                <Avatar
                  key={n}
                  name={n}
                  className="size-6 border-2 border-neutral-100 bg-neutral-200 dark:border-neutral-900"
                />
              ),
            )}
          </div>
          Made for a growing creative community
        </div>
        <dl className="grid grid-cols-3 rounded-[20px] border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
          {[
            { to: 10, label: "Active users", suffix: "k+" },
            { to: 150, label: "Countries", suffix: "+" },
            { to: 99.9, label: "Success rate", suffix: "%", decimals: 1 },
          ].map((s) => (
            <div
              key={s.label}
              className="border-neutral-200 border-r p-4 last:border-r-0 sm:p-5 dark:border-neutral-800"
            >
              <dd className="text-[clamp(23px,4vw,36px)] leading-tight tracking-tight">
                <Count {...s} visible={visible} />
              </dd>
              <dt className="mt-1 text-[10px] text-neutral-500 sm:text-xs">
                {s.label}
              </dt>
            </div>
          ))}
        </dl>
        <p className="px-3 py-2 text-[10px] text-neutral-400">
          Illustrative analytics · last 30 days
        </p>
      </div>
    </div>
  );
}
