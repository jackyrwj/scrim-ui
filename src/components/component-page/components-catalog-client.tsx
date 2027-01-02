"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowUpRight, Lock, Search, X } from "lucide-react";
import {
  FLAGSHIP_GROUPS,
  type KokonutAIComponent,
  isFlagshipPro,
  isRecentlyAdded,
  sortFlagshipComponents,
} from "@/lib/kokonut-ai-catalog";
import { KokonutAIPreview } from "./kokonut-ai-preview";

const PAGE_SIZE = 24;

type TierFilter = "all" | "free" | "pro";
type SortMode = "newest" | "featured";

export function ComponentsCatalogClient({
  items,
  freeCount,
  proCount,
}: {
  items: KokonutAIComponent[];
  freeCount: number;
  proCount: number;
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const groupParam = searchParams.get("group") ?? "all";
  const activeGroupSlug = FLAGSHIP_GROUPS.some((g) => g.slug === groupParam) ? groupParam : "all";

  const [tier, setTier] = useState<TierFilter>("all");
  const [sortMode, setSortMode] = useState<SortMode>("newest");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const activeGroup = FLAGSHIP_GROUPS.find((g) => g.slug === activeGroupSlug) ?? null;

  const selectGroup = (slug: string) => {
    setVisibleCount(PAGE_SIZE);
    if (slug === "all") {
      router.replace("/components", { scroll: false });
    } else {
      router.replace(`/components?group=${slug}`, { scroll: false });
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matched = items.filter((item) => {
      if (activeGroup && item.group !== activeGroup.key) return false;
      const isPro = isFlagshipPro(item.slug);
      if (tier === "free" && isPro) return false;
      if (tier === "pro" && !isPro) return false;
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.tagline.toLowerCase().includes(q) &&
        !item.group.toLowerCase().includes(q) &&
        !item.slug.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
    return sortFlagshipComponents(matched, sortMode);
  }, [items, activeGroup, tier, query, sortMode]);

  const shouldPaginate = activeGroupSlug === "all" && !query.trim();
  const displayed = shouldPaginate ? filtered.slice(0, visibleCount) : filtered;
  const remaining = filtered.length - displayed.length;

  return (
    <div className="mt-8">
      {/* Category Tabs */}
      <nav aria-label="Filter by category" className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => selectGroup("all")}
          className={
            activeGroupSlug === "all"
              ? "cursor-pointer rounded-full bg-(--foreground) px-3.5 py-2 text-xs font-medium text-(--background) transition-opacity hover:opacity-90"
              : "cursor-pointer rounded-full bg-(--primary-muted) px-3.5 py-2 text-xs text-(--muted-foreground) transition-colors hover:text-(--foreground)"
          }
        >
          All ({items.length})
        </button>
        {FLAGSHIP_GROUPS.map((group) => {
          const count = items.filter((item) => item.group === group.key).length;
          const active = activeGroupSlug === group.slug;
          return (
            <button
              key={group.slug}
              type="button"
              onClick={() => selectGroup(group.slug)}
              className={
                active
                  ? "cursor-pointer rounded-full bg-(--foreground) px-3.5 py-2 text-xs font-medium text-(--background) transition-opacity hover:opacity-90"
                  : "cursor-pointer rounded-full bg-(--primary-muted) px-3.5 py-2 text-xs text-(--muted-foreground) transition-colors hover:text-(--foreground)"
              }
            >
              {group.key} ({count})
            </button>
          );
        })}
      </nav>

      {/* Tier filter + sort + search */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-(--border)/70 pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 rounded-full border border-(--border) bg-(--card) p-1 text-xs">
            {(
              [
                { key: "all", label: `All (${items.length})` },
                { key: "free", label: `Free (${freeCount})` },
                { key: "pro", label: `Pro (${proCount})` },
              ] as const
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => {
                  setTier(opt.key);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={
                  tier === opt.key
                    ? "cursor-pointer rounded-full bg-(--primary-muted) px-3 py-1 font-medium text-(--foreground)"
                    : "cursor-pointer rounded-full px-3 py-1 text-(--muted-foreground) transition-colors hover:text-(--foreground)"
                }
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div
            className="inline-flex items-center gap-1 rounded-full border border-(--border) bg-(--card) p-1 text-xs"
            role="group"
            aria-label="Sort components"
          >
            {(
              [
                { key: "newest", label: "Newest" },
                { key: "featured", label: "Featured" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => {
                  setSortMode(opt.key);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={
                  sortMode === opt.key
                    ? "cursor-pointer rounded-full bg-(--primary-muted) px-3 py-1 font-medium text-(--foreground)"
                    : "cursor-pointer rounded-full px-3 py-1 text-(--muted-foreground) transition-colors hover:text-(--foreground)"
                }
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-(--muted-foreground)"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter components…"
            aria-label="Filter components"
            className="h-9 w-full rounded-full border border-(--border) bg-(--card) pr-8 pl-8 text-xs text-(--foreground) placeholder:text-(--muted-foreground) focus:border-(--foreground)/40 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 text-(--muted-foreground) hover:text-(--foreground)"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Active group summary */}
      <div className="mt-5 mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold tracking-[-0.015em] text-(--foreground)">
            {activeGroup ? activeGroup.key : tier === "pro" ? "Pro Components" : tier === "free" ? "Free Components" : "All Components"}
          </h2>
          {activeGroup && (
            <p className="mt-1 text-xs text-(--muted-foreground)">{activeGroup.description}</p>
          )}
        </div>
        <span className="text-xs tabular-nums text-(--muted-foreground)">
          Showing {displayed.length} of {filtered.length}
        </span>
      </div>

      {/* Grid */}
      {displayed.length === 0 ? (
        <div className="rounded-2xl border border-(--border) bg-(--card) px-6 py-12 text-center text-sm text-(--muted-foreground)">
          No components match your filter.{" "}
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setTier("all");
              selectGroup("all");
            }}
            className="cursor-pointer font-medium text-(--foreground) underline underline-offset-4"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid gap-x-5 gap-y-7 sm:grid-cols-2 xl:grid-cols-3">
          {displayed.map((item) => {
            const isPro = isFlagshipPro(item.slug);
            const isNew = isRecentlyAdded(item.addedAt);
            return (
              <article key={item.slug} className="gallery-card group">
                <KokonutAIPreview slug={item.slug} compact />
                <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
                  <h3 className="truncate text-[13.5px] font-medium tracking-[-0.012em] text-(--foreground)">
                    {item.name}
                  </h3>
                  <div className="flex shrink-0 items-center gap-1.5">
                    {isNew && (
                      <span className="rounded-full bg-emerald-500/12 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-emerald-600 uppercase dark:text-emerald-400">
                        New
                      </span>
                    )}
                    {isPro && (
                      <span className="rounded-full bg-(--foreground)/[0.06] px-2 py-0.5 text-[10px] font-medium tracking-wide text-(--muted-foreground) uppercase">
                        Pro
                      </span>
                    )}
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className="text-(--muted-foreground) opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-(--foreground) group-hover:opacity-100"
                    />
                  </div>
                </div>
                <Link
                  href={`/components/${item.slug}`}
                  aria-label={`View ${item.name}`}
                  className="absolute inset-0 z-10 rounded-[22px]"
                />
              </article>
            );
          })}
        </div>
      )}

      {/* Load more */}
      {remaining > 0 && (
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="cursor-pointer rounded-full border border-(--border) bg-(--card) px-5 py-2.5 text-xs font-medium text-(--foreground) shadow-(--shadow-sm) transition-colors hover:bg-(--muted)"
          >
            Load more ({remaining} remaining)
          </button>
          <button
            type="button"
            onClick={() => setVisibleCount(filtered.length)}
            className="cursor-pointer rounded-full px-4 py-2.5 text-xs text-(--muted-foreground) transition-colors hover:text-(--foreground)"
          >
            Show all {filtered.length}
          </button>
        </div>
      )}
    </div>
  );
}
