import type { Metadata } from "next";
import Link from "next/link";
import { Check, Code2, Cpu, ShieldCheck, Sparkles } from "lucide-react";
import {
  FLAGSHIP_GROUPS,
  freeFlagshipCount,
  isFlagshipPro,
  kokonutAIComponents,
  proFlagshipCount,
} from "@/lib/kokonut-ai-catalog";
import { designSystems, figmaDesignSystemCount } from "@/lib/design-systems";
import { FREE_PLAN, FREE_PRICE, PRO_PLAN, PRO_PRICE } from "@/lib/pro";
import { hasActiveEntitlement } from "@/lib/account-store.server";
import { clerkConfigured, getViewer } from "@/lib/auth.server";
import { databaseConfigured } from "@/lib/db.server";
import { stripeApiConfigured } from "@/lib/stripe-client.server";
import { ProBadge } from "@/components/pro/pro-badge";
import { KokonutAIPreview } from "@/components/component-page/kokonut-ai-preview";
import { TrackedLink, TrackedSubmitButton } from "@/components/site/tracked-cta";

const PRO_SHOWCASE_SLUGS = [
  "liquid-gauge",
  "caustics-background",
  "ai-tool-approval",
  "detent-dial",
] as const;

const proShowcaseItems = PRO_SHOWCASE_SLUGS.map((slug) =>
  kokonutAIComponents.find((c) => c.slug === slug),
).filter((c): c is NonNullable<typeof c> => Boolean(c));

const PRO_FAQS = [
  {
    q: "Is this really a one-time payment?",
    a: "Yes. You pay $19.99 once during early-bird pricing (regularly $49) and get lifetime access to all current and future Pro components. No recurring subscription and no automatic renewals.",
  },
  {
    q: "What stack and dependencies do the components use?",
    a: "Every component is written in clean TypeScript for React 19 and Tailwind CSS, powered by Motion and Lucide icons. Copy-paste straight into Next.js, Vite, or Remix projects with zero proprietary runtime lock-in.",
  },
  {
    q: "Can I use Pro components in commercial and client projects?",
    a: "Yes. A single Pro license covers unlimited personal, commercial SaaS, and client projects. The only restriction is redistributing the raw library itself as a competing component kit.",
  },
  {
    q: "How do I get the source code after checkout?",
    a: "Right after Stripe checkout completes, Pro unlocks automatically on your account. Every Pro component page immediately reveals its full copy-ready TypeScript source whenever you are signed in.",
  },
  {
    q: "Are upstream open-source attributions preserved?",
    a: "Yes. Scrim UI transparently preserves upstream MIT attributions where applicable. Pro supports our curated multi-library integration, interactive sandboxes, production polish, and ongoing new releases.",
  },
  {
    q: "What if I run into a bug or compatibility issue?",
    a: "Email support@scrimui.dev, DM @scrimuidev on X, or open an issue on GitHub via the footer links. We actively maintain compatibility with the latest React, Next.js, and Tailwind releases.",
  },
];

export const metadata: Metadata = {
  title: "Pricing — New Year Launch Sale (60% Off Scrim UI Pro Forever)",
  description: `Start with ${freeFlagshipCount} free motion & AI React components and ${designSystems.length} official design systems. Pay ${PRO_PRICE} once (reg. $49) to unlock full source for all ${proFlagshipCount} Pro physics, shader & AI workflow components forever.`,
};

const VALUE_HIGHLIGHTS = [
  {
    icon: Sparkles,
    eyebrow: "Physics & Shaders",
    title: "Real-time motion that feels alive",
    description:
      "Rain glass, caustics water, topo contours, liquid gauges, and spring-driven micro-interactions tuned for 60fps.",
  },
  {
    icon: Cpu,
    eyebrow: "AI Agent Workflows",
    title: "Built for modern AI products",
    description:
      "Multi-agent lanes, diff reviews, tool approval gates, and streaming states ready to drop into real LLM apps.",
  },
  {
    icon: Code2,
    eyebrow: "Clean Source Code",
    title: "Zero runtime lock-in",
    description:
      "Copy-paste React 19 + Tailwind v4 TypeScript files straight into Next.js, Vite, or Remix — no black-box packages.",
  },
  {
    icon: ShieldCheck,
    eyebrow: "Pay Once, Own Forever",
    title: "Commercial license included",
    description:
      "Ship unlimited personal, SaaS, and client projects with one payment. Every future Pro release is included automatically.",
  },
] as const;

/* Derived directly from the flagship catalog at render time so the inventory
   always matches the real Pro gate on component pages. */
const proComponentsByGroup = FLAGSHIP_GROUPS.map((group) => ({
  group: group.key,
  items: kokonutAIComponents.filter(
    (c) => c.group === group.key && isFlagshipPro(c.slug),
  ),
})).filter((entry) => entry.items.length > 0);

function CheckIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mt-1 shrink-0 text-(--primary)" aria-hidden>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default async function ProPage() {
  const authReady = clerkConfigured();
  const viewer = authReady ? await getViewer() : null;
  const checkoutReady = authReady && databaseConfigured() && stripeApiConfigured();
  let hasPro = false;
  if (viewer && databaseConfigured()) {
    try {
      hasPro = await hasActiveEntitlement(viewer.id);
    } catch (error) {
      console.error("[pricing] Could not load account entitlement:", error);
    }
  }
  return (
    <div className="relative overflow-hidden">
      {/* Subtle ambient glow behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-500/[0.12] via-sky-400/[0.08] to-violet-500/[0.12] blur-3xl dark:from-indigo-500/[0.18] dark:via-sky-400/[0.1] dark:to-violet-500/[0.16]"
      />

      <div className="relative mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
        {/* Sale Hero */}
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/[0.08] px-3.5 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-400/30 dark:bg-indigo-400/10 dark:text-indigo-200">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500 dark:bg-indigo-400" />
            </span>
            <span>Early-bird Launch Sale · Save 60% on Lifetime Pro</span>
          </span>

          <h1 className="mt-5 bg-gradient-to-b from-slate-900 via-indigo-950 to-indigo-600 bg-clip-text text-5xl font-semibold tracking-[-0.04em] text-transparent sm:text-6xl dark:from-white dark:via-indigo-100 dark:to-indigo-400">
            New Year Sale
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-balance text-base leading-7 text-(--muted-foreground) sm:text-lg">
            60% off Scrim UI Pro Forever. Start free with {freeFlagshipCount} MIT components and{" "}
            {designSystems.length} design systems ({figmaDesignSystemCount} Figma kits), or unlock
            all {proFlagshipCount} Pro components with one payment.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="mx-auto mt-12 grid max-w-3xl gap-5 md:grid-cols-2">
          {/* ---------------------------------------------------------- Free */}
          <div className="flex flex-col rounded-3xl border border-(--border) bg-(--card) p-7 shadow-(--shadow-sm)">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-(--foreground)">{FREE_PLAN.name}</h2>
                <span className="rounded-full border border-(--border) bg-(--muted)/60 px-2.5 py-0.5 text-[11px] font-medium text-(--muted-foreground)">
                  MIT Open Source
                </span>
              </div>
              <div className="mt-5 flex items-baseline gap-1.5">
                <span className="text-4xl font-bold tracking-tight text-(--foreground)">
                  {FREE_PRICE}
                </span>
                <span className="text-sm text-(--muted-foreground)">/ forever</span>
              </div>
              <p className="mt-2 text-xs text-(--muted-foreground)">
                No account or credit card required.
              </p>
            </div>

            <ul className="mt-7 flex-1 space-y-3 border-t border-(--border)/80 pt-6">
              {FREE_PLAN.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm leading-5 text-(--muted-foreground)"
                >
                  <CheckIcon />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                href="/components"
                className="flex h-11 w-full items-center justify-center rounded-full border border-(--border) bg-(--card) text-sm font-semibold text-(--foreground) transition-colors hover:bg-(--muted)"
              >
                Browse {freeFlagshipCount} free components
              </Link>
              <p className="mt-2.5 text-center text-[11px] text-(--muted-foreground)">
                Copy-paste or install via shadcn CLI
              </p>
            </div>
          </div>

          {/* --------------------------------------------------- Pro Forever */}
          <div className="relative flex flex-col overflow-hidden rounded-3xl bg-gradient-to-b from-[#172038] via-[#131b33] to-[#1e2f78] p-7 text-white shadow-[0_24px_60px_-20px_rgba(37,56,160,0.55)] ring-1 ring-indigo-300/30">
            {/* Soft top sheen inspired by flagship launch cards */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-indigo-400/30 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-200/70 to-transparent"
            />

            <div className="relative">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-semibold text-white">{PRO_PLAN.name}</h2>
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-indigo-100 ring-1 ring-white/20">
                    -60%
                  </span>
                </div>
                <span className="text-[11px] font-medium text-indigo-200/90">Lifetime</span>
              </div>

              <div className="mt-5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="text-xl font-medium text-indigo-200/65 line-through">$49</span>
                <span className="text-4xl font-bold tracking-tight text-white">{PRO_PRICE}</span>
                <span className="text-sm text-indigo-200/85">once</span>
              </div>
              <p className="mt-2 text-xs text-indigo-200/80">
                ~$0.34 per Pro component · Never renews · Promo codes supported
              </p>
            </div>

            <ul className="relative mt-7 flex-1 space-y-3 border-t border-white/15 pt-6">
              {PRO_PLAN.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm leading-5 text-indigo-50/90"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-indigo-300" strokeWidth={2.4} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="relative mt-8">
              {hasPro ? (
                <Link
                  href="/dashboard"
                  className="flex h-11 w-full items-center justify-center rounded-full bg-white text-sm font-semibold text-slate-950 shadow-sm transition-transform hover:scale-[1.01] hover:bg-indigo-50"
                >
                  Open Pro dashboard
                </Link>
              ) : !viewer && authReady ? (
                <TrackedLink
                  href="/sign-in?redirect_url=/pro"
                  rel="nofollow"
                  event="pro_checkout_click"
                  params={{ source: "pro_page", signedIn: false }}
                  className="flex h-11 w-full items-center justify-center rounded-full bg-white text-sm font-semibold text-slate-950 shadow-sm transition-transform hover:scale-[1.01] hover:bg-indigo-50"
                >
                  Get Pro Forever — {PRO_PRICE}
                </TrackedLink>
              ) : checkoutReady ? (
                <form action="/api/checkout/session" method="post">
                  <TrackedSubmitButton
                    type="submit"
                    event="pro_checkout_click"
                    params={{ source: "pro_page", signedIn: true }}
                    className="flex h-11 w-full cursor-pointer items-center justify-center rounded-full bg-white text-sm font-semibold text-slate-950 shadow-sm transition-transform hover:scale-[1.01] hover:bg-indigo-50"
                  >
                    Get Pro Forever — {PRO_PRICE}
                  </TrackedSubmitButton>
                </form>
              ) : (
                <div className="rounded-xl border border-dashed border-white/25 px-4 py-3 text-center text-sm text-indigo-100/80">
                  Account checkout is not configured yet.
                </div>
              )}
              <p className="mt-2.5 text-center text-[11px] text-indigo-200/80">
                Pay once · Instant source unlock · Commercial license
              </p>
            </div>
          </div>
        </div>

        {/* 2x2 Value Highlights Bento */}
        <section className="mt-16 grid gap-4 sm:grid-cols-2">
          {VALUE_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-(--border) bg-(--card) p-6 shadow-(--shadow-sm)"
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-(--border) bg-(--stage) text-(--foreground)">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-[11px] font-semibold tracking-wider text-(--muted-foreground) uppercase">
                    {item.eyebrow}
                  </span>
                </div>
                <h2 className="mt-3.5 text-base font-semibold tracking-tight text-(--foreground)">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-(--muted-foreground)">
                  {item.description}
                </p>
              </div>
            );
          })}
        </section>

      {/* Live Pro Component Previews */}
      {proShowcaseItems.length > 0 && (
        <section className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-(--muted-foreground)">
                Live inside Pro
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                See what you unlock immediately
              </h2>
            </div>
            <Link
              href="/components?tier=pro"
              className="text-xs font-medium text-(--muted-foreground) transition-colors hover:text-(--foreground)"
            >
              Browse all {proFlagshipCount} Pro components →
            </Link>
          </div>

          <div className="mt-6 grid gap-x-5 gap-y-7 sm:grid-cols-2">
            {proShowcaseItems.map((item) => (
              <Link
                key={item.slug}
                href={`/components/${item.slug}`}
                className="gallery-card group"
              >
                <KokonutAIPreview slug={item.slug} compact />
                <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
                  <span className="truncate text-[13.5px] font-medium tracking-[-0.012em] text-(--foreground)">
                    {item.name}
                  </span>
                  <span className="shrink-0 rounded-full bg-(--foreground)/[0.06] px-2 py-0.5 text-[10px] font-medium tracking-wide text-(--muted-foreground) uppercase">
                    Pro
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Tech stack & license assurance strip */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-(--border) bg-(--muted)/35 px-5 py-4 text-xs text-(--muted-foreground)">
        {[
          "React 19",
          "Next.js & Vite Ready",
          "TypeScript",
          "Tailwind CSS v4",
          "Motion Physics",
          "Commercial License",
        ].map((pill) => (
          <span
            key={pill}
            className="rounded-full border border-(--border) bg-(--card) px-3 py-1 font-medium text-(--foreground)"
          >
            {pill}
          </span>
        ))}
      </div>

      {/* Counted, never claimed: the exact Pro components unlocked today,
          derived directly from PRO_FLAGSHIP_SLUGS. */}
      {proComponentsByGroup.length > 0 && (
        <div
          className="mt-12 rounded-xl border border-(--primary)/30 bg-(--card) p-7"
          style={{ boxShadow: "var(--shadow-md)" }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <h2 className="text-xl font-semibold tracking-tight">Included with Pro</h2>
              <ProBadge />
            </div>
            <p className="text-sm text-(--muted-foreground)">
              {proFlagshipCount} Pro components across {proComponentsByGroup.length} categories
            </p>
          </div>

          <div className="mt-6 space-y-6">
            {proComponentsByGroup.map(({ group, items }) => (
              <div key={group}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-(--muted-foreground)">
                  {group} · {items.length}
                </h3>
                <ul className="mt-2 grid gap-0.5 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={`/components/${c.slug}`}
                        className="group flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-(--muted)"
                      >
                        <span className="truncate">{c.name}</span>
                        <span className="text-xs text-(--muted-foreground) opacity-0 transition-opacity group-hover:opacity-100">
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FAQ */}
      <section className="mt-16">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-(--muted-foreground)">
            FAQ
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight">
            Common questions before upgrading
          </h2>
        </div>

        <div className="mt-8 divide-y divide-(--border) overflow-hidden rounded-2xl border border-(--border) bg-(--card)">
          {PRO_FAQS.map((item) => (
            <details key={item.q} className="group px-6 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-(--foreground) [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <span className="shrink-0 text-lg leading-none text-(--muted-foreground) transition-transform duration-200 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 pr-8 text-sm leading-6 text-(--muted-foreground)">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>
      </div>
    </div>
  );
}
