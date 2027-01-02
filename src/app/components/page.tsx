import { Suspense } from "react";
import type { Metadata } from "next";
import {
  freeFlagshipCount,
  kokonutAIComponents,
  proFlagshipCount,
} from "@/lib/kokonut-ai-catalog";
import { AdsterraBanner } from "@/components/ads/adsterra-banner";
import { CatalogHeader } from "@/components/site/catalog-header";
import { ComponentsCatalogClient } from "@/components/component-page/components-catalog-client";

export const metadata: Metadata = {
  title: "Interactive Motion & AI UI Components",
  description: `Explore ${kokonutAIComponents.length} copy-ready React physics micro-interactions, Bencho blocks, shader backgrounds, and AI interface components powered by Motion.`,
};

export default function ComponentsPage() {
  return (
    <div className="catalog-page">
      <CatalogHeader eyebrow="The component library" title="Components">
        {kokonutAIComponents.length} curated, copy-ready React components — {freeFlagshipCount}{" "}
        free and {proFlagshipCount} Pro components spanning physics micro-interactions, tactile
        controls, shader backgrounds, typography effects, and AI workflows.
      </CatalogHeader>

      <AdsterraBanner />

      <Suspense
        fallback={
          <div className="mt-8 text-xs text-(--muted-foreground)">Loading component catalog…</div>
        }
      >
        <ComponentsCatalogClient
          items={kokonutAIComponents}
          freeCount={freeFlagshipCount}
          proCount={proFlagshipCount}
        />
      </Suspense>
    </div>
  );
}
