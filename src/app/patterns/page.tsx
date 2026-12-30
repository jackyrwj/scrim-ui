import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { flagshipPatterns } from "@/lib/flagship-patterns";
import { getKokonutAIComponent } from "@/lib/kokonut-ai-catalog";
import { KokonutAIPreview } from "@/components/component-page/kokonut-ai-preview";
import { AdsterraBanner } from "@/components/ads/adsterra-banner";
import { CatalogHeader } from "@/components/site/catalog-header";

export const metadata: Metadata = {
  title: "Complete AI Interface Patterns",
  description:
    "Explore interactive multi-component AI workflows built from our MIT-licensed Motion and AI UI component library.",
};

export default function PatternsPage() {
  return (
    <div className="catalog-page">
      <CatalogHeader eyebrow="Interactive workflows" title="Patterns">
        Multi-component AI product screens wired together as live interactive sandboxes — each
        composed from our copy-ready React, Tailwind CSS, and Motion components.
      </CatalogHeader>

      <AdsterraBanner />

      <div className="mt-12 grid gap-x-6 gap-y-9 md:grid-cols-2">
        {flagshipPatterns.map((pattern) => {
          const modules = pattern.componentSlugs
            .map((slug) => getKokonutAIComponent(slug))
            .filter((item): item is NonNullable<typeof item> => Boolean(item));

          return (
            <article key={pattern.slug} className="gallery-card group relative flex flex-col">
              <KokonutAIPreview slug={pattern.heroComponentSlug} compact />
              <div className="mt-3 flex flex-1 flex-col px-1">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <h2 className="truncate text-[15px] font-medium tracking-[-0.015em] text-(--foreground)">
                      {pattern.name}
                    </h2>
                    <span className="shrink-0 rounded-full bg-(--foreground)/[0.06] px-2 py-0.5 text-[10px] font-medium text-(--muted-foreground)">
                      {modules.length} modules
                    </span>
                  </div>
                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="shrink-0 text-(--muted-foreground) opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-(--foreground) group-hover:opacity-100"
                  />
                </div>
                <p className="mt-1 line-clamp-2 text-xs leading-5 text-(--muted-foreground)">
                  {pattern.description}
                </p>
              </div>
              <Link
                href={`/patterns/${pattern.slug}`}
                aria-label={`View ${pattern.name}`}
                className="absolute inset-0 z-10 rounded-[22px]"
              />
            </article>
          );
        })}
      </div>
    </div>
  );
}
