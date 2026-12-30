import * as fs from "node:fs";
import * as path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import {
  getKokonutAIComponent,
  kokonutAIComponents,
} from "@/lib/kokonut-ai-catalog";
import { KokonutAIPreview } from "./kokonut-ai-preview";
import { CodeBlock } from "./code-block";

function readSource(sourceFile: string): string {
  try {
    return fs.readFileSync(
      path.join(process.cwd(), "src", "components", sourceFile),
      "utf8",
    );
  } catch {
    return "// Source file unavailable";
  }
}

export function KokonutAIDetail({ slug }: { slug: string }) {
  const entry = getKokonutAIComponent(slug);
  if (!entry) notFound();

  const source = readSource(entry.sourceFile);
  const related = kokonutAIComponents
    .filter((item) => item.slug !== entry.slug && item.group === entry.group)
    .slice(0, 3);

  return (
    <div className="detail-page">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-(--muted-foreground)">
        <Link href="/components" className="hover:text-(--foreground)">
          Components
        </Link>
        <span className="mx-2">/</span>
        <span className="text-(--foreground)">{entry.name}</span>
      </nav>

      <header className="max-w-2xl">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-(--primary-muted) px-2.5 py-1 text-[11px] font-medium text-(--foreground)">
            {entry.group}
          </span>
          <span className="rounded-full border border-(--border) px-2.5 py-1 text-[11px] text-(--muted-foreground)">
            React · Tailwind · Motion · MIT
          </span>
        </div>
        <h1 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{entry.name}</h1>
        <p className="mt-3 text-base leading-7 text-(--muted-foreground)">{entry.description}</p>
      </header>

      <section className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-medium text-(--foreground)">Interactive Preview</h2>
          <span className="text-xs text-(--muted-foreground)">Try clicking, typing, or dragging</span>
        </div>
        <KokonutAIPreview slug={entry.slug} />
      </section>

      <section className="mt-10">
        <h2 className="mb-3 text-sm font-medium text-(--foreground)">Dependencies</h2>
        <div className="rounded-xl border border-(--border) bg-(--card) px-4 py-3 font-mono text-xs text-(--foreground)">
          npm install motion lucide-react
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-medium text-(--foreground)">Component Source</h2>
          <span className="font-mono text-xs text-(--muted-foreground)">{entry.sourceFile}</span>
        </div>
        <CodeBlock code={source} filename={entry.sourceFile} />
      </section>

      {related.length > 0 && (
        <section className="mt-14 border-t border-(--border) pt-8">
          <h2 className="mb-4 text-sm font-medium text-(--foreground)">More in {entry.group}</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/components/${item.slug}`}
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
      )}
    </div>
  );
}
