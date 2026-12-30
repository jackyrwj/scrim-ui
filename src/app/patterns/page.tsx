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

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {flagshipPatterns.map((pattern) => {
          const modules = pattern.componentSlugs
            .map((slug) => getKokonutAIComponent(slug))
            .filter((item): item is NonNullable<typeof item> => Boolean(item));

          return (
            <article key={pattern.slug} className="gallery-card group relative flex flex-col">
              <KokonutAIPreview slug={pattern.heroComponentSlug} compact />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-medium tracking-wide text-(--muted-foreground) uppercase">
                      {pattern.eyebrow}
                    </p>
                    <h2 className="mt-1 text-base font-semibold tracking-[-0.015em] text-(--foreground)">
                      {pattern.name}
                    </h2>
                  </div>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-(--muted-foreground) transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-(--foreground)"
                  />
                </div>
                <p className="mt-2 text-xs leading-5 text-(--muted-foreground)">
                  {pattern.description}
                </p>

                <div className="mt-auto pt-4">
                  <p className="text-[11px] font-medium tracking-wide text-(--muted-foreground) uppercase">
                    {modules.length} interactive modules
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {modules.map((mod) => (
                      <span
                        key={mod.slug}
                        className="rounded-full border border-(--border) bg-(--stage) px-2.5 py-0.5 text-[11px] text-(--muted-foreground)"
                      >
                        {mod.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <Link
                href={`/patterns/${pattern.slug}`}
                aria-label={`View ${pattern.name}`}
                className="absolute inset-0 z-10 rounded-2xl"
              />
            </article>
          );
        })}
      </div>
    </div>
  );
}
