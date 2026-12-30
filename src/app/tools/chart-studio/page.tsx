import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BarChart3 } from "lucide-react";

export const metadata: Metadata = {
  title: "Chart Studio — Interactive ECharts Visualization Builder",
  description:
    "Create publication-grade charts in your browser with Apache ECharts, CSV/Excel import, custom themes, and SVG/PNG/PDF export.",
};

export default function ChartStudioPage() {
  return (
    <div className="site-container py-8 sm:py-10">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <nav aria-label="Breadcrumb" className="mb-2 text-xs text-(--muted-foreground)">
            <Link href="/tools" className="hover:text-(--foreground)">
              Tools
            </Link>
            <span className="mx-2">/</span>
            <span className="text-(--foreground)">Chart Studio</span>
          </nav>
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-(--border) bg-(--card) text-(--foreground)">
              <BarChart3 className="h-4 w-4" />
            </span>
            <h1 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">Chart Studio</h1>
            <span className="rounded-full bg-(--primary-muted) px-2.5 py-0.5 text-[11px] font-medium text-(--foreground)">
              Apache ECharts · Local
            </span>
          </div>
          <p className="mt-1.5 text-sm text-(--muted-foreground)">
            Import CSV or Excel, switch presets and palettes, and export crisp SVG/PNG/PDF charts —
            running 100% in your browser.
          </p>
        </div>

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

      <div className="overflow-hidden rounded-2xl border border-(--border) bg-(--card) shadow-(--shadow-md)">
        <iframe
          src="/apps/chart-studio/index.html"
          title="Chart Studio — Interactive ECharts Builder"
          className="h-[78vh] min-h-[640px] w-full border-0"
          allow="clipboard-read; clipboard-write"
        />
      </div>
    </div>
  );
}
