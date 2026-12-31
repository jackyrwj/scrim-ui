import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { resources, resourceCategories } from "@/lib/resources";
import { ResourcesBrowser } from "@/components/resources/resources-browser";
import { AdsterraBanner } from "@/components/ads/adsterra-banner";
import { CatalogHeader } from "@/components/site/catalog-header";

export const metadata: Metadata = {
  title: "Curated AI Interface Resources",
  description:
    "Explore curated libraries, generators, design tools, assets and guides for building AI interfaces, each with a clear note on when to use it.",
};

export default function ResourcesPage() {
  return (
    <div className="catalog-page">
      <CatalogHeader eyebrow="The resource directory" title="Resources">
        Explore {resources.length} libraries, generators, design tools, assets, and guides —
        each with a clear note on when to use it.
      </CatalogHeader>

      <AdsterraBanner />

      {/* The browser reads `?category=` (the link a detail page comes back on)
          via useSearchParams, which is URL data — reading it on the server
          would make this whole route render on demand. Behind Suspense it
          stays a prerendered page whose filter resolves on the client. */}
      <Suspense fallback={<div className="mt-8 h-[60vh]" />}>
        <ResourcesBrowser entries={resources} categories={resourceCategories} />
      </Suspense>

      <p className="mt-10 text-sm text-(--muted-foreground)">
        Curated by hand, with source attribution. Some resources are freemium — check the vendor
        for current pricing and terms. Looking for official brand design systems and Figma kits?
        Browse the{" "}
        <Link href="/design-systems" className="font-medium text-(--foreground) underline underline-offset-4">
          Design Systems Hub
        </Link>{" "}
        or{" "}
        <Link href="/design-systems/figma" className="font-medium text-(--foreground) underline underline-offset-4">
          Figma Design System Kits
        </Link>
        .
      </p>
    </div>
  );
}
