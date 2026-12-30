import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { FLAGSHIP_GROUPS, kokonutAIComponents } from "@/lib/kokonut-ai-catalog";
import { KokonutAIPreview } from "@/components/component-page/kokonut-ai-preview";
import { AdsterraBanner } from "@/components/ads/adsterra-banner";
import { CatalogHeader } from "@/components/site/catalog-header";

export const metadata: Metadata = {
  title: "Interactive Motion & AI UI Components",
  description:
    "Explore 141 copy-ready React physics micro-interactions, Bencho blocks, shader backgrounds, and AI interface components powered by Motion.",
};

export default function ComponentsPage() {
  return (
    <div className="catalog-page">
      <CatalogHeader eyebrow="The component library" title="Components">
        {kokonutAIComponents.length} curated, copy-ready React components — combining Bencho
        physics blocks, tactile controls, shader backgrounds, typography effects, and AI
        workflows. All MIT licensed.
      </CatalogHeader>

      <nav aria-label="Jump to category" className="mt-8 flex flex-wrap gap-2">
        {FLAGSHIP_GROUPS.map((group, idx) => {
          const count = kokonutAIComponents.filter((item) => item.group === group.key).length;
          return (
            <a
              key={group.slug}
              href={`#${group.slug}`}
              className={
                idx === 0
                  ? "rounded-full bg-(--foreground) px-3.5 py-2 text-xs font-medium text-(--background) transition-opacity hover:opacity-90"
                  : "rounded-full bg-(--primary-muted) px-3.5 py-2 text-xs text-(--muted-foreground) transition-colors hover:text-(--foreground)"
              }
            >
              {group.key} ({count})
            </a>
          );
        })}
      </nav>

      <AdsterraBanner />

      <div className="mt-12 space-y-16">
        {FLAGSHIP_GROUPS.map((group) => {
          const items = kokonutAIComponents.filter((item) => item.group === group.key);
          if (!items.length) return null;
          return (
            <section key={group.slug} id={group.slug} className="scroll-mt-24">
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3 border-b border-(--border)/70 pb-3">
                <div>
                  <h2 className="text-base font-semibold tracking-[-0.015em] text-(--foreground)">
                    {group.key}
                  </h2>
                  <p className="mt-1 text-xs text-(--muted-foreground)">{group.description}</p>
                </div>
                <span className="text-xs tabular-nums text-(--muted-foreground)">
                  {items.length} components
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {items.map((item) => (
                  <article key={item.slug} className="gallery-card group">
                    <KokonutAIPreview slug={item.slug} compact />
                    <div className="flex items-center justify-between gap-3 px-5 py-4">
                      <div className="min-w-0">
                        <h3 className="text-sm font-medium tracking-[-0.01em]">{item.name}</h3>
                        <p className="mt-1 truncate text-xs text-(--muted-foreground)">
                          {item.tagline}
                        </p>
                      </div>
                      <ArrowUpRight
                        size={15}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="shrink-0 text-(--muted-foreground) transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-(--foreground)"
                      />
                    </div>
                    <Link
                      href={`/components/${item.slug}`}
                      aria-label={`View ${item.name}`}
                      className="absolute inset-0 z-10 rounded-2xl"
                    />
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
