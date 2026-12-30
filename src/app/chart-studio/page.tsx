import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BarChart3, Sparkles } from "lucide-react";
import { CHART_STUDIO_FIGMA_URL, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Chart Studio — Interactive ECharts Builder & Figma Plugin",
  description:
    "Try Chart Studio free in your browser with 43 Apache ECharts types, CSV/Excel import, and custom themes — or install the official Figma plugin to insert editable charts directly into Figma, FigJam & Slides.",
  alternates: { canonical: `${SITE_URL}/chart-studio` },
};

export default function ChartStudioPage() {
  return (
    <div className="site-container py-8 sm:py-10">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-(--border) bg-(--card) text-(--foreground)">
              <BarChart3 className="h-4 w-4" />
            </span>
            <h1 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">Chart Studio</h1>
            <span className="rounded-full bg-(--primary-muted) px-2.5 py-0.5 text-[11px] font-medium text-(--foreground)">
              Figma Plugin · Web Sandbox
            </span>
          </div>
          <p className="mt-2 text-sm text-(--muted-foreground)">
            Try 43 chart types right in your browser with CSV/Excel import and live theme presets.
            Ready to put charts on your canvas? Install the official Figma plugin for Figma, FigJam
            &amp; Slides.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={CHART_STUDIO_FIGMA_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 rounded-full bg-(--primary) px-4 py-2 text-xs font-medium text-(--primary-foreground) shadow-(--shadow-sm) transition-colors hover:bg-(--primary-hover)"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Install in Figma</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href="/apps/chart-studio/index.html"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 rounded-full border border-(--border) bg-(--card) px-4 py-2 text-xs font-medium text-(--foreground) shadow-(--shadow-sm) transition-colors hover:bg-(--muted)"
          >
            <span>Open fullscreen</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-(--border) bg-(--card) shadow-(--shadow-md)">
        <iframe
          src="/apps/chart-studio/index.html"
          title="Chart Studio — Interactive ECharts Builder"
          className="h-[78vh] min-h-[640px] w-full border-0"
          allow="clipboard-read; clipboard-write"
        />
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-(--border) bg-(--card) px-5 py-4 text-xs text-(--muted-foreground)">
        <p>
          <span className="font-medium text-(--foreground)">Using Figma?</span> Install{" "}
          <a
            href={CHART_STUDIO_FIGMA_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="font-medium text-(--foreground) underline underline-offset-4 hover:opacity-80"
          >
            Chart Studio on Figma Community ↗
          </a>{" "}
          to insert crisp charts directly into your design files, or explore{" "}
          <Link
            href="/design-systems"
            className="font-medium text-(--foreground) underline underline-offset-4 hover:opacity-80"
          >
            153 official Design Systems
          </Link>{" "}
          on Scrim UI.
        </p>
        <Link
          href="/components"
          className="inline-flex shrink-0 items-center gap-1 font-medium text-(--foreground) hover:opacity-80"
        >
          <span>Browse 141 React Components</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
