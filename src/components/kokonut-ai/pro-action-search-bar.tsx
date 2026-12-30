"use client";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Command,
  FileText,
  Link,
  Mail,
  Plus,
  Search,
  Sun,
  User,
} from "lucide-react";
import { useMotionPreference } from "@/hooks/use-motion-preference";
type Scope = "All" | "Actions" | "Pages" | "People";
const entries = [
  {
    id: "new",
    label: "New issue",
    scope: "Actions",
    icon: Plus,
    ask: "Issue title",
  },
  {
    id: "rename",
    label: "Rename page",
    scope: "Actions",
    icon: FileText,
    ask: "New page name",
  },
  {
    id: "invite",
    label: "Invite member",
    scope: "Actions",
    icon: Mail,
    ask: "Email address",
  },
  {
    id: "move",
    label: "Move to…",
    scope: "Actions",
    icon: ArrowRight,
    ask: "Destination project",
  },
  {
    id: "theme",
    label: "Change theme",
    scope: "Actions",
    icon: Sun,
    ask: "Appearance name",
  },
  { id: "copy", label: "Copy link", scope: "Actions", icon: Link },
  { id: "roadmap", label: "Roadmap", scope: "Pages", icon: FileText },
  { id: "billing", label: "Billing", scope: "Pages", icon: FileText },
  { id: "api", label: "API keys", scope: "Pages", icon: FileText },
  { id: "changelog", label: "Changelog", scope: "Pages", icon: FileText },
  { id: "maya", label: "Maya Chen", scope: "People", icon: User },
  { id: "leo", label: "Leo Martins", scope: "People", icon: User },
  { id: "ana", label: "Ana Silva", scope: "People", icon: User },
  { id: "sam", label: "Sam Okafor", scope: "People", icon: User },
];
type Entry = (typeof entries)[number];
export default function ActionSearchBar() {
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState<Scope>("All");
  const [active, setActive] = useState(0);
  const [asking, setAsking] = useState<Entry | null>(null);
  const [value, setValue] = useState("");
  const [receipt, setReceipt] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const id = useId();
  const reduced = useMotionPreference();
  const scopes: Record<string, Scope> = {
    ">": "Actions",
    "#": "Pages",
    "@": "People",
  };
  const effective = scopes[query[0]] ?? scope;
  const term = (scopes[query[0]] ? query.slice(1) : query).trim().toLowerCase();
  const results = useMemo(
    () =>
      entries.filter(
        (e) =>
          (effective === "All" || e.scope === effective) &&
          e.label.toLowerCase().includes(term),
      ),
    [effective, term],
  );
  useEffect(() => setActive(0), [effective, term]);
  const act = (entry: Entry) => {
    if (entry.ask) {
      setAsking(entry);
      setValue("");
      setReceipt("");
      requestAnimationFrame(() => input.current?.focus());
    } else {
      setReceipt(`${entry.label} selected`);
      setQuery("");
    }
  };
  return (
    <div
      className="w-full max-w-[420px] overflow-hidden rounded-2xl border border-neutral-200 bg-white p-1.5 font-sans text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
      onKeyDown={(e) => {
        if ((e.metaKey || e.ctrlKey) && e.key === "k") {
          e.preventDefault();
          e.stopPropagation();
          input.current?.focus();
        }
      }}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (asking) {
            if (value.trim()) {
              setReceipt(`${asking.label}: ${value.trim()}`);
              setAsking(null);
              setValue("");
              setQuery("");
            }
          } else if (results[active]) act(results[active]);
        }}
      >
        <div className="flex items-center gap-2 px-3 py-3">
          {asking ? (
            <button
              type="button"
              aria-label="Back to commands"
              onClick={() => {
                setAsking(null);
                setValue("");
              }}
            >
              <ArrowLeft size={14} />
            </button>
          ) : (
            <Search size={15} className="text-neutral-400" />
          )}
          <label className="sr-only" htmlFor={`${id}-search`}>
            {asking?.ask ?? "Search commands"}
          </label>
          <input
            ref={input}
            id={`${id}-search`}
            role={asking ? undefined : "combobox"}
            aria-expanded={asking ? undefined : true}
            aria-controls={asking ? undefined : `${id}-list`}
            aria-autocomplete={asking ? undefined : "list"}
            aria-activedescendant={
              asking || !results.length
                ? undefined
                : `${id}-option-${Math.min(active, results.length - 1)}`
            }
            type={asking?.id === "invite" ? "email" : "text"}
            value={asking ? value : query}
            required={!!asking}
            onChange={(e) =>
              asking ? setValue(e.target.value) : setQuery(e.target.value)
            }
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.preventDefault();
                if (asking) setAsking(null);
                else setQuery("");
              }
              if (!asking && ["ArrowDown", "ArrowUp"].includes(e.key)) {
                e.preventDefault();
                setActive((a) =>
                  results.length
                    ? (a + (e.key === "ArrowDown" ? 1 : -1) + results.length) %
                      results.length
                    : 0,
                );
              }
            }}
            placeholder={asking?.ask ?? "Search or type a command…"}
            className="min-w-0 flex-1 bg-transparent text-xs outline-none"
          />
          {asking ? (
            <button type="submit" aria-label="Confirm action">
              <ArrowRight size={14} />
            </button>
          ) : (
            <kbd className="rounded border border-neutral-200 px-1 text-[9px] text-neutral-400 dark:border-neutral-700">
              ⌘ K
            </kbd>
          )}
        </div>
      </form>
      <AnimatePresence initial={false} mode="wait">
        {asking ? (
          <motion.div
            key="ask"
            initial={{ opacity: 0, x: reduced ? 0 : 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.18 }}
            className="rounded-xl bg-neutral-50 px-4 py-8 text-center dark:bg-neutral-900"
          >
            <asking.icon size={20} className="mx-auto text-neutral-400" />
            <p className="mt-3 text-xs">{asking.label}</p>
            <p className="mt-2 text-[10px] text-neutral-400">
              Enter a value above, then press Enter.
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="commands"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.15 }}
          >
            <div
              role="group"
              aria-label="Search scope"
              className="flex gap-1 px-1 pb-2"
            >
              {(["All", "Actions", "Pages", "People"] as Scope[]).map((s) => (
                <button
                  type="button"
                  aria-pressed={effective === s}
                  key={s}
                  onClick={() => {
                    setScope(s);
                    setQuery("");
                  }}
                  className={`rounded-lg px-2 py-1.5 text-[10px] ${effective === s ? "bg-neutral-900 text-white dark:bg-white dark:text-black" : "text-neutral-500"}`}
                >
                  {s}
                  <span className="ml-1 opacity-50">
                    {s === "All"
                      ? 14
                      : entries.filter((e) => e.scope === s).length}
                  </span>
                </button>
              ))}
            </div>
            <div
              role="listbox"
              aria-label="Commands"
              id={`${id}-list`}
              className="max-h-[310px] overflow-auto rounded-xl border border-neutral-100 bg-neutral-50 p-1 dark:border-neutral-800 dark:bg-neutral-900"
            >
              {results.map((entry, i) => {
                const Icon = entry.icon;
                return (
                  <div key={entry.id}>
                    {(i === 0 || results[i - 1].scope !== entry.scope) && (
                      <p className="px-2 py-2 text-[10px] text-neutral-400">
                        {entry.scope}
                      </p>
                    )}
                    <button
                      type="button"
                      role="option"
                      id={`${id}-option-${i}`}
                      aria-selected={active === i}
                      tabIndex={-1}
                      onPointerMove={() => setActive(i)}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => act(entry)}
                      className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2.5 text-left text-xs ${active === i ? "bg-white shadow-sm dark:bg-neutral-800" : "text-neutral-500"}`}
                    >
                      <Icon size={14} />
                      <span>{entry.label}</span>
                      {entry.ask ? (
                        <span className="ml-auto text-[9px] text-neutral-400">
                          Asks for a value
                        </span>
                      ) : (
                        <ChevronRight
                          size={11}
                          className="ml-auto text-neutral-400"
                        />
                      )}
                    </button>
                  </div>
                );
              })}
              {!results.length && (
                <p className="py-10 text-center text-xs text-neutral-400">
                  No commands found
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence initial={false}>
        {receipt && (
          <motion.div
            role="status"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
            className="flex items-center gap-2 overflow-hidden px-3 py-3 text-[10px] text-emerald-600"
          >
            <Check size={12} />
            <span className="truncate">{receipt}</span>
            <button
              className="ml-auto shrink-0 text-neutral-500"
              onClick={() => setReceipt("")}
            >
              Undo
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="flex justify-between px-2 pt-2 pb-1 text-[9px] text-neutral-400">
        <span>↑ ↓ move　↵ continue</span>
        <span>Type &gt; # @ to scope</span>
      </div>
    </div>
  );
}
