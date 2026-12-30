import { flagshipPatterns } from "@/lib/flagship-patterns";
import { CatalogLayout } from "@/components/site/catalog-layout";

const groups = [
  {
    slug: "flagship-patterns",
    name: "Flagship Interactive",
    items: flagshipPatterns.map(({ slug, name }) => ({ slug, name })),
  },
];

export default function PatternsLayout({ children }: { children: React.ReactNode }) {
  return (
    <CatalogLayout href="/patterns" label="Patterns" groups={groups}>
      {children}
    </CatalogLayout>
  );
}
