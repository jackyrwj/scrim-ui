/**
 * The site header's navigation, written down once.
 *
 * The desktop bar and the mobile menu both read these arrays.
 */
export const siteNav = [
  { href: "/components", label: "Components" },
  { href: "/patterns", label: "Patterns" },
  { href: "/pro", label: "Get Pro" },
] as const;

export const exploreNav = [
  {
    href: "/design-systems",
    label: "Design Systems",
    description: "153 official systems & 82 Figma kits",
    icon: "layers",
  },
  {
    href: "/inspiration",
    label: "Inspiration & Guides",
    description: "12 AI UI case studies & playbooks",
    icon: "book",
  },
  {
    href: "/chart-studio",
    label: "Chart Studio",
    description: "43 ECharts sandbox & Figma plugin",
    icon: "chart",
  },
  {
    href: "/resources",
    label: "Resources & Icons",
    description: "103 AI tools, libraries & brand icons",
    icon: "compass",
  },
] as const;
