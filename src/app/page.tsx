import Link from "next/link";
import { ArrowUpRight, BarChart3, Layers, Sparkles } from "lucide-react";
import { HeroBentoShowcase } from "@/components/site/hero-bento-showcase";
import { HeroAnimatedHeader } from "@/components/site/hero-animated-title";
import { DesignSystemsMarquee } from "@/components/site/design-systems-marquee";
import { featuredTools } from "@/lib/tools";
import { designSystems, figmaDesignSystemCount } from "@/lib/design-systems";
import { kokonutAIComponents } from "@/lib/kokonut-ai-catalog";
import { flagshipPatterns } from "@/lib/flagship-patterns";
import { KokonutAIPreview } from "@/components/component-page/kokonut-ai-preview";
import { ToolCard } from "@/components/site/tool-card";
import DotField from "@/components/ui/dot-field";

const HERO_BENTO_SLUGS = new Set([
  "status-island",
  "liquid-gauge",
  "detent-dial",
  "split-flap-text",
  "liquid-slider",
  "pull-cord",
  "tear-button",
  "slide-to-confirm",
  "hold-button",
]);

export default function Home() {
  const totalComponents = kokonutAIComponents.length;
  const galleryKokonutComponents = kokonutAIComponents
    .filter((item) => !HERO_BENTO_SLUGS.has(item.slug))
    .slice(0, 9);

  return (
    <div>
      {/* Hero with interactive physical DotField + subtle drifting ambient glow */}
      <section className="home-hero relative overflow-hidden border-b border-(--border)/60">
        {/* Interactive halftone membrane background */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_75%_55%_at_50%_18%,#000_25%,transparent_100%)] dark:opacity-18"
        >
          <DotField spacing={26} seed={42} className="h-full w-full" />
        </div>
        <div
          aria-hidden="true"
          className="animate-ambient-drift pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-sky-500/[0.07] via-emerald-400/[0.05] to-indigo-500/[0.07] blur-3xl dark:from-sky-400/[0.09] dark:via-emerald-400/[0.06] dark:to-indigo-400/[0.09]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: "var(--gradient-glow)" }}
        />

        <div className="pointer-events-none relative mx-auto max-w-[1280px] px-4 pt-10 sm:px-6 sm:pt-14">
          <HeroAnimatedHeader
            designSystemsCount={designSystems.length}
            figmaCount={figmaDesignSystemCount}
            componentCount={totalComponents}
          />
        </div>

        <div className="relative mt-9 pb-14 sm:mt-11 sm:pb-16">
          <HeroBentoShowcase />
        </div>
      </section>

      <DesignSystemsMarquee total={designSystems.length} />

      <div id="components" className="site-container scroll-mt-24 pt-14 pb-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3 border-b border-(--border) pb-5">
          <div>
            <p className="text-xs font-medium tracking-wide text-(--muted-foreground) uppercase">
              Motion &amp; AI Component Library
            </p>
            <h2 className="mt-1 text-xl font-semibold tracking-[-0.025em] text-(--foreground)">
              More interactive components
            </h2>
          </div>
          <Link
            href="/components"
            className="group inline-flex items-center gap-1 text-xs font-medium text-(--muted-foreground) transition-colors hover:text-(--foreground)"
          >
            <span>{totalComponents} components in the library</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <section>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {galleryKokonutComponents.map((item) => (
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

        <section className="mt-20">
          <SectionHeading
            eyebrow="Interactive Workflows"
            title="Complete interface patterns"
            href="/patterns"
            label="All patterns"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {flagshipPatterns.slice(0, 3).map((pattern) => (
              <article key={pattern.slug} className="gallery-card group">
                <KokonutAIPreview slug={pattern.heroComponentSlug} compact />
                <div className="flex items-center justify-between gap-3 px-5 py-4">
                  <div className="min-w-0">
                    <h3 className="text-sm font-medium tracking-[-0.01em]">{pattern.name}</h3>
                    <p className="mt-1 truncate text-xs text-(--muted-foreground)">
                      {pattern.componentSlugs.length} interactive modules · {pattern.eyebrow}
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
                  href={`/patterns/${pattern.slug}`}
                  aria-label={`View ${pattern.name}`}
                  className="absolute inset-0 z-10 rounded-2xl"
                />
              </article>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <SectionHeading
            eyebrow="Browser Utilities"
            title="Tools for your workflow"
            href="/tools"
            label="All tools"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTools.slice(0, 3).map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* Bento Explorer */}
        <section className="mt-20">
          <div className="mb-6">
            <p className="text-xs font-medium tracking-wide text-(--muted-foreground) uppercase">
              Ecosystem
            </p>
            <h2 className="mt-1 text-xl font-semibold tracking-[-0.025em] text-(--foreground)">
              More from Scrim UI
            </h2>
          </div>

          <nav aria-label="More from Scrim UI" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            <Link
              href="/design-systems"
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-(--border) bg-(--card) p-6 shadow-(--shadow-sm) transition-all duration-200 hover:-translate-y-0.5 hover:border-(--foreground)/25 hover:shadow-(--shadow-md) lg:col-span-2"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-(--border) bg-(--stage) text-(--foreground)">
                  <Layers className="h-5 w-5" />
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-(--primary-muted) px-2.5 py-1 text-[11px] font-medium text-(--foreground)">
                  {designSystems.length} Systems · {figmaDesignSystemCount} Figma
                </span>
              </div>
              <div className="mt-6">
                <h3 className="flex items-center gap-1.5 text-base font-semibold tracking-[-0.015em] text-(--foreground)">
                  <span>Design Systems Hub</span>
                  <ArrowUpRight className="h-4 w-4 text-(--muted-foreground) transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-(--foreground)" />
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-(--muted-foreground)">
                  Official design systems from Apple, Google, Shopify, Ant Design, GitHub, and
                  more — with direct Figma kits and platform filters.
                </p>
              </div>
            </Link>

            <Link
              href="/tools/chart-studio"
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-(--border) bg-(--card) p-6 shadow-(--shadow-sm) transition-all duration-200 hover:-translate-y-0.5 hover:border-(--foreground)/25 hover:shadow-(--shadow-md) lg:col-span-2"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-(--border) bg-(--stage) text-(--foreground)">
                  <BarChart3 className="h-5 w-5" />
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-(--primary-muted) px-2.5 py-1 text-[11px] font-medium text-(--foreground)">
                  Free Browser Studio
                </span>
              </div>
              <div className="mt-6">
                <h3 className="flex items-center gap-1.5 text-base font-semibold tracking-[-0.015em] text-(--foreground)">
                  <span>Chart Studio</span>
                  <ArrowUpRight className="h-4 w-4 text-(--muted-foreground) transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-(--foreground)" />
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-(--muted-foreground)">
                  Design interactive charts visually in your browser with Apache ECharts — tweak
                  themes, edit data live, and export clean configs.
                </p>
              </div>
            </Link>

            <Link
              href="/pro"
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-(--border) bg-(--card) p-6 shadow-(--shadow-sm) transition-all duration-200 hover:-translate-y-0.5 hover:border-(--foreground)/25 hover:shadow-(--shadow-md) lg:col-span-2"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-(--border) bg-(--stage) text-(--foreground)">
                  <Sparkles className="h-5 w-5" />
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-(--primary) px-2.5 py-1 text-[11px] font-medium text-(--primary-foreground)">
                  One-time Pro
                </span>
              </div>
              <div className="mt-6">
                <h3 className="flex items-center gap-1.5 text-base font-semibold tracking-[-0.015em] text-(--foreground)">
                  <span>Scrim UI Pro</span>
                  <ArrowUpRight className="h-4 w-4 text-(--muted-foreground) transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-(--foreground)" />
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-(--muted-foreground)">
                  Unlock full-stack Next.js AI templates, pro component packs, and lifetime
                  updates with a single one-time payment.
                </p>
              </div>
            </Link>
          </nav>
        </section>
      </div>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  href,
  label,
}: {
  eyebrow: string;
  title: string;
  href: string;
  label: string;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <p className="text-xs font-medium tracking-wide text-(--muted-foreground) uppercase">
          {eyebrow}
        </p>
        <h2 className="mt-1 text-xl font-semibold tracking-[-0.025em] text-(--foreground)">
          {title}
        </h2>
      </div>
      <Link
        href={href}
        className="group inline-flex items-center gap-1 text-xs font-medium text-(--muted-foreground) transition-colors hover:text-(--foreground)"
      >
        <span>{label}</span>
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </div>
  );
}
