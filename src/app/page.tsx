import Link from "next/link";
import { ArrowUpRight, BookOpen, Compass, Layers, LayoutTemplate, Sparkles } from "lucide-react";
import { HeroTemplateCarousel } from "@/components/site/hero-template-carousel";
import { components, patterns } from "@/lib/registry";
import { aicssComponents } from "@/lib/aicss-catalog";
import { recreatedComponents } from "@/lib/recreated-catalog";
import { featuredTools } from "@/lib/tools";
import { designSystems, figmaDesignSystemCount } from "@/lib/design-systems";
import { GalleryCard } from "@/components/site/gallery-card";
import { PatternPreview } from "@/components/site/pattern-preview";
import { ToolCard } from "@/components/site/tool-card";
import DotField from "@/components/ui/dot-field";
import SlideTextButton from "@/components/ui/slide-text-button";

const popularSlugs = [
  "prompt-input",
  "streaming-message",
  "reasoning",
  "tool-call",
  "code-execution",
  "citation-ui",
];

export default function Home() {
  const published = components.filter((component) => component.status === "published");
  const totalComponents = published.length + aicssComponents.length + recreatedComponents.length;

  return (
    <div>
      {/* Hero with interactive physical DotField */}
      <section className="home-hero relative overflow-hidden border-b border-(--border)/60">
        {/* Interactive halftone membrane background */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_30%,#000_45%,transparent_100%)] dark:opacity-30"
        >
          <DotField spacing={22} seed={42} className="h-full w-full" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: "var(--gradient-glow)" }}
        />

        <div className="pointer-events-none relative mx-auto max-w-[1536px] px-4 pt-12 sm:px-6 sm:pt-20">
          <div className="mx-auto max-w-4xl text-center">
            {/* Announcement pill pointing to the newly integrated Design Systems Hub */}
            <div className="pointer-events-auto mb-6 flex justify-center">
              <Link
                href="/design-systems"
                className="group inline-flex items-center gap-2 rounded-full border border-(--border) bg-(--card)/85 px-3.5 py-1.5 text-xs font-medium text-(--muted-foreground) shadow-(--shadow-sm) backdrop-blur-md transition-all duration-200 hover:border-(--foreground)/25 hover:text-(--foreground)"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>
                  Design Systems Hub · {designSystems.length} systems &amp;{" "}
                  {figmaDesignSystemCount} Figma kits
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            <h1 className="display-title display-title--hero relative z-10 pb-[0.08em] text-4xl leading-[1.06] font-semibold tracking-[-0.04em] text-balance sm:text-6xl">
              Design and build better AI interfaces
            </h1>
            <p className="relative z-0 mx-auto mt-4 max-w-2xl text-balance text-base leading-7 text-(--muted-foreground) sm:text-lg sm:leading-8">
              Copy-ready React components, complete agent patterns, practical browser tools, and{" "}
              {designSystems.length} official design systems in one workspace.
            </p>

            {/* Primary & Secondary SlideTextButton CTAs */}
            <div className="pointer-events-auto mt-7 flex flex-wrap items-center justify-center gap-3">
              <SlideTextButton
                href="/components"
                text="Browse Components"
                hoverText={`Explore ${totalComponents}+ Components →`}
                className="h-11 rounded-full px-6 text-sm shadow-(--shadow-md) md:min-w-52"
              />
              <SlideTextButton
                href="/design-systems"
                text="Design Systems Hub"
                hoverText={`${designSystems.length} Official Systems →`}
                variant="ghost"
                className="h-11 rounded-full border-(--border) bg-(--card)/85 px-6 text-sm shadow-(--shadow-sm) backdrop-blur-md md:min-w-52"
              />
            </div>
          </div>
        </div>

        <div className="relative mt-10 pb-8 sm:mt-12 sm:pb-12">
          <HeroTemplateCarousel />
        </div>
      </section>

      <div id="components" className="site-container scroll-mt-24 pt-14 pb-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3 border-b border-(--border) pb-5">
          <div>
            <p className="text-xs font-medium tracking-wide text-(--muted-foreground) uppercase">
              Component Library
            </p>
            <h2 className="mt-1 text-xl font-semibold tracking-[-0.025em] text-(--foreground)">
              Production-ready AI components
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
            {popularSlugs
              .map((slug) => published.find((component) => component.slug === slug))
              .filter((component) => component !== undefined)
              .map((component) => (
                <GalleryCard
                  key={component.slug}
                  {...component}
                  variants={component.variants.length}
                  pro={component.tier === "pro"}
                />
              ))}
            {aicssComponents
              .filter((component) => ["orbs", "code-block", "file-diff"].includes(component.slug))
              .map((component) => (
                <GalleryCard key={component.slug} {...component} aicss />
              ))}
          </div>
        </section>

        <section className="mt-20">
          <SectionHeading
            eyebrow="Workflows"
            title="Complete interface patterns"
            href="/patterns"
            label="All patterns"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {patterns.slice(0, 3).map((pattern) => (
              <Link key={pattern.slug} href={`/patterns/${pattern.slug}`} className="gallery-card group">
                <PatternPreview slug={pattern.slug} />
                <div className="flex items-center justify-between gap-3 px-5 py-4">
                  <div>
                    <h3 className="text-sm font-medium tracking-[-0.01em]">{pattern.name}</h3>
                    <p className="mt-1 text-xs text-(--muted-foreground)">React + Tailwind</p>
                  </div>
                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="shrink-0 text-(--muted-foreground) transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-(--foreground)"
                  />
                </div>
              </Link>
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
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-(--border) bg-(--card) p-6 shadow-(--shadow-sm) transition-all duration-200 hover:-translate-y-0.5 hover:border-(--foreground)/25 hover:shadow-(--shadow-md) lg:col-span-3"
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
                  Browse official design systems from Apple, Google, Shopify, Ant Design, GitHub,
                  and more — with direct Figma kits and platform filters.
                </p>
              </div>
            </Link>

            <Link
              href="/templates"
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-(--border) bg-(--card) p-6 shadow-(--shadow-sm) transition-all duration-200 hover:-translate-y-0.5 hover:border-(--foreground)/25 hover:shadow-(--shadow-md) lg:col-span-3"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-(--border) bg-(--stage) text-(--foreground)">
                  <LayoutTemplate className="h-5 w-5" />
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-(--primary) px-2.5 py-1 text-[11px] font-medium text-(--primary-foreground)">
                  Pro Templates
                </span>
              </div>
              <div className="mt-6">
                <h3 className="flex items-center gap-1.5 text-base font-semibold tracking-[-0.015em] text-(--foreground)">
                  <span>Full-Stack AI App Templates</span>
                  <ArrowUpRight className="h-4 w-4 text-(--muted-foreground) transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-(--foreground)" />
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-(--muted-foreground)">
                  Start with complete Next.js applications — streaming chat, RAG Q&amp;A, voice
                  assistant, and resumable agent consoles.
                </p>
              </div>
            </Link>

            {[
              {
                href: "/icons",
                label: "Icons",
                description: "Find the right visual language for AI actions",
                icon: Sparkles,
              },
              {
                href: "/resources",
                label: "Resources",
                description: "Curated libraries, generators & design tools",
                icon: BookOpen,
              },
              {
                href: "/inspiration",
                label: "Inspiration",
                description: "Teardowns of real AI product interfaces",
                icon: Compass,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex flex-col justify-between rounded-2xl border border-(--border) bg-(--card) p-5 shadow-(--shadow-sm) transition-all duration-200 hover:-translate-y-0.5 hover:border-(--foreground)/25 hover:shadow-(--shadow-md) lg:col-span-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-(--border) bg-(--stage) text-(--muted-foreground) transition-colors group-hover:text-(--foreground)">
                      <Icon className="h-4 w-4" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-(--muted-foreground) transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-(--foreground)" />
                  </div>
                  <div className="mt-5">
                    <span className="text-sm font-medium text-(--foreground)">{item.label}</span>
                    <p className="mt-1 text-xs leading-5 text-(--muted-foreground)">
                      {item.description}
                    </p>
                  </div>
                </Link>
              );
            })}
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
