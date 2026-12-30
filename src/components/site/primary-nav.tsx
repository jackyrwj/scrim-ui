"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteNav } from "@/lib/nav";

const navItems = siteNav.filter((item) => item.href !== "/pro");

export function PrimaryNav() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [pill, setPill] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const activeHref = navItems.find((item) => pathname.startsWith(item.href))?.href ?? null;
  const targetHref = hoveredHref ?? activeHref;

  const syncPill = useCallback((href: string | null) => {
    const navEl = navRef.current;
    const itemEl = href ? itemRefs.current[href] : null;
    if (!navEl || !itemEl) {
      setPill((prev) => (prev.opacity === 0 ? prev : { ...prev, opacity: 0 }));
      return;
    }
    const navRect = navEl.getBoundingClientRect();
    const itemRect = itemEl.getBoundingClientRect();
    setPill({
      left: itemRect.left - navRect.left,
      width: itemRect.width,
      opacity: 1,
    });
  }, []);

  useLayoutEffect(() => {
    syncPill(targetHref);
  }, [targetHref, syncPill]);

  useEffect(() => {
    const onResize = () => syncPill(targetHref);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [targetHref, syncPill]);

  return (
    <nav
      ref={navRef}
      aria-label="Primary"
      onMouseLeave={() => setHoveredHref(null)}
      className="relative hidden items-center gap-0.5 rounded-full border border-(--border)/75 bg-(--card)/75 p-1 text-[13px] shadow-(--shadow-sm) xl:flex"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1 bottom-1 rounded-full bg-(--primary-muted) transition-[transform,width,opacity] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{
          transform: `translateX(${pill.left}px)`,
          width: `${pill.width}px`,
          opacity: pill.opacity,
        }}
      />
      {navItems.map((item) => {
        const active = activeHref === item.href;
        return (
          <Link
            key={item.href}
            ref={(el) => {
              itemRefs.current[item.href] = el;
            }}
            href={item.href}
            aria-current={active ? "page" : undefined}
            onMouseEnter={() => setHoveredHref(item.href)}
            onFocus={() => setHoveredHref(item.href)}
            onBlur={() => setHoveredHref(null)}
            className={`relative z-10 rounded-full px-3 py-1.5 transition-colors duration-150 ${
              active
                ? "font-medium text-(--foreground)"
                : "text-(--muted-foreground) hover:text-(--foreground)"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
