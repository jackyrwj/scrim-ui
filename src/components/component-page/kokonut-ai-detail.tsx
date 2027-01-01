import * as fs from "node:fs";
import * as path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Lock, Sparkles } from "lucide-react";
import {
  getKokonutAIComponent,
  isFlagshipPro,
  kokonutAIComponents,
  proFlagshipCount,
} from "@/lib/kokonut-ai-catalog";
import { PRO_PRICE } from "@/lib/pro";
import { hasActiveEntitlement } from "@/lib/account-store.server";
import { clerkConfigured, getViewer } from "@/lib/auth.server";
import { databaseConfigured } from "@/lib/db.server";
import { KokonutAIPreview } from "./kokonut-ai-preview";
import { CodeBlock } from "./code-block";
import { TrackedLink } from "@/components/site/tracked-cta";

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

export async function KokonutAIDetail({ slug }: { slug: string }) {
  const entry = getKokonutAIComponent(slug);
  if (!entry) notFound();

  const isPro = isFlagshipPro(entry.slug);
  const authReady = clerkConfigured();
  let unlocked = !isPro;

  if (isPro && authReady && databaseConfigured()) {
    try {
      const viewer = await getViewer();
      if (viewer) {
        unlocked = await hasActiveEntitlement(viewer.id);
      }
    } catch (error) {
      console.error("[component-detail] Entitlement check failed:", error);
    }
  }

  // Never read or send Pro source to the browser when locked.
  const source = unlocked ? readSource(entry.sourceFile) : null;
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
          {isPro ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-(--primary) px-2.5 py-1 text-[11px] font-semibold text-(--primary-foreground)">
              <Lock className="h-3 w-3" aria-hidden="true" />
              Pro Component
            </span>
          ) : (
            <span className="rounded-full border border-(--border) px-2.5 py-1 text-[11px] text-(--muted-foreground)">
              Free · MIT
            </span>
          )}
          <span className="rounded-full border border-(--border) px-2.5 py-1 text-[11px] text-(--muted-foreground)">
            React · Tailwind · Motion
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

        {unlocked && source !== null ? (
          <CodeBlock code={source} filename={entry.sourceFile} />
        ) : (
          <div className="relative overflow-hidden rounded-2xl border border-(--border) bg-(--card) p-8 shadow-(--shadow-sm)">
            {/* Decorative blurred skeleton lines — real source is never sent */}
            <div aria-hidden="true" className="pointer-events-none select-none space-y-2.5 opacity-25 blur-[3px]">
              <div className="h-3 w-48 rounded bg-(--muted-foreground)/40" />
              <div className="h-3 w-72 rounded bg-(--muted-foreground)/30" />
              <div className="h-3 w-64 rounded bg-(--muted-foreground)/35" />
              <div className="h-3 w-80 rounded bg-(--muted-foreground)/25" />
              <div className="h-3 w-56 rounded bg-(--muted-foreground)/30" />
            </div>

            <div className="relative z-10 mt-2 flex flex-col items-center text-center">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-(--border) bg-(--stage) text-(--foreground)">
                <Lock className="h-4 w-4" />
              </span>
              <h3 className="mt-3 text-base font-semibold tracking-[-0.015em] text-(--foreground)">
                Unlock {entry.name} source code
              </h3>
              <p className="mt-1.5 max-w-md text-xs leading-5 text-(--muted-foreground)">
                Unlock {entry.name} plus all {proFlagshipCount - 1} other Pro physics, shader &amp;
                AI components with one payment — early-bird {PRO_PRICE} (reg. $49), lifetime
                updates.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <TrackedLink
                  href="/pro"
                  event="pro_paywall_click"
                  params={{ slug: entry.slug, group: entry.group }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-(--primary) px-5 py-2 text-xs font-medium text-(--primary-foreground) shadow-(--shadow-sm) transition-colors hover:bg-(--primary-hover)"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Get Pro — {PRO_PRICE} one-time</span>
                </TrackedLink>
                {authReady && (
                  <TrackedLink
                    href={`/sign-in?redirect_url=/components/${entry.slug}`}
                    rel="nofollow"
                    event="pro_paywall_signin"
                    params={{ slug: entry.slug }}
                    className="inline-flex items-center rounded-full border border-(--border) px-4 py-2 text-xs font-medium text-(--foreground) transition-colors hover:bg-(--muted)"
                  >
                    Already Pro? Sign in
                  </TrackedLink>
                )}
              </div>
            </div>
          </div>
        )}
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
                  <div className="flex min-w-0 items-center gap-1.5">
                    <span className="truncate text-sm font-medium text-(--foreground)">
                      {item.name}
                    </span>
                    {isFlagshipPro(item.slug) && (
                      <span className="shrink-0 rounded-full bg-(--primary) px-1.5 py-0.5 text-[9px] font-semibold text-(--primary-foreground) uppercase">
                        Pro
                      </span>
                    )}
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-(--muted-foreground) transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-(--foreground)" />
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
