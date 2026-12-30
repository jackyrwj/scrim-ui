import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { CatalogHeader } from "@/components/site/catalog-header";
import { JsonLd } from "@/components/site/json-ld";
import { DesignSystemsHub } from "@/components/design-systems/design-systems-hub";
import {
  DESIGN_SYSTEM_COLLECTIONS,
  buildDesignSystemsJsonLd,
  getDesignSystemCollection,
  getSystemsForCollection,
} from "@/lib/design-systems";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return DESIGN_SYSTEM_COLLECTIONS.map((c) => ({ collection: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ collection: string }>;
}): Promise<Metadata> {
  const { collection: slug } = await params;
  const col = getDesignSystemCollection(slug);
  if (!col) return { title: "Design Systems" };
  const count = getSystemsForCollection(col).length;
  return {
    title: `${count} ${col.seoTitle}`,
    description: col.description,
    alternates: { canonical: `${SITE_URL}/design-systems/${col.slug}` },
  };
}

export default async function DesignSystemCollectionPage({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  const { collection: slug } = await params;
  const col = getDesignSystemCollection(slug);
  if (!col) notFound();

  const items = getSystemsForCollection(col);
  const others = DESIGN_SYSTEM_COLLECTIONS.filter((c) => c.slug !== col.slug);
  const pageUrl = `${SITE_URL}/design-systems/${col.slug}`;

  return (
    <div className="site-container py-12 sm:py-16">
      <JsonLd
        data={buildDesignSystemsJsonLd(
          `${items.length} ${col.title}`,
          col.description,
          pageUrl,
          items,
        )}
      />

      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-1.5 text-sm text-(--muted-foreground)"
      >
        <Link href="/design-systems" className="transition-colors hover:text-(--foreground)">
          Design Systems
        </Link>
        <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />
        <span className="text-(--foreground)">{col.label}</span>
      </nav>

      <CatalogHeader eyebrow={col.eyebrow} title={`${items.length} ${col.title}`}>
        {col.intro}
      </CatalogHeader>

      <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
        <Link
          href="/design-systems"
          className="rounded-full border border-(--border) px-3 py-1.5 text-(--muted-foreground) transition-colors hover:bg-(--muted) hover:text-(--foreground)"
        >
          All Design Systems
        </Link>
        {others.map((other) => (
          <Link
            key={other.slug}
            href={`/design-systems/${other.slug}`}
            className="rounded-full border border-(--border) px-3 py-1.5 text-(--muted-foreground) transition-colors hover:bg-(--muted) hover:text-(--foreground)"
          >
            {other.label} ({getSystemsForCollection(other).length})
          </Link>
        ))}
      </div>

      <DesignSystemsHub systems={items} />
    </div>
  );
}
