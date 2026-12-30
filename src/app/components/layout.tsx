import { CatalogLayout } from "@/components/site/catalog-layout";
import { FLAGSHIP_GROUPS, isFlagshipPro, kokonutAIComponents } from "@/lib/kokonut-ai-catalog";

const groups = FLAGSHIP_GROUPS.map((group) => ({
  slug: group.slug,
  name: group.key,
  href: `/components?group=${group.slug}`,
  items: kokonutAIComponents
    .filter((component) => component.group === group.key)
    .map((component) => ({
      slug: component.slug,
      name: component.name,
      status: "published" as const,
      pro: isFlagshipPro(component.slug),
    })),
})).filter((group) => group.items.length > 0);

export default function ComponentsLayout({ children }: { children: React.ReactNode }) {
  return (
    <CatalogLayout groups={groups} href="/components" label="Components">
      {children}
    </CatalogLayout>
  );
}
