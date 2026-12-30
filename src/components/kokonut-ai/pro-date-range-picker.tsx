"use client";
import { useEffect, useId, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { useMotionPreference } from "@/hooks/use-motion-preference";
import { Frame, Panel, Action } from "./pro-public/primitives";
const day = 86400000;
const today = Date.UTC(2026, 9, 23);
const startCalendar = Date.UTC(2026, 5, 28);
const dates = Array.from({ length: 126 }, (_, i) => startCalendar + i * day);
const fmt = (n: number) =>
  new Date(n).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
const full = (n: number) =>
  new Date(n).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
export default function DateRangePicker() {
  const [start, setStart] = useState<number | null>(today - 29 * day);
  const [end, setEnd] = useState<number | null>(today);
  const [picking, setPicking] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const [compare, setCompare] = useState(true);
  const [preset, setPreset] = useState("30 days");
  const [applied, setApplied] = useState(false);
  const [focus, setFocus] = useState(today);
  const grid = useRef<HTMLDivElement>(null);
  const reduced = useMotionPreference();
  const id = useId();
  useEffect(() => {
    if (grid.current)
      grid.current.scrollTop = Math.max(
        0,
        Math.floor((today - 29 * day - startCalendar) / day / 7) * 39 - 39,
      );
  }, []);
  const length =
    start !== null && end !== null ? Math.round((end - start) / day) + 1 : 0;
  const choose = (date: number) => {
    setApplied(false);
    setPreset("");
    if (!picking || start === null) {
      setStart(date);
      setEnd(null);
      setPicking(true);
    } else {
      setStart(Math.min(start, date));
      setEnd(Math.max(start, date));
      setPicking(false);
    }
  };
  const selectPreset = (label: string) => {
    const first = new Date(Date.UTC(2026, 9, 1)).getTime();
    const from =
      label === "This month"
        ? first
        : label === "Last month"
          ? Date.UTC(2026, 8, 1)
          : today - (Number(label.split(" ")[0]) - 1) * day;
    const to = label === "Last month" ? Date.UTC(2026, 9, 0) : today;
    setStart(from);
    setEnd(to);
    setPreset(label);
    setPicking(false);
    setApplied(false);
    grid.current?.scrollTo({
      top: Math.max(0, Math.floor((from - startCalendar) / day / 7) * 39 - 39),
      behavior: reduced ? "instant" : "smooth",
    });
  };
  const bandEnd = picking ? (hover ?? start) : end;
  return (
    <Frame className="max-w-[400px]">
      <div className="flex items-center justify-between px-3 py-3 text-xs text-neutral-500">
        <h3>Reporting period</h3>
        <button
          onClick={() => {
            setStart(null);
            setEnd(null);
            setPreset("");
            setPicking(false);
            setApplied(false);
          }}
        >
          Clear
        </button>
      </div>
      <Panel className="p-0">
        <div className="flex justify-between px-4 pt-4 text-xs">
          <strong className="font-medium">
            {start === null
              ? "Choose a range"
              : `${fmt(start)}${end !== null ? " – " + fmt(end) : " – …"}`}
          </strong>
          <span className="text-neutral-400">
            {length ? `${length} days` : ""}
          </span>
        </div>
        <div
          className="flex flex-wrap gap-1 border-neutral-100 border-b p-3 dark:border-neutral-800"
          role="group"
          aria-label="Date presets"
        >
          {["7 days", "30 days", "90 days", "This month", "Last month"].map(
            (p) => (
              <button
                key={p}
                aria-pressed={preset === p}
                onClick={() => selectPreset(p)}
                className={`rounded-full px-2 py-1.5 text-[10px] ${preset === p ? "bg-neutral-100 text-neutral-900 dark:bg-neutral-800 dark:text-white" : "text-neutral-500"}`}
              >
                {p}
              </button>
            ),
          )}
        </div>
        <p className="px-4 py-3 text-xs">October 2026</p>
        <div
          className="grid grid-cols-7 px-2 pb-2 text-center text-[10px] text-neutral-400"
          aria-hidden="true"
        >
          {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>
        <div
          ref={grid}
          className="grid h-[245px] grid-cols-7 overflow-y-auto px-2"
          role="group"
          aria-label="Reporting calendar"
          onMouseLeave={() => setHover(null)}
        >
          {dates.map((date) => {
            const selected =
              start !== null &&
              bandEnd !== null &&
              date >= Math.min(start, bandEnd) &&
              date <= Math.max(start, bandEnd);
            const edge = date === start || date === end;
            const previous =
              compare &&
              length &&
              start !== null &&
              date >= start - length * day &&
              date < start;
            return (
              <div
                key={date}
                className={`relative flex h-[39px] items-center justify-center ${selected ? "bg-neutral-100 dark:bg-neutral-800" : ""}`}
              >
                <button
                  data-date={date}
                  data-start={date === start}
                  disabled={date > today}
                  aria-label={full(date)}
                  aria-pressed={!!selected}
                  tabIndex={focus === date ? 0 : -1}
                  onFocus={() => setFocus(date)}
                  onMouseEnter={() => picking && setHover(date)}
                  onClick={() => choose(date)}
                  onKeyDown={(e) => {
                    const delta: Record<string, number> = {
                      ArrowRight: 1,
                      ArrowLeft: -1,
                      ArrowUp: -7,
                      ArrowDown: 7,
                      PageUp: -28,
                      PageDown: 28,
                    };
                    if (e.key === "Escape") {
                      setPicking(false);
                      return;
                    }
                    if (e.key in delta) {
                      e.preventDefault();
                      const next = Math.max(
                        startCalendar,
                        Math.min(today, date + delta[e.key] * day),
                      );
                      setFocus(next);
                      (
                        grid.current?.querySelector(
                          `[data-date="${next}"]`,
                        ) as HTMLButtonElement
                      )?.focus();
                    }
                  }}
                  className={`relative z-10 flex size-8 items-center justify-center rounded-full text-[11px] disabled:text-neutral-200 dark:disabled:text-neutral-700 ${edge ? "bg-neutral-900 text-white dark:bg-white dark:text-black" : previous ? "outline outline-1 outline-dashed outline-orange-300" : "hover:bg-neutral-200 dark:hover:bg-neutral-700"}`}
                >
                  {new Date(date).getUTCDate()}
                </button>
              </div>
            );
          })}
        </div>
        <div className="flex items-center justify-between border-neutral-100 border-t px-4 py-3 dark:border-neutral-800">
          <button
            role="switch"
            aria-checked={compare}
            onClick={() => setCompare((v) => !v)}
            className="flex items-center gap-2 text-xs text-neutral-500"
          >
            <span
              className={`flex h-4 w-7 items-center rounded-full p-0.5 ${compare ? "bg-orange-500" : "bg-neutral-300 dark:bg-neutral-700"}`}
            >
              <motion.span
                animate={{ x: compare ? 12 : 0 }}
                transition={{ duration: reduced ? 0 : 0.18 }}
                className="size-3 rounded-full bg-white"
              />
            </span>
            Compare
          </button>
          <Action disabled={!length} onClick={() => setApplied(true)}>
            {applied ? <Check size={12} /> : "Apply"}
            {!applied && <ArrowRight size={12} />}
          </Action>
        </div>
      </Panel>
      <p
        id={id}
        aria-live="polite"
        className="px-3 py-3 text-[10px] text-neutral-500"
      >
        {applied ? "Range applied · " : ""}
        {compare && length && start !== null
          ? `vs ${fmt(start - length * day)} – ${fmt(start - day)}, the ${length} days before`
          : "Compare with the previous period"}
      </p>
    </Frame>
  );
}
