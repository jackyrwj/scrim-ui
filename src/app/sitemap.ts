import type { MetadataRoute } from "next";
import { inspirationEntries } from "@/lib/inspiration";
import { resources, resourceCategories, resourceSlug } from "@/lib/resources";
import { DESIGN_SYSTEM_COLLECTIONS } from "@/lib/design-systems";
import { kokonutAIComponents } from "@/lib/kokonut-ai-catalog";
import { flagshipPatterns } from "@/lib/flagship-patterns";
import { iconGuide, iconSlug } from "@/lib/icon-guide";
import { SITE_URL as BASE_URL } from "@/lib/site";
import contentDates from "@/lib/content-dates.json";

/**
 * The real date a page's source last changed, resolved from git history by
 * scripts/content-dates.mjs and committed as data.
 *
 * Stamping `new Date()` on all ~200 URLs told crawlers the whole site changed
 * on every deploy — a signal that is always true, and so worth nothing. The
 * build cannot ask git itself: Vercel clones shallowly and would report one
 * commit date for every file, which is the same lie wearing a different date.
 *
 * `now` remains the fallback, and is the honest answer for a page whose
 * source has not been committed yet.
 */
function lastModified(key: string, fallback: Date): Date {
  const iso = (contentDates as Record<string, string>)[key];
  return iso ? new Date(iso) : fallback;
}

function newestModified(keys: string[], fallback: Date): Date {
  let best: Date | null = null;
  for (const key of keys) {
    const iso = (contentDates as Record<string, string>)[key];
    if (!iso) continue;
    const d = new Date(iso);
    if (!best || d > best) best = d;
  }
  return best ?? fallback;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: newestModified(["src/app/page.tsx", "src/lib/kokonut-ai-catalog.ts"], now), changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/components`, lastModified: newestModified(["src/app/components/page.tsx", "src/lib/kokonut-ai-catalog.ts"], now), changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/chart-studio`, lastModified: lastModified("src/app/chart-studio/page.tsx", now), changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/patterns`, lastModified: lastModified("src/app/patterns/page.tsx", now), changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/design-systems`, lastModified: lastModified("src/app/design-systems/page.tsx", now), changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/icons`, lastModified: lastModified("src/app/icons/page.tsx", now), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/resources`, lastModified: lastModified("src/app/resources/page.tsx", now), changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/inspiration`, lastModified: lastModified("src/app/inspiration/page.tsx", now), changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/pro`, lastModified: lastModified("src/app/pro/page.tsx", now), changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/privacy`, lastModified: lastModified("src/app/privacy/page.tsx", now), changeFrequency: "yearly", priority: 0.2 },
  ];

  const inspirationPages: MetadataRoute.Sitemap = inspirationEntries.map((e) => ({
    url: `${BASE_URL}/inspiration/${e.slug}`,
    lastModified: lastModified("src/lib/inspiration.ts", now),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const resourcePages: MetadataRoute.Sitemap = resources.map((r) => ({
    url: `${BASE_URL}/resources/${resourceSlug(r.name)}`,
    lastModified: lastModified("src/lib/resources.ts", now),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const iconPages: MetadataRoute.Sitemap = iconGuide.map((e) => ({
    url: `${BASE_URL}/icons/${iconSlug(e.concept)}`,
    lastModified: lastModified("src/lib/icon-guide.ts", now),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const resourceCategoryPages: MetadataRoute.Sitemap = resourceCategories.map((c) => ({
    url: `${BASE_URL}/resources/category/${c.slug}`,
    lastModified: lastModified("src/lib/resources.ts", now),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const flagshipPatternPages: MetadataRoute.Sitemap = flagshipPatterns.map((p) => ({
    url: `${BASE_URL}/patterns/${p.slug}`,
    lastModified: lastModified("src/lib/flagship-patterns.ts", now),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const kokonutAIPages: MetadataRoute.Sitemap = kokonutAIComponents.map((c) => ({
    url: `${BASE_URL}/components/${c.slug}`,
    lastModified: lastModified(`src/components/kokonut-ai/${c.sourceFile}`, now),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const designSystemCollectionPages: MetadataRoute.Sitemap = DESIGN_SYSTEM_COLLECTIONS.map((c) => ({
    url: `${BASE_URL}/design-systems/${c.slug}`,
    lastModified: lastModified("src/lib/design-systems.ts", now),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    ...staticPages,
    ...kokonutAIPages,
    ...flagshipPatternPages,
    ...designSystemCollectionPages,
    ...inspirationPages,
    ...resourceCategoryPages,
    ...resourcePages,
    ...iconPages,
  ];
}
