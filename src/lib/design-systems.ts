import catalogData from "@/data/design-systems/catalog.json";
import directoryMapData from "@/data/design-systems/directory-map.json";

export const DESIGN_SYSTEM_PLATFORMS = [
  "Web",
  "iOS",
  "Android",
  "Mobile",
  "Desktop",
  "XR",
  "Other",
] as const;

export type DesignSystemPlatform = (typeof DESIGN_SYSTEM_PLATFORMS)[number];
export type DesignSystemLanguage = "en" | "zh";
export type DesignSystemView = "list" | "grid";
export type DesignSystemCollection = "all" | "figma" | "favorites";
export type DesignSystemSort = "featured" | "az";

export interface DesignSystemEntry {
  id: string;
  name: string;
  company: string;
  platforms: DesignSystemPlatform[];
  website: string | null;
  figma: string | null;
  description: { en: string; zh: string };
  aliases: string[];
  featured: boolean;
  color: string;
  mark: string;
  linkStatus: "unchecked" | "source-reviewed";
  priority?: number;
}

export interface BrandAsset {
  light: string;
  dark?: string;
  crop?: boolean;
}

const BRAND_BASE = "/design-systems/brands/";

const COMPANY_BRANDS: Record<string, BrandAsset> = {
  google: { light: `${BRAND_BASE}google.svg` },
  microsoft: { light: `${BRAND_BASE}microsoft.svg` },
  ibm: { light: `${BRAND_BASE}ibm.svg` },
  adobe: { light: `${BRAND_BASE}adobe.svg` },
  salesforce: { light: `${BRAND_BASE}salesforce.svg` },
  apple: { light: `${BRAND_BASE}apple.svg`, dark: `${BRAND_BASE}apple_dark.svg` },
  shopify: { light: `${BRAND_BASE}shopify.svg` },
  atlassian: { light: `${BRAND_BASE}atlassian.svg` },
  github: { light: `${BRAND_BASE}github_light.svg`, dark: `${BRAND_BASE}github_dark.svg` },
  uber: { light: `${BRAND_BASE}uber_light.svg`, dark: `${BRAND_BASE}uber_dark.svg` },
  firefox: { light: `${BRAND_BASE}firefox.svg` },
  spotify: { light: `${BRAND_BASE}spotify.svg` },
  airtable: { light: `${BRAND_BASE}airtable.svg` },
};

const directoryMap = directoryMapData as Record<string, { light: string; dark?: string }>;

export const designSystems: DesignSystemEntry[] = catalogData as DesignSystemEntry[];

export const figmaDesignSystemCount = designSystems.filter((s) => Boolean(s.figma)).length;

export interface DesignSystemCollectionMeta {
  slug: "figma" | "web" | "mobile" | "enterprise";
  label: string;
  eyebrow: string;
  title: string;
  seoTitle: string;
  description: string;
  intro: string;
  filter: (system: DesignSystemEntry) => boolean;
}

const ENTERPRISE_KEYWORDS = [
  "enterprise",
  "企业",
  "admin",
  "dashboard",
  "backoffice",
  "b2b",
  "saas",
  "cloud",
  "commerce",
  "workspace",
];

export const DESIGN_SYSTEM_COLLECTIONS: DesignSystemCollectionMeta[] = [
  {
    slug: "figma",
    label: "Figma Kits",
    eyebrow: "Design System Hub · Figma",
    title: "Figma Design System Kits",
    seoTitle: "Best Official Figma Design System Kits & UI Libraries",
    description:
      "Browse official and community Figma design system kits from Apple, Google, Shopify, Ant Design, GitHub, Atlassian, and more — verified direct links with platform filters.",
    intro:
      "Every design system below includes a direct Figma resource entry so you can inspect tokens, components, and layouts straight in Figma.",
    filter: (s) => Boolean(s.figma),
  },
  {
    slug: "web",
    label: "Web",
    eyebrow: "Design System Hub · Web",
    title: "Web Design Systems",
    seoTitle: "Curated Web Design Systems & React Component Libraries",
    description:
      "Explore official web design systems for SaaS apps, dashboards, and consumer products — with documentation links, Figma kits, and platform coverage.",
    intro:
      "Production web design systems covering forms, tables, navigation, typography, and accessible UI foundations for modern browsers.",
    filter: (s) => s.platforms.includes("Web"),
  },
  {
    slug: "mobile",
    label: "iOS & Mobile",
    eyebrow: "Design System Hub · Mobile",
    title: "iOS & Mobile Design Systems",
    seoTitle: "iOS, Android & Mobile App Design Systems Directory",
    description:
      "Discover mobile design systems across iOS, Android, and cross-platform apps — including Apple HIG, Material Design, Fluent, and mobile-first UI kits.",
    intro:
      "Native and cross-platform mobile design systems spanning iOS, Android, and touch-first interaction guidelines.",
    filter: (s) =>
      s.platforms.includes("iOS") ||
      s.platforms.includes("Android") ||
      s.platforms.includes("Mobile"),
  },
  {
    slug: "enterprise",
    label: "Enterprise",
    eyebrow: "Design System Hub · Enterprise",
    title: "Enterprise Design Systems",
    seoTitle: "Enterprise Design Systems for Complex B2B & SaaS Apps",
    description:
      "Compare enterprise design systems built for data-heavy B2B workflows, tables, forms, and cloud consoles — Ant Design, Carbon, Polaris, Fluent, Lightning, and more.",
    intro:
      "Battle-tested enterprise systems designed for dense tables, multi-step forms, permissions, and large product suites.",
    filter: (s) => {
      if (s.featured) return true;
      const haystack = [s.name, s.company, s.description.en, s.description.zh, ...s.aliases]
        .join(" ")
        .toLocaleLowerCase();
      return ENTERPRISE_KEYWORDS.some((kw) => haystack.includes(kw));
    },
  },
];

export function getDesignSystemCollection(slug: string): DesignSystemCollectionMeta | undefined {
  return DESIGN_SYSTEM_COLLECTIONS.find((c) => c.slug === slug);
}

export function getSystemsForCollection(collection: DesignSystemCollectionMeta): DesignSystemEntry[] {
  return designSystems.filter(collection.filter);
}

export function buildDesignSystemsJsonLd(
  name: string,
  description: string,
  url: string,
  items: DesignSystemEntry[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    description,
    url,
    numberOfItems: items.length,
    itemListElement: items.slice(0, 50).map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `${item.name} (${item.company})`,
      url: item.website ?? item.figma ?? url,
      description: item.description.en,
    })),
  };
}

export function getBrandAsset(system: DesignSystemEntry): BrandAsset | undefined {
  if (system.id === "ant-design") return { light: `${BRAND_BASE}ant-design-dark-theme.svg` };
  if (system.id === "arco-design") return { light: `${BRAND_BASE}arco.svg`, crop: true };
  if (system.id.startsWith("tdesign-")) return { light: `${BRAND_BASE}tdesign.svg`, crop: true };
  const companyKey = system.company.toLowerCase().split(" · ")[0];
  if (COMPANY_BRANDS[companyKey]) return COMPANY_BRANDS[companyKey];
  const mapped = directoryMap[system.id];
  if (!mapped) return undefined;
  return {
    light: `${BRAND_BASE}${mapped.light}`,
    dark: mapped.dark ? `${BRAND_BASE}${mapped.dark}` : undefined,
  };
}

export interface DesignSystemFilters {
  query: string;
  platform: DesignSystemPlatform | "All";
  collection: DesignSystemCollection;
  favorites: string[];
  sort: DesignSystemSort;
}

export function filterDesignSystems(
  systems: DesignSystemEntry[],
  filters: DesignSystemFilters,
): DesignSystemEntry[] {
  const terms = filters.query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const favorites = new Set(filters.favorites);

  return systems
    .filter((system) => {
      if (filters.platform !== "All" && !system.platforms.includes(filters.platform)) return false;
      if (filters.collection === "figma" && !system.figma) return false;
      if (filters.collection === "favorites" && !favorites.has(system.id)) return false;
      if (terms.length === 0) return true;
      const search = [
        system.name,
        system.company,
        ...system.aliases,
        ...system.platforms,
        system.description.en,
        system.description.zh,
      ]
        .join(" ")
        .toLocaleLowerCase();
      return terms.every((term) => search.includes(term));
    })
    .sort((a, b) => {
      if (filters.sort === "featured" && a.featured !== b.featured) return a.featured ? -1 : 1;
      if (filters.sort === "featured" && a.featured && b.featured) {
        const rank = (a.priority ?? 1000) - (b.priority ?? 1000);
        if (rank) return rank;
      }
      return a.name.localeCompare(b.name, "en");
    });
}
