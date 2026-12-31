import type { Metadata } from "next";
import Link from "next/link";
import {
  FLAGSHIP_GROUPS,
  freeFlagshipCount,
  isFlagshipPro,
  kokonutAIComponents,
  proFlagshipCount,
} from "@/lib/kokonut-ai-catalog";
import { FREE_PLAN, FREE_PRICE, PRO_PLAN, PRO_PRICE } from "@/lib/pro";
import { hasActiveEntitlement } from "@/lib/account-store.server";
import { clerkConfigured, getViewer } from "@/lib/auth.server";
import { databaseConfigured } from "@/lib/db.server";
import { stripeApiConfigured } from "@/lib/stripe-client.server";
import { ProBadge } from "@/components/pro/pro-badge";
import { KokonutAIPreview } from "@/components/component-page/kokonut-ai-preview";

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
  title: "Pricing — Free UI Components and Pro Access",
  description: `Start with ${freeFlagshipCount} free motion & AI React components and 153 official design systems. Unlock full source for all ${proFlagshipCount} Pro physics, shader & AI workflow components with one payment.`,
};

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
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <div className="text-center">
        <span className="inline-flex items-center rounded-full border border-(--border) bg-(--card) px-3 py-1 text-xs font-medium text-(--muted-foreground) shadow-(--shadow-sm)">
          One-time payment · Lifetime updates · Commercial license
        </span>
        <h1 className="mt-5 text-5xl font-semibold tracking-[-0.04em] sm:text-6xl">
          Unlock all access
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-balance text-lg text-(--muted-foreground)">
          Start with {freeFlagshipCount} free React components and 153 official design systems.
          Upgrade once to unlock full source for all {proFlagshipCount} Pro physics, shader &amp;
          AI workflow components — plus lifetime updates.
        </p>
      </div>

      {/* Subgrid: both cards share the parent's four row tracks (title,
          price, CTA, features), so each card must render exactly four row
          items — this keeps the CTAs and feature lists vertically aligned
          regardless of how the price row wraps. The CTA sits between the
          price and the features: the buying decision happens at the price,
          and the list below is the justification, not the gate. */}
      <div className="mt-14 grid gap-x-5 md:grid-cols-2">
        {/* ---------------------------------------------------------- Free */}
        <div className="row-span-4 grid grid-rows-subgrid rounded-2xl border border-(--border) bg-(--card) p-7 shadow-(--shadow-sm)">
          <div className="border-b border-(--border) pb-5">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold">{FREE_PLAN.name}</h2>
              <span className="size-2 rounded-full bg-(--muted-foreground)/40" aria-hidden />
            </div>
            <p className="mt-1 text-sm text-(--muted-foreground)">Free forever</p>
          </div>
          <div className="mt-6 flex items-baseline gap-1.5">
            <span className="text-4xl font-bold tracking-tight">{FREE_PRICE}</span>
            <span className="text-sm text-(--muted-foreground)">/ forever</span>
          </div>

          <Link
            href="/components"
            className="mt-6 flex h-11 w-full items-center justify-center rounded-full border border-(--border) text-sm font-semibold transition-colors hover:bg-(--muted)"
          >
            Browse the components
          </Link>

          <ul className="mt-7 space-y-3">
            {FREE_PLAN.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-sm text-(--muted-foreground)">
                <CheckIcon />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* ----------------------------------------------------------- Pro */}
        <div
          className="row-span-4 grid grid-rows-subgrid rounded-2xl border border-(--primary)/35 bg-(--card) p-7 max-md:mt-5"
          style={{ boxShadow: "var(--shadow-md)" }}
        >
          <div className="border-b border-(--primary)/20 pb-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <h2 className="text-lg font-semibold">{PRO_PLAN.name}</h2>
                <span className="size-2 rounded-full bg-(--primary)" aria-hidden />
                <ProBadge />
              </div>
              <span className="rounded-full bg-(--primary)/10 px-2.5 py-0.5 text-[11px] font-semibold text-(--primary)">
                Early-bird · Save 60%
              </span>
            </div>
            <p className="mt-1 text-sm text-(--muted-foreground)">
              Lifetime access · No subscription
            </p>
          </div>
          <div className="mt-6 flex flex-wrap items-baseline gap-x-2.5 gap-y-1.5">
            <span className="text-xl font-medium text-(--muted-foreground)/70 line-through">
              $49
            </span>
            <span className="text-4xl font-bold tracking-tight">{PRO_PRICE}</span>
            <span className="text-sm text-(--muted-foreground)">/ one-time</span>
          </div>

          {hasPro ? (
            <Link
              href="/dashboard"
              className="mt-6 flex h-11 w-full items-center justify-center rounded-full bg-(--accent) text-sm font-semibold text-(--accent-foreground) transition-opacity hover:opacity-90"
            >
              Open dashboard
            </Link>
          ) : !viewer && authReady ? (
            <Link
              href="/sign-in"
              rel="nofollow"
              className="mt-6 flex h-11 w-full items-center justify-center rounded-full bg-(--accent) text-sm font-semibold text-(--accent-foreground) transition-opacity hover:opacity-90"
            >
              Sign in to get Pro
            </Link>
          ) : checkoutReady ? (
            <form action="/api/checkout/session" method="post" className="mt-6">
              <button className="flex h-11 w-full items-center justify-center rounded-full bg-(--accent) text-sm font-semibold text-(--accent-foreground) transition-opacity hover:opacity-90">
                Get Pro — {PRO_PRICE}
              </button>
            </form>
          ) : (
            <div className="mt-6 rounded-xl border border-dashed border-(--border) px-4 py-3 text-center text-sm text-(--muted-foreground)">
              Account checkout is not configured yet.
            </div>
          )}

          <ul className="mt-7 space-y-3">
            {PRO_PLAN.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-sm text-(--muted-foreground)">
                <CheckIcon />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>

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
  );
}
