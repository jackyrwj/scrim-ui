"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, BarChart3, BookOpen, ChevronDown, Compass, Layers } from "lucide-react";
import { exploreNav, siteNav } from "@/lib/nav";

const navItems = siteNav.filter((item) => item.href !== "/pro");
const EXPLORE_KEY = "__explore__";

function ExploreIcon({ name }: { name: (typeof exploreNav)[number]["icon"] }) {
  switch (name) {
    case "layers":
      return <Layers className="h-4 w-4" />;
    case "book":
      return <BookOpen className="h-4 w-4" />;
    case "chart":
      return <BarChart3 className="h-4 w-4" />;
    case "compass":
      return <Compass className="h-4 w-4" />;
  }
}

export function PrimaryNav() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});
  const closeTimer = useRef<number | null>(null);
  const hoverOpenedAt = useRef<number>(0);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [pill, setPill] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const isExploreRoute =
    exploreNav.some((item) => pathname.startsWith(item.href)) || pathname.startsWith("/icons");
  const activeKey =
    navItems.find((item) => pathname.startsWith(item.href))?.href ??
    (isExploreRoute ? EXPLORE_KEY : null);
  const targetKey = exploreOpen ? EXPLORE_KEY : hoveredKey ?? activeKey;

  const syncPill = useCallback((key: string | null) => {
    const navEl = navRef.current;
    const itemEl = key ? itemRefs.current[key] : null;
    if (!navEl || !itemEl) {
      setPill((prev) => (prev.opacity === 0 ? prev : { ...prev, opacity: 0 }));
      return;
    }
    setPill({
      left: itemEl.offsetLeft,
      width: itemEl.offsetWidth,
      opacity: 1,
    });
  }, []);

  useLayoutEffect(() => {
    syncPill(targetKey);
  }, [targetKey, syncPill]);

  useEffect(() => {
    const onResize = () => syncPill(targetKey);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExploreOpen(false);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [targetKey, syncPill]);

  // Close dropdown when route changes
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    if (exploreOpen) setExploreOpen(false);
  }

  const openExplore = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setHoveredKey(EXPLORE_KEY);
    if (!exploreOpen) hoverOpenedAt.current = Date.now();
    setExploreOpen(true);
  };

  const scheduleCloseExplore = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      setExploreOpen(false);
      setHoveredKey(null);
    }, 140);
  };

  return (
    <nav
      ref={navRef}
      aria-label="Primary"
      onMouseLeave={() => {
        setHoveredKey(null);
        scheduleCloseExplore();
      }}
      className="relative hidden items-center gap-0.5 rounded-full border border-(--border)/75 bg-(--card)/75 p-1 text-[13px] shadow-(--shadow-sm) md:flex"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-(--primary-muted) transition-[transform,width,opacity] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{
          transform: `translateX(${pill.left}px)`,
          width: `${pill.width}px`,
          opacity: pill.opacity,
        }}
      />

      {navItems.map((item) => {
        const active = activeKey === item.href;
        return (
          <Link
            key={item.href}
            ref={(el) => {
              itemRefs.current[item.href] = el;
            }}
            href={item.href}
            aria-current={active ? "page" : undefined}
            onMouseEnter={() => {
              if (closeTimer.current) window.clearTimeout(closeTimer.current);
              setExploreOpen(false);
              setHoveredKey(item.href);
            }}
            onFocus={() => setHoveredKey(item.href)}
            onBlur={() => setHoveredKey(null)}
            className={`relative z-10 rounded-full px-3.5 py-1.5 transition-colors duration-150 ${
              active
                ? "font-medium text-(--foreground)"
                : "text-(--muted-foreground) hover:text-(--foreground)"
            }`}
          >
            {item.label}
          </Link>
        );
      })}

      {/* Explore dropdown trigger */}
      <div
        className="relative"
        onMouseEnter={openExplore}
        onMouseLeave={scheduleCloseExplore}
      >
        <button
          ref={(el) => {
            itemRefs.current[EXPLORE_KEY] = el;
          }}
          type="button"
          aria-expanded={exploreOpen}
          aria-haspopup="menu"
          onClick={() => {
            if (exploreOpen && Date.now() - hoverOpenedAt.current < 400) return;
            setExploreOpen((prev) => !prev);
          }}
          className={`relative z-10 inline-flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-1.5 transition-colors duration-150 ${
            activeKey === EXPLORE_KEY || exploreOpen
              ? "font-medium text-(--foreground)"
              : "text-(--muted-foreground) hover:text-(--foreground)"
          }`}
        >
          <span>Explore</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${
              exploreOpen ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {exploreOpen && (
          <div
            role="menu"
            onMouseEnter={openExplore}
            onMouseLeave={scheduleCloseExplore}
            className="absolute top-full left-1/2 z-50 mt-3 w-[440px] -translate-x-1/2 rounded-2xl border border-(--border) bg-(--card)/95 p-2.5 shadow-(--shadow-md) backdrop-blur-xl"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {exploreNav.map((item) => {
                const active = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    role="menuitem"
                    onClick={() => setExploreOpen(false)}
                    className={`group flex items-start gap-3 rounded-xl p-3 transition-colors ${
                      active ? "bg-(--primary-muted)" : "hover:bg-(--muted)/70"
                    }`}
                  >
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-(--border) bg-(--stage) text-(--foreground)">
                      <ExploreIcon name={item.icon} />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1 text-xs font-semibold text-(--foreground)">
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-70" />
                      </div>
                      <p className="mt-0.5 text-[11px] leading-4 text-(--muted-foreground)">
                        {item.description}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-(--border)/70 px-3 pt-2 text-[11px] text-(--muted-foreground)">
              <span>Looking for model &amp; brand SVGs?</span>
              <Link
                href="/icons"
                onClick={() => setExploreOpen(false)}
                className="font-medium text-(--foreground) hover:opacity-75"
              >
                AI &amp; Brand Icons →
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
