import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, BarChart3 } from "lucide-react";
import { CatalogHeader } from "@/components/site/catalog-header";
import { JsonLd } from "@/components/site/json-ld";
import { DesignSystemsHub } from "@/components/design-systems/design-systems-hub";
import {
  DESIGN_SYSTEM_COLLECTIONS,
  buildDesignSystemsJsonLd,
  designSystems,
  figmaDesignSystemCount,
  getSystemsForCollection,
} from "@/lib/design-systems";
import { CHART_STUDIO_FIGMA_URL, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Design Systems Hub — 153 Official Design Systems & Figma Kits",
  description:
    "Browse 153 curated design systems from Apple, Google, Shopify, Ant Design, GitHub, and more — with 82 direct Figma kit links, platform filters, and bilingual notes.",
  alternates: { canonical: `${SITE_URL}/design-systems` },
};

export default function DesignSystemsPage() {
  return (
    <div className="site-container py-12 sm:py-16">
      <JsonLd
        data={buildDesignSystemsJsonLd(
          "Design Systems Hub",
          "Curated directory of 153 official design systems and 82 Figma resource kits.",
          `${SITE_URL}/design-systems`,
          designSystems,
        )}
      />

      <CatalogHeader eyebrow="Design System Hub" title="Design Systems">
        Explore {designSystems.length} official design systems and {figmaDesignSystemCount} Figma
        resource kits — filter by platform, search in English or Chinese, and bookmark your go-to
        references.
      </CatalogHeader>

      <nav aria-label="Curated collections" className="mt-6 flex flex-wrap items-center gap-2 text-xs">
        <span className="text-(--muted-foreground)">Collections:</span>
        {DESIGN_SYSTEM_COLLECTIONS.map((col) => (
          <Link
            key={col.slug}
            href={`/design-systems/${col.slug}`}
            className="rounded-full border border-(--border) px-3 py-1.5 text-(--muted-foreground) transition-colors hover:bg-(--muted) hover:text-(--foreground)"
          >
            {col.label} ({getSystemsForCollection(col).length})
          </Link>
        ))}
      </nav>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-(--border) bg-(--card) px-5 py-4 shadow-(--shadow-sm)">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-(--border) bg-(--stage) text-(--foreground)">
            <BarChart3 className="h-4 w-4" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold tracking-[-0.01em] text-(--foreground)">
                Designing dashboards in Figma?
              </span>
              <span className="rounded-full bg-(--primary-muted) px-2 py-0.5 text-[10px] font-medium text-(--foreground)">
                Our Figma Plugin
              </span>
            </div>
            <p className="mt-0.5 text-xs text-(--muted-foreground)">
              Try Chart Studio — 43 ECharts visualizations with CSV/Excel import, built for Figma,
              FigJam &amp; Slides.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/chart-studio"
            className="inline-flex items-center gap-1 rounded-full border border-(--border) px-3.5 py-1.5 text-xs font-medium text-(--foreground) transition-colors hover:bg-(--muted)"
          >
            <span>Try Web Sandbox</span>
          </Link>
          <a
            href={CHART_STUDIO_FIGMA_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1 rounded-full bg-(--primary) px-3.5 py-1.5 text-xs font-medium text-(--primary-foreground) transition-colors hover:bg-(--primary-hover)"
          >
            <span>Install in Figma</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <DesignSystemsHub systems={designSystems} />
    </div>
  );
}
