import Link from "next/link";
import type { Metadata } from "next";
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
import { SITE_URL } from "@/lib/site";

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

      <DesignSystemsHub systems={designSystems} />
    </div>
  );
}
