import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const BRAND_LOGOS = [
  { name: "Apple HIG", src: "/design-systems/brands/apple.svg" },
  { name: "Google Material", src: "/design-systems/brands/google.svg" },
  { name: "Figma", src: "/design-systems/brands/extra-figma.svg" },
  { name: "Shopify Polaris", src: "/design-systems/brands/shopify.svg" },
  { name: "GitHub Primer", src: "/design-systems/brands/github_light.svg" },
  { name: "Microsoft Fluent", src: "/design-systems/brands/microsoft.svg" },
  { name: "Adobe Spectrum", src: "/design-systems/brands/adobe.svg" },
  { name: "Atlassian", src: "/design-systems/brands/atlassian.svg" },
  { name: "IBM Carbon", src: "/design-systems/brands/ibm.svg" },
  { name: "shadcn/ui", src: "/design-systems/brands/extra-shadcn-ui.svg" },
  { name: "Radix UI", src: "/design-systems/brands/extra-radix-ui_light.svg" },
  { name: "Ant Design", src: "/design-systems/brands/ant-design-dark-theme.svg" },
  { name: "Arco Design", src: "/design-systems/brands/arco.svg" },
];

export function DesignSystemsMarquee({ total }: { total: number }) {
  return (
    <section
      aria-label="Featured official design systems"
      className="border-b border-(--border)/70 bg-(--card)/60 py-7"
    >
      <div className="site-container mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[11px] font-medium tracking-wider text-(--muted-foreground) uppercase">
          Curated inside Design Systems Hub · {total} official systems
        </p>
        <Link
          href="/design-systems"
          className="group inline-flex items-center gap-1 text-xs font-medium text-(--muted-foreground) transition-colors hover:text-(--foreground)"
        >
          <span>Browse directory</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>

      <div className="group/marquee relative mx-auto max-w-[1440px] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="animate-marquee flex w-max items-center gap-3">
          {[...BRAND_LOGOS, ...BRAND_LOGOS].map((brand, i) => (
            <Link
              key={`${brand.name}-${i}`}
              href="/design-systems"
              className="inline-flex items-center gap-2.5 rounded-full border border-(--border)/80 bg-(--card) px-4 py-2 text-xs font-medium text-(--foreground)/85 shadow-(--shadow-sm) transition-colors hover:border-(--foreground)/25 hover:text-(--foreground)"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={brand.src}
                alt=""
                width={16}
                height={16}
                className="h-4 w-4 shrink-0 object-contain"
              />
              <span className="whitespace-nowrap">{brand.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
