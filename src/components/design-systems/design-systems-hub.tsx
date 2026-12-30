"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Bookmark,
  ExternalLink,
  Globe,
  LayoutGrid,
  List,
  Search,
  Sparkles,
  X,
} from "lucide-react";

function FigmaIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" />
      <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" />
      <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z" />
      <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" />
      <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" />
    </svg>
  );
}
import {
  DESIGN_SYSTEM_PLATFORMS,
  filterDesignSystems,
  getBrandAsset,
  type DesignSystemCollection,
  type DesignSystemEntry,
  type DesignSystemLanguage,
  type DesignSystemPlatform,
  type DesignSystemSort,
  type DesignSystemView,
} from "@/lib/design-systems";

const STORAGE_KEY = "scrimui-dsh-prefs:v1";

interface StoredPrefs {
  favorites: string[];
  language: DesignSystemLanguage;
  view: DesignSystemView;
}

function BrandMark({ system, large = false }: { system: DesignSystemEntry; large?: boolean }) {
  const brand = getBrandAsset(system);
  const sizeClass = large ? "h-12 w-12 rounded-xl text-lg" : "h-9 w-9 rounded-lg text-sm";

  if (!brand) {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex shrink-0 items-center justify-center font-semibold text-white select-none ${sizeClass}`}
        style={{ backgroundColor: system.color }}
      >
        {system.mark}
      </span>
    );
  }

  const imgClass = brand.crop
    ? "h-full w-full object-cover"
    : large
      ? "h-7 w-7 object-contain"
      : "h-5 w-5 object-contain";

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden border border-(--border) bg-(--card) ${sizeClass}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={brand.light}
        alt=""
        loading="lazy"
        draggable={false}
        className={`${imgClass} ${brand.dark ? "dark:hidden" : ""}`}
      />
      {brand.dark && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={brand.dark}
          alt=""
          loading="lazy"
          draggable={false}
          className={`hidden dark:block ${imgClass}`}
        />
      )}
    </span>
  );
}

export function DesignSystemsHub({ systems }: { systems: DesignSystemEntry[] }) {
  const [query, setQuery] = useState("");
  const [platform, setPlatform] = useState<DesignSystemPlatform | "All">("All");
  const [collection, setCollection] = useState<DesignSystemCollection>("all");
  const [sort, setSort] = useState<DesignSystemSort>("featured");
  const [view, setView] = useState<DesignSystemView>("list");
  const [language, setLanguage] = useState<DesignSystemLanguage>("en");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [selected, setSelected] = useState<DesignSystemEntry | null>(null);

  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoredPrefs>;
        if (Array.isArray(parsed.favorites)) {
          setFavorites(parsed.favorites.filter((x): x is string => typeof x === "string"));
        }
        if (parsed.language === "zh" || parsed.language === "en") setLanguage(parsed.language);
        if (parsed.view === "grid" || parsed.view === "list") setView(parsed.view);
      }
    } catch {
      // Ignore storage read failures
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: StoredPrefs = { favorites, language, view };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage write failures
    }
  }, [favorites, language, view, hydrated]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && selected) {
        setSelected(null);
        return;
      }
      if (
        e.key === "/" &&
        !selected &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  const figmaCount = useMemo(() => systems.filter((s) => Boolean(s.figma)).length, [systems]);

  const filtered = useMemo(
    () =>
      filterDesignSystems(systems, {
        query,
        platform,
        collection,
        favorites,
        sort,
      }),
    [systems, query, platform, collection, favorites, sort],
  );

  const favSet = useMemo(() => new Set(favorites), [favorites]);

  function toggleFavorite(id: string) {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  return (
    <div className="mt-8 space-y-6">
      {/* Control bar */}
      <div className="rounded-2xl border border-(--border) bg-(--card)/85 p-4 shadow-(--shadow-sm) backdrop-blur-md">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Search input */}
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-(--muted-foreground)"
              aria-hidden="true"
            />
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                language === "zh"
                  ? "搜索设计系统、公司或关键词（如 Ant、Shopify、电商…）按 / 聚焦"
                  : "Search design systems, companies, or tags (press / to focus)…"
              }
              aria-label="Search design systems"
              className="h-10 w-full rounded-xl border border-(--border) bg-(--background) pr-9 pl-9 text-sm text-(--foreground) placeholder:text-(--muted-foreground) focus:border-(--foreground)/40 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-(--muted-foreground) hover:text-(--foreground)"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Right-side toggles: sort, language, view */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Sort order"
              className="inline-flex rounded-xl border border-(--border) bg-(--background) p-0.5 text-xs"
            >
              <button
                type="button"
                onClick={() => setSort("featured")}
                className={`rounded-lg px-2.5 py-1.5 font-medium transition-colors ${
                  sort === "featured"
                    ? "bg-(--primary-muted) text-(--foreground)"
                    : "text-(--muted-foreground) hover:text-(--foreground)"
                }`}
              >
                {language === "zh" ? "知名优先" : "Featured"}
              </button>
              <button
                type="button"
                onClick={() => setSort("az")}
                className={`rounded-lg px-2.5 py-1.5 font-medium transition-colors ${
                  sort === "az"
                    ? "bg-(--primary-muted) text-(--foreground)"
                    : "text-(--muted-foreground) hover:text-(--foreground)"
                }`}
              >
                A–Z
              </button>
            </div>

            <div
              role="group"
              aria-label="Description language"
              className="inline-flex rounded-xl border border-(--border) bg-(--background) p-0.5 text-xs"
            >
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`rounded-lg px-2.5 py-1.5 font-medium transition-colors ${
                  language === "en"
                    ? "bg-(--primary-muted) text-(--foreground)"
                    : "text-(--muted-foreground) hover:text-(--foreground)"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage("zh")}
                className={`rounded-lg px-2.5 py-1.5 font-medium transition-colors ${
                  language === "zh"
                    ? "bg-(--primary-muted) text-(--foreground)"
                    : "text-(--muted-foreground) hover:text-(--foreground)"
                }`}
              >
                中文
              </button>
            </div>

            <div
              role="group"
              aria-label="Layout view"
              className="inline-flex rounded-xl border border-(--border) bg-(--background) p-0.5"
            >
              <button
                type="button"
                onClick={() => setView("list")}
                aria-label="List view"
                aria-pressed={view === "list"}
                className={`rounded-lg p-1.5 transition-colors ${
                  view === "list"
                    ? "bg-(--primary-muted) text-(--foreground)"
                    : "text-(--muted-foreground) hover:text-(--foreground)"
                }`}
              >
                <List className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setView("grid")}
                aria-label="Grid view"
                aria-pressed={view === "grid"}
                className={`rounded-lg p-1.5 transition-colors ${
                  view === "grid"
                    ? "bg-(--primary-muted) text-(--foreground)"
                    : "text-(--muted-foreground) hover:text-(--foreground)"
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Collection tabs + Platform pills */}
        <div className="mt-3 flex flex-col gap-3 border-t border-(--border)/70 pt-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                {
                  id: "all",
                  label: language === "zh" ? "全部" : "All",
                  count: systems.length,
                },
                {
                  id: "figma",
                  label: language === "zh" ? "含 Figma" : "Figma Ready",
                  count: figmaCount,
                },
                {
                  id: "favorites",
                  label: language === "zh" ? "已收藏" : "Saved",
                  count: favorites.length,
                },
              ] as const
            ).map((tab) => {
              const active = collection === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCollection(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    active
                      ? "bg-(--foreground) text-(--background)"
                      : "bg-(--muted) text-(--muted-foreground) hover:text-(--foreground)"
                  }`}
                >
                  {tab.id === "figma" && <FigmaIcon className="h-3 w-3" />}
                  {tab.id === "favorites" && <Bookmark className="h-3 w-3" />}
                  <span>{tab.label}</span>
                  <span className="opacity-70">{tab.count}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1">
            {(["All", ...DESIGN_SYSTEM_PLATFORMS] as const).map((p) => {
              const active = platform === p;
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPlatform(p)}
                  className={`rounded-full px-2.5 py-1 text-xs transition-colors ${
                    active
                      ? "bg-(--primary-muted) font-medium text-(--foreground)"
                      : "text-(--muted-foreground) hover:bg-(--muted) hover:text-(--foreground)"
                  }`}
                >
                  {p === "All" && language === "zh" ? "全平台" : p}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between text-xs text-(--muted-foreground)">
        <p>
          {language === "zh"
            ? `共显示 ${filtered.length} / ${systems.length} 个设计系统`
            : `Showing ${filtered.length} of ${systems.length} design systems`}
        </p>
        {(query || platform !== "All" || collection !== "all") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setPlatform("All");
              setCollection("all");
            }}
            className="underline underline-offset-4 hover:text-(--foreground)"
          >
            {language === "zh" ? "重置筛选" : "Reset filters"}
          </button>
        )}
      </div>

      {/* Empty state */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-(--border) py-16 text-center">
          <p className="text-sm font-medium text-(--foreground)">
            {collection === "favorites"
              ? language === "zh"
                ? "还没有收藏任何设计系统"
                : "No saved design systems yet"
              : language === "zh"
                ? "没有匹配的设计系统"
                : "No matching design systems"}
          </p>
          <p className="mt-1 text-xs text-(--muted-foreground)">
            {collection === "favorites"
              ? language === "zh"
                ? "点击列表右侧的书签图标即可将常用体系收藏到本机。"
                : "Click the bookmark icon on any system to save it locally."
              : language === "zh"
                ? "试试更换关键词，或切换回“全平台 / 全部”。"
                : "Try another keyword or clear your platform filter."}
          </p>
        </div>
      ) : view === "list" ? (
        /* List view */
        <div className="divide-y divide-(--border) overflow-hidden rounded-2xl border border-(--border) bg-(--card) shadow-(--shadow-sm)">
          {filtered.map((system) => {
            const saved = favSet.has(system.id);
            return (
              <div
                key={system.id}
                className="group flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-(--muted)/50"
              >
                <button
                  type="button"
                  onClick={() => setSelected(system)}
                  className="flex min-w-0 flex-1 items-center gap-3.5 text-left"
                >
                  <BrandMark system={system} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="truncate text-sm font-medium text-(--foreground) group-hover:underline group-hover:underline-offset-4">
                        {system.name}
                      </span>
                      <span className="truncate text-xs text-(--muted-foreground)">
                        {system.company}
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-xs text-(--muted-foreground)">
                      {system.description[language]}
                    </p>
                  </div>
                </button>

                <div className="flex shrink-0 items-center gap-1.5">
                  <div className="hidden items-center gap-1 md:flex">
                    {system.platforms.slice(0, 3).map((p) => (
                      <span
                        key={p}
                        className="rounded-md bg-(--muted) px-1.5 py-0.5 text-[11px] text-(--muted-foreground)"
                      >
                        {p}
                      </span>
                    ))}
                  </div>

                  {system.figma && (
                    <a
                      href={system.figma}
                      target="_blank"
                      rel="noreferrer noopener"
                      title="Open Figma kit"
                      aria-label={`Open ${system.name} on Figma`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-(--border) bg-(--background) text-(--muted-foreground) transition-colors hover:text-(--foreground)"
                    >
                      <FigmaIcon className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {system.website && (
                    <a
                      href={system.website}
                      target="_blank"
                      rel="noreferrer noopener"
                      title="Open website"
                      aria-label={`Open ${system.name} website`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-(--border) bg-(--background) text-(--muted-foreground) transition-colors hover:text-(--foreground)"
                    >
                      <Globe className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleFavorite(system.id)}
                    aria-label={saved ? `Remove ${system.name} from saved` : `Save ${system.name}`}
                    aria-pressed={saved}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
                      saved
                        ? "border-(--foreground)/30 bg-(--primary-muted) text-(--foreground)"
                        : "border-(--border) bg-(--background) text-(--muted-foreground) hover:text-(--foreground)"
                    }`}
                  >
                    <Bookmark className={`h-3.5 w-3.5 ${saved ? "fill-current" : ""}`} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Grid view */
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((system) => {
            const saved = favSet.has(system.id);
            return (
              <div
                key={system.id}
                className="flex flex-col justify-between rounded-2xl border border-(--border) bg-(--card) p-4 shadow-(--shadow-sm) transition-all duration-200 hover:-translate-y-0.5 hover:border-(--foreground)/25 hover:shadow-(--shadow-md)"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelected(system)}
                      className="flex min-w-0 items-center gap-3 text-left"
                    >
                      <BrandMark system={system} />
                      <div className="min-w-0">
                        <h2 className="truncate text-sm font-medium text-(--foreground) hover:underline hover:underline-offset-4">
                          {system.name}
                        </h2>
                        <p className="truncate text-xs text-(--muted-foreground)">
                          {system.company}
                        </p>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleFavorite(system.id)}
                      aria-label={
                        saved ? `Remove ${system.name} from saved` : `Save ${system.name}`
                      }
                      aria-pressed={saved}
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                        saved
                          ? "border-(--foreground)/30 bg-(--primary-muted) text-(--foreground)"
                          : "border-(--border) bg-(--background) text-(--muted-foreground) hover:text-(--foreground)"
                      }`}
                    >
                      <Bookmark className={`h-3.5 w-3.5 ${saved ? "fill-current" : ""}`} />
                    </button>
                  </div>

                  <p className="mt-3 line-clamp-2 text-xs leading-5 text-(--muted-foreground)">
                    {system.description[language]}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-(--border)/60 pt-3">
                  <div className="flex flex-wrap gap-1">
                    {system.platforms.slice(0, 3).map((p) => (
                      <span
                        key={p}
                        className="rounded-md bg-(--muted) px-1.5 py-0.5 text-[11px] text-(--muted-foreground)"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5">
                    {system.figma && (
                      <a
                        href={system.figma}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1 rounded-lg border border-(--border) bg-(--background) px-2 py-1 text-[11px] font-medium text-(--muted-foreground) transition-colors hover:text-(--foreground)"
                      >
                        <FigmaIcon className="h-3 w-3" />
                        <span>Figma</span>
                      </a>
                    )}
                    {system.website && (
                      <a
                        href={system.website}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1 rounded-lg border border-(--border) bg-(--background) px-2 py-1 text-[11px] font-medium text-(--muted-foreground) transition-colors hover:text-(--foreground)"
                      >
                        <ExternalLink className="h-3 w-3" />
                        <span>{language === "zh" ? "官网" : "Docs"}</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Subtle Pro CTA bridge */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-(--border) bg-(--muted)/40 p-5 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-(--primary-muted) text-(--foreground)">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-medium text-(--foreground)">
              {language === "zh"
                ? "想直接把专业设计体系落地到 AI 产品里？"
                : "Building an AI product on top of these design systems?"}
            </p>
            <p className="mt-0.5 text-xs text-(--muted-foreground)">
              {language === "zh"
                ? "浏览 Scrim UI 的开源 AI 组件与完整生产级 Pro 应用模板（流式对话、推理链、工具审批）。"
                : "Pair them with Scrim UI’s copy-ready AI components and full-stack Pro app templates."}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/components"
            className="rounded-full border border-(--border) bg-(--background) px-3.5 py-1.5 text-xs font-medium text-(--foreground) transition-colors hover:bg-(--muted)"
          >
            {language === "zh" ? "浏览组件" : "Components"}
          </Link>
          <Link
            href="/pro"
            className="rounded-full bg-(--primary) px-3.5 py-1.5 text-xs font-medium text-(--primary-foreground) transition-colors hover:bg-(--primary-hover)"
          >
            {language === "zh" ? "查看 Pro 模板" : "Explore Pro"}
          </Link>
        </div>
      </div>

      {/* Detail Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dsh-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-(--border) bg-(--background) p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <BrandMark system={selected} large />
                <div>
                  <h2 id="dsh-modal-title" className="text-lg font-semibold text-(--foreground)">
                    {selected.name}
                  </h2>
                  <p className="text-xs text-(--muted-foreground)">{selected.company}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close details"
                className="rounded-lg p-1.5 text-(--muted-foreground) hover:bg-(--muted) hover:text-(--foreground)"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-6 text-(--foreground)/90">
              {selected.description[language]}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {selected.platforms.map((p) => (
                <span
                  key={p}
                  className="rounded-md bg-(--muted) px-2 py-0.5 text-xs text-(--muted-foreground)"
                >
                  {p}
                </span>
              ))}
              {selected.aliases.slice(0, 6).map((alias) => (
                <span
                  key={alias}
                  className="rounded-md border border-(--border) px-2 py-0.5 text-xs text-(--muted-foreground)"
                >
                  {alias}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-(--border) pt-4">
              <button
                type="button"
                onClick={() => toggleFavorite(selected.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                  favSet.has(selected.id)
                    ? "border-(--foreground)/30 bg-(--primary-muted) text-(--foreground)"
                    : "border-(--border) bg-(--background) text-(--muted-foreground) hover:text-(--foreground)"
                }`}
              >
                <Bookmark
                  className={`h-3.5 w-3.5 ${favSet.has(selected.id) ? "fill-current" : ""}`}
                />
                <span>
                  {favSet.has(selected.id)
                    ? language === "zh"
                      ? "已收藏"
                      : "Saved"
                    : language === "zh"
                      ? "收藏"
                      : "Save"}
                </span>
              </button>

              <div className="flex flex-wrap items-center gap-2">
                {selected.figma && (
                  <a
                    href={selected.figma}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 rounded-full border border-(--border) bg-(--background) px-4 py-2 text-xs font-medium text-(--foreground) transition-colors hover:bg-(--muted)"
                  >
                    <FigmaIcon className="h-3.5 w-3.5" />
                    <span>{language === "zh" ? "打开 Figma 资源" : "Open Figma Kit"}</span>
                  </a>
                )}
                {selected.website && (
                  <a
                    href={selected.website}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 rounded-full bg-(--primary) px-4 py-2 text-xs font-medium text-(--primary-foreground) transition-colors hover:bg-(--primary-hover)"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>{language === "zh" ? "访问官网文档" : "Visit Docs"}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
