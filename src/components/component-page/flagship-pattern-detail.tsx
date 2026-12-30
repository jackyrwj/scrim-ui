import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getFlagshipPattern, flagshipPatterns } from "@/lib/flagship-patterns";
import { getKokonutAIComponent } from "@/lib/kokonut-ai-catalog";
import { KokonutAIPreview } from "@/components/component-page/kokonut-ai-preview";

export function FlagshipPatternDetail({ slug }: { slug: string }) {
  const pattern = getFlagshipPattern(slug);
  if (!pattern) notFound();

  const parts = pattern.componentSlugs
    .map((s) => getKokonutAIComponent(s))
    .filter((c) => c !== undefined);

  const others = flagshipPatterns.filter((p) => p.slug !== pattern.slug);

  return (
    <div className="detail-page">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-(--muted-foreground)">
        <Link href="/patterns" className="hover:text-(--foreground)">
          Patterns
        </Link>
        <span className="mx-2">/</span>
        <span className="text-(--foreground)">{pattern.name}</span>
      </nav>

      <header className="max-w-2xl">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-(--primary-muted) px-2.5 py-1 text-[11px] font-medium text-(--foreground)">
            {pattern.eyebrow}
          </span>
          <span className="rounded-full border border-(--border) px-2.5 py-1 text-[11px] text-(--muted-foreground)">
            {parts.length} Interactive Modules · React + Motion
          </span>
        </div>
        <h1 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{pattern.name}</h1>
        <p className="mt-3 text-base leading-7 text-(--muted-foreground)">{pattern.description}</p>
      </header>

      <div className="mt-10 space-y-10">
        {parts.map((comp, idx) => (
          <section key={comp.slug} className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-(--primary-muted) font-mono text-[11px] font-medium text-(--foreground)">
                  0{idx + 1}
                </span>
                <h2 className="text-base font-medium text-(--foreground)">{comp.name}</h2>
                <span className="hidden text-xs text-(--muted-foreground) sm:inline">
                  — {comp.tagline}
                </span>
              </div>
              <Link
                href={`/components/${comp.slug}`}
                className="group inline-flex items-center gap-1 text-xs font-medium text-(--muted-foreground) transition-colors hover:text-(--foreground)"
              >
                <span>Get source code</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
            <KokonutAIPreview slug={comp.slug} />
          </section>
        ))}
      </div>

      <section className="mt-14 border-t border-(--border) pt-8">
        <h2 className="mb-4 text-sm font-medium text-(--foreground)">More Flagship Patterns</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {others.map((item) => (
            <Link
              key={item.slug}
              href={`/patterns/${item.slug}`}
              className="group rounded-2xl border border-(--border) bg-(--card) p-4 shadow-(--shadow-sm) transition-all duration-200 hover:-translate-y-0.5 hover:border-(--foreground)/25 hover:shadow-(--shadow-md)"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium text-(--foreground)">{item.name}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-(--muted-foreground) transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-(--foreground)" />
              </div>
              <p className="mt-1.5 text-xs leading-5 text-(--muted-foreground)">{item.tagline}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
