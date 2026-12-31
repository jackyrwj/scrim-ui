/**
 * The one place the site's own origin is written down.
 *
 * It used to be three: metadataBase in the root layout, BASE_URL in
 * sitemap.ts, and a hardcoded string in robots.ts. A sitemap that advertises
 * a different host than the canonical URLs is worse than no sitemap, and
 * three copies is how that happens.
 *
 * Overridable by env so previews and forks can point every absolute URL at
 * their own host without a code change. Vercel exposes the deployment host
 * as VERCEL_PROJECT_PRODUCTION_URL; set NEXT_PUBLIC_SITE_URL to that.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://scrimui.dev").replace(
  /\/$/,
  "",
);

export const SITE_NAME = "Scrim UI";

/**
 * The public repository. Linked from the header and from the "report a
 * problem" affordance on icon pages, so it lives next to the origin rather
 * than being spelled out at each call site.
 */
export const SITE_REPO = "https://github.com/jackyrwj/scrim-ui";

/**
 * Official X (Twitter) handle for updates, support, and partnerships.
 */
export const SITE_X_URL = "https://x.com/scrimuidev";

/**
 * Official domain contact & support emails (routed via Cloudflare Email Routing).
 */
export const SITE_EMAIL = "hello@scrimui.dev";
export const SITE_SUPPORT_EMAIL = "support@scrimui.dev";

/**
 * Companion Figma plugin published on Figma Community.
 */
export const CHART_STUDIO_FIGMA_URL =
  "https://www.figma.com/community/plugin/1688934672862377167/chart-studio-line-chart-bar-chart-area-chart-pie-chart-scatter-chart-radar-chart";

/**
 * Curated partner & friend links rendered in the footer.
 * Keep this list selective (5-8 high-relevance tools/projects max) for SEO hygiene.
 */
export const FRIEND_LINKS: ReadonlyArray<{
  name: string;
  href: string;
  description: string;
}> = [
  {
    name: "Chart Studio for Figma",
    href: CHART_STUDIO_FIGMA_URL,
    description: "43 ECharts types to editable Figma vectors",
  },
  {
    name: "Local LLM",
    href: "https://local-llm.org",
    description: "Local AI models, benchmarks & self-hosting guides",
  },
  {
    name: "shadcn/ui Directory",
    href: "https://ui.shadcn.com/docs/directory",
    description: "Official shadcn registry directory listing @scrimui",
  },
];
