"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import * as Menu from "@radix-ui/react-dropdown-menu";
import NumberFlow from "@number-flow/react";
import { Check, ChevronRight, ListFilter, Plus, Search, X } from "lucide-react";
import { useMotionPreference } from "@/hooks/use-motion-preference";
import { Avatar } from "./pro-public/primitives";
type Field = "Status" | "Priority" | "Type";
type Filter = { value: string; not: boolean };
const options: Record<Field, string[]> = {
  Status: ["Todo", "In progress", "Done"],
  Priority: ["High", "Medium", "Low"],
  Type: ["Bug", "Feature"],
};
const titles = [
  "Improve checkout validation",
  "Keep invoice headers on the first page",
  "Add a retry limit for webhooks",
  "Notify teams near their usage limit",
  "Filter audit logs by teammate",
  "Support larger profile images",
  "Add a compact navigation mode",
  "Make the date field easier to edit",
  "Remember the last project",
  "Export monthly reports",
  "Handle long workspace names",
  "Add quick keyboard shortcuts",
  "Review invitation expiration",
  "Keep comments in chronological order",
  "Expose a project activity feed",
  "Improve mobile search focus",
  "Add a billing receipt preview",
  "Group notifications by project",
  "Show file upload progress",
  "Add a dark appearance option",
  "Preserve filters between visits",
  "Make sharing settings clearer",
  "Improve the empty state",
  "Add a shortcut to the command bar",
];
const issues = titles.map((title, i) => ({
  id: 142 - i,
  title,
  Status: i % 5 === 0 ? "In progress" : i % 3 === 0 ? "Done" : "Todo",
  Priority: ["High", "Medium", "Low"][i % 3],
  Type: i % 2 ? "Feature" : "Bug",
  name: ["Maya Chen", "Theo Park", "Sam Okafor"][i % 3],
}));
export default function FilterToolbar() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<Partial<Record<Field, Filter>>>({
    Status: { value: "In progress", not: false },
  });
  const input = useRef<HTMLInputElement>(null);
  const reduced = useMotionPreference();
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        !(e.target instanceof HTMLInputElement) &&
        !(e.target instanceof HTMLTextAreaElement) &&
        !(e.target as HTMLElement)?.isContentEditable
      ) {
        e.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  const filtered = useMemo(
    () =>
      issues.filter(
        (issue) =>
          `${issue.title} ${issue.id}`
            .toLowerCase()
            .includes(query.toLowerCase()) &&
          (Object.entries(filters) as [Field, Filter][]).every(
            ([field, filter]) =>
              filter.not
                ? issue[field] !== filter.value
                : issue[field] === filter.value,
          ),
      ),
    [query, filters],
  );
  const add = (field: Field, value: string) =>
    setFilters((old) => ({ ...old, [field]: { value, not: false } }));
  const remove = (field: Field) =>
    setFilters((old) => {
      const next = { ...old };
      delete next[field];
      return next;
    });
  return (
    <div className="w-full max-w-[650px] rounded-2xl border border-neutral-200 bg-white font-sans text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="flex items-center gap-3 px-4 pt-4">
        <Search size={14} className="shrink-0 text-neutral-400" />
        <label className="sr-only" htmlFor="pro-search-issues">
          Search issues
        </label>
        <input
          id="pro-search-issues"
          ref={input}
          type="search"
          placeholder="Search issues"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="min-w-0 flex-1 bg-transparent text-xs outline-none"
        />
        <kbd className="text-[10px] text-neutral-400">/</kbd>
        <Menu.Root>
          <Menu.Trigger className="flex items-center gap-1.5 text-xs">
            <ListFilter size={13} />
            Filter
          </Menu.Trigger>
          <Menu.Portal>
            <Menu.Content
              align="end"
              sideOffset={12}
              className="z-[100] min-w-[170px] rounded-xl border border-neutral-200 bg-white p-1.5 font-sans text-neutral-900 shadow-lg dark:border-neutral-800 dark:bg-neutral-950 dark:text-white"
            >
              {(Object.keys(options) as Field[]).map((field) => (
                <Menu.Sub key={field}>
                  <Menu.SubTrigger className="flex items-center justify-between rounded-lg px-3 py-2.5 text-xs outline-none data-[highlighted]:bg-neutral-100 dark:data-[highlighted]:bg-neutral-800">
                    {field}
                    <ChevronRight size={12} />
                  </Menu.SubTrigger>
                  <Menu.Portal>
                    <Menu.SubContent
                      sideOffset={5}
                      className="z-[101] min-w-[160px] rounded-xl border border-neutral-200 bg-white p-1.5 font-sans text-neutral-900 shadow-lg dark:border-neutral-800 dark:bg-neutral-950 dark:text-white"
                    >
                      {options[field].map((value) => (
                        <Menu.Item
                          key={value}
                          onSelect={() => add(field, value)}
                          className="flex cursor-default items-center justify-between rounded-lg px-3 py-2.5 text-xs outline-none data-[highlighted]:bg-neutral-100 dark:data-[highlighted]:bg-neutral-800"
                        >
                          {value}
                          {filters[field]?.value === value && (
                            <Check size={11} />
                          )}
                        </Menu.Item>
                      ))}
                    </Menu.SubContent>
                  </Menu.Portal>
                </Menu.Sub>
              ))}
            </Menu.Content>
          </Menu.Portal>
        </Menu.Root>
        <span className="hidden shrink-0 border-neutral-100 border-l pl-3 text-[10px] text-neutral-500 sm:block dark:border-neutral-800">
          <NumberFlow value={filtered.length} /> of 24 issues
        </span>
      </div>
      <div className="flex min-h-12 flex-wrap items-center gap-2 px-3 py-3">
        <AnimatePresence initial={false}>
          {(Object.entries(filters) as [Field, Filter][]).map(
            ([field, filter]) => (
              <motion.div
                key={field}
                layout={!reduced}
                initial={{ opacity: 0, scale: reduced ? 1 : 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: reduced ? 1 : 0.95 }}
                transition={{ duration: reduced ? 0 : 0.18 }}
                className="flex items-center gap-2 rounded-lg border border-neutral-200 px-2 py-1 text-[10px] dark:border-neutral-700"
              >
                <span className="text-neutral-400">{field}</span>
                <button
                  aria-label={`${field} ${filter.not ? "is not" : "is"}, switch operator`}
                  onClick={() =>
                    setFilters((old) => ({
                      ...old,
                      [field]: { ...filter, not: !filter.not },
                    }))
                  }
                  className="text-neutral-500"
                >
                  {filter.not ? "is not" : "is"}
                </button>
                <select
                  aria-label={`${field} filter value`}
                  value={filter.value}
                  onChange={(e) =>
                    setFilters((old) => ({
                      ...old,
                      [field]: { ...filter, value: e.target.value },
                    }))
                  }
                  className="max-w-24 appearance-none bg-transparent text-[10px]"
                >
                  {options[field].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
                <button
                  aria-label={`Remove ${field} filter`}
                  onClick={() => remove(field)}
                  className="text-neutral-400"
                >
                  <X size={11} />
                </button>
              </motion.div>
            ),
          )}
        </AnimatePresence>
        {Object.keys(filters).length > 0 && (
          <button
            onClick={() => {
              setFilters({});
              setQuery("");
            }}
            className="ml-auto px-1 text-[10px] text-neutral-400"
          >
            Clear
          </button>
        )}
      </div>
      <motion.ul
        layout={!reduced}
        className="m-0 max-h-[320px] list-none overflow-auto border-neutral-100 border-t p-2 dark:border-neutral-800"
        aria-label="Matching issues"
      >
        <AnimatePresence initial={false} mode="popLayout">
          {filtered.map((issue) => (
            <motion.li
              key={issue.id}
              layout={!reduced}
              initial={{ opacity: 0, y: reduced ? 0 : 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.2 }}
              className="flex items-center gap-3 px-2 py-3"
            >
              <span
                className={`size-2 shrink-0 rounded-sm ${issue.Priority === "High" ? "bg-red-400" : "bg-neutral-300 dark:bg-neutral-600"}`}
              />
              <span className="hidden shrink-0 text-[10px] text-neutral-400 sm:block">
                KOK-{issue.id}
              </span>
              <span
                className="min-w-0 flex-1 truncate text-xs"
                title={issue.title}
              >
                {issue.title}
              </span>
              <span
                className={`shrink-0 rounded-full px-1.5 text-[9px] ${issue.Type === "Bug" ? "bg-rose-50 text-rose-600 dark:bg-rose-950" : "bg-violet-50 text-violet-600 dark:bg-violet-950"}`}
              >
                {issue.Type}
              </span>
              <Avatar
                name={issue.name}
                className="hidden size-5 text-[7px] sm:flex"
              />
            </motion.li>
          ))}
        </AnimatePresence>
        {!filtered.length && (
          <li className="px-4 py-12 text-center text-xs text-neutral-400">
            No matching issues
          </li>
        )}
      </motion.ul>
      <p className="sr-only" aria-live="polite">
        {filtered.length} matching issues
      </p>
    </div>
  );
}
