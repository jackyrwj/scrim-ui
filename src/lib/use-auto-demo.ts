"use client";

import { type RefObject, useEffect } from "react";

export type AutoDemoMode = "auto" | "click" | "sweep" | "none";

function hashString(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) {
    h = (h * 31 + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function isSafeInteractive(el: Element): el is HTMLElement {
  if (!(el instanceof HTMLElement)) return false;
  if (el.closest("a[href]")) return false;
  if (el.hasAttribute("disabled") || el.getAttribute("aria-disabled") === "true") return false;
  if (el.tagName === "BUTTON" && (el as HTMLButtonElement).type === "submit") return false;
  if (el.tagName === "INPUT") {
    const t = (el as HTMLInputElement).type;
    if (t !== "checkbox" && t !== "radio") return false;
  }
  if (el.offsetWidth === 0 || el.offsetHeight === 0) return false;
  const label = (el.textContent || el.getAttribute("aria-label") || "").toLowerCase();
  if (label.includes("download") || label.includes("copy") || label.includes("delete") || label.includes("close")) {
    return false;
  }
  return true;
}

/**
 * Gently drives hover/pointer sweeps and safe toggle clicks inside a preview
 * container while it is visible in the viewport, pausing immediately whenever
 * the user hovers/touches the container or prefers reduced motion.
 */
export function useAutoDemo(
  ref: RefObject<HTMLElement | null>,
  {
    enabled = true,
    mode = "auto",
    seed = "default",
    intervalMs = 2600,
  }: {
    enabled?: boolean;
    mode?: AutoDemoMode;
    seed?: string;
    intervalMs?: number;
  } = {},
) {
  useEffect(() => {
    if (!enabled || mode === "none") return;
    if (typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const el = ref.current;
    if (!el) return;

    let inView = true;
    let userHovering = false;
    let hoveredChild: HTMLElement | null = null;
    let clickCursor = 0;

    const onRealEnter = (e: PointerEvent) => {
      if (e.isTrusted) userHovering = true;
    };
    const onRealLeave = (e: PointerEvent) => {
      if (e.isTrusted) userHovering = false;
    };
    const onRealDown = (e: PointerEvent) => {
      if (e.isTrusted) userHovering = true;
    };

    el.addEventListener("pointerenter", onRealEnter);
    el.addEventListener("pointerleave", onRealLeave);
    el.addEventListener("pointerdown", onRealDown);

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          inView = entries.some((entry) => entry.isIntersecting);
        },
        { threshold: 0.15 },
      );
      io.observe(el);
    }

    const hash = hashString(seed);
    const staggerMs = 450 + (hash % 1400);

    // 1. Continuous smooth pointer sweep (drives hover, dock wave, tilt, cursor trails, dot fields)
    let rafId = 0;
    let lastSweep = 0;
    const sweepPhase = (hash % 360) * (Math.PI / 180);

    const runSweep = (now: number) => {
      rafId = window.requestAnimationFrame(runSweep);
      if (!inView || userHovering || document.hidden) return;
      if (now - lastSweep < 45) return; // ~22fps is plenty smooth and super light on CPU
      lastSweep = now;

      const rect = el.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;

      const t = now * 0.0014 + sweepPhase;
      const nx = 0.5 + 0.36 * Math.sin(t);
      const ny = 0.5 + 0.24 * Math.cos(t * 0.77);
      const clientX = rect.left + rect.width * nx;
      const clientY = rect.top + rect.height * ny;

      const target =
        (el.firstElementChild as HTMLElement | null) ?? el;

      if (hoveredChild !== target) {
        hoveredChild = target;
        target.dispatchEvent(new PointerEvent("pointerenter", { clientX, clientY, bubbles: false }));
        target.dispatchEvent(new MouseEvent("mouseenter", { clientX, clientY, bubbles: false }));
      }

      target.dispatchEvent(new PointerEvent("pointermove", { clientX, clientY, bubbles: true }));
      target.dispatchEvent(new MouseEvent("mousemove", { clientX, clientY, bubbles: true }));
    };

    if (mode === "auto" || mode === "sweep") {
      rafId = window.requestAnimationFrame(runSweep);
    }

    // 2. Periodic safe click/toggle + hover pulse on inner interactive controls
    let intervalId = 0;
    const startTimeout = window.setTimeout(() => {
      const tick = () => {
        if (!inView || userHovering || document.hidden) return;
        const candidates = Array.from(
          el.querySelectorAll(
            '[role="switch"], [role="tab"], input[type="checkbox"], button',
          ),
        ).filter(isSafeInteractive);

        if (candidates.length > 0 && (mode === "auto" || mode === "click")) {
          const next = candidates[clickCursor % candidates.length];
          clickCursor += 1;
          // Use click() without synthetic pointerdown so drag handlers calling
          // setPointerCapture(event.pointerId) never throw NotFoundError.
          try {
            next.dispatchEvent(new MouseEvent("mouseenter", { bubbles: false }));
            next.click();
          } catch {
            // Ignore any synthetic interaction error inside third-party demos
          }
        } else if (mode === "auto") {
          // Toggle hover enter/leave on first child for pure hover-triggered demos (e.g. Fancy LetterSwap)
          const inner = el.querySelector("[data-slot], button, span, h1, h2, p, div > div") as HTMLElement | null;
          if (inner) {
            const enter = clickCursor % 2 === 0;
            clickCursor += 1;
            inner.dispatchEvent(new MouseEvent(enter ? "mouseenter" : "mouseleave", { bubbles: true }));
            inner.dispatchEvent(new PointerEvent(enter ? "pointerenter" : "pointerleave", { bubbles: true }));
          }
        }
      };

      tick();
      intervalId = window.setInterval(tick, intervalMs + (hash % 700));
    }, staggerMs);

    return () => {
      window.clearTimeout(startTimeout);
      if (intervalId) window.clearInterval(intervalId);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (io) io.disconnect();
      el.removeEventListener("pointerenter", onRealEnter);
      el.removeEventListener("pointerleave", onRealLeave);
      el.removeEventListener("pointerdown", onRealDown);
    };
  }, [ref, enabled, mode, seed, intervalMs]);
}
