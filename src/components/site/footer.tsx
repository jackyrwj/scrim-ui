import Link from "next/link";
import { ArrowUp, ArrowUpRight, BarChart3, Mail } from "lucide-react";
import { OutboundLink } from "./outbound-link";
import { ScrimBadge } from "./scrim-mark";
import { NewsletterForm } from "./newsletter-form";
import {
  CHART_STUDIO_FIGMA_URL,
  FRIEND_LINKS,
  SITE_EMAIL,
  SITE_REPO,
  SITE_X_URL,
} from "@/lib/site";

const productLinks = [
  { href: "/components", label: "Components" },
  { href: "/design-systems", label: "Design Systems" },
  { href: "/patterns", label: "Patterns" },
  { href: "/icons", label: "AI & Brand Icons" },
  { href: "/pro", label: "Scrim UI Pro" },
];

const inspirationLinks = [
  { href: "/inspiration", label: "All Studies & Guides" },
  { href: "/inspiration/chatgpt", label: "ChatGPT UI Study" },
  { href: "/inspiration/claude", label: "Claude UI Study" },
  { href: "/inspiration/cursor", label: "Cursor UI Study" },
  { href: "/inspiration/streaming-vs-full-reply", label: "Streaming vs Full Reply" },
  { href: "/inspiration/when-to-pause-for-approval", label: "Agent Approval Flows" },
];

const resourceLinks = [
  { href: "/resources", label: "All AI Resources" },
  { href: "/resources/category/libraries", label: "Component Libraries" },
  { href: "/resources/category/generators", label: "AI UI Generators" },
  { href: "/resources/category/design", label: "Design Tools" },
  { href: "/resources/category/learn", label: "Learn & References" },
];

export function SiteFooter() {
  return (
    <footer className="relative border-t border-(--border) bg-(--card)/40">
      <div className="site-container py-14 sm:py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:grid-cols-12 lg:gap-8">
          {/* Brand & Companion Plugin */}
          <div className="col-span-2 md:col-span-4 lg:col-span-4 lg:pr-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-(--foreground)"
            >
              <ScrimBadge />
              <span>Scrim UI</span>
            </Link>
            <p className="mt-3 max-w-xs text-xs leading-6 text-(--muted-foreground)">
              Copy-ready motion &amp; AI React components, 153 official design systems, and
              evidence-driven interface guides for modern product teams.
            </p>

            {/* Companion Figma Plugin Card */}
            <div className="mt-5 max-w-xs rounded-xl border border-(--border) bg-(--card) p-3 shadow-(--shadow-sm)">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-(--border) bg-(--stage) text-(--foreground)">
                    <BarChart3 className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <div className="text-xs font-semibold text-(--foreground)">Chart Studio</div>
                    <div className="text-[11px] text-(--muted-foreground)">
                      Companion Figma Plugin
                    </div>
                  </div>
                </div>
                <OutboundLink
                  href={CHART_STUDIO_FIGMA_URL}
                  item="footer-chart-studio-figma"
                  className="inline-flex items-center gap-0.5 rounded-full bg-(--primary) px-2.5 py-1 text-[11px] font-medium text-(--primary-foreground) transition-colors hover:bg-(--primary-hover)"
                >
                  <span>Figma</span>
                  <ArrowUpRight className="h-3 w-3" />
                </OutboundLink>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-(--border)/70 pt-2 text-[11px] text-(--muted-foreground)">
                <span>43 ECharts types · CSV/Excel</span>
                <Link
                  href="/chart-studio"
                  className="font-medium text-(--foreground) transition-opacity hover:opacity-75"
                >
                  Web Sandbox →
                </Link>
              </div>
            </div>

            <NewsletterForm source="footer" />
          </div>

          {/* Product */}
          <div className="lg:col-span-2">
            <h2 className="text-[11px] font-semibold tracking-wider text-(--foreground) uppercase">
              Product
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-xs text-(--muted-foreground)">
              {productLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-(--foreground)"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Inspiration & Guides */}
          <div className="lg:col-span-2">
            <h2 className="text-[11px] font-semibold tracking-wider text-(--foreground) uppercase">
              Inspiration
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-xs text-(--muted-foreground)">
              {inspirationLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-(--foreground)"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-2">
            <h2 className="text-[11px] font-semibold tracking-wider text-(--foreground) uppercase">
              Resources
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-xs text-(--muted-foreground)">
              {resourceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-(--foreground)"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ecosystem & Legal */}
          <div className="lg:col-span-2">
            <h2 className="text-[11px] font-semibold tracking-wider text-(--foreground) uppercase">
              Ecosystem
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-xs text-(--muted-foreground)">
              <li>
                <Link
                  href="/chart-studio"
                  className="transition-colors hover:text-(--foreground)"
                >
                  Chart Studio Sandbox
                </Link>
              </li>
              <li>
                <OutboundLink
                  href={CHART_STUDIO_FIGMA_URL}
                  item="footer-figma-plugin-link"
                  className="inline-flex items-center gap-1 transition-colors hover:text-(--foreground)"
                >
                  <span>Figma Plugin</span>
                  <ArrowUpRight className="h-3 w-3 opacity-70" />
                </OutboundLink>
              </li>
              <li>
                <OutboundLink
                  href={SITE_X_URL}
                  item="footer-x"
                  className="inline-flex items-center gap-1 transition-colors hover:text-(--foreground)"
                >
                  <span>X (@scrimuidev)</span>
                  <ArrowUpRight className="h-3 w-3 opacity-70" />
                </OutboundLink>
              </li>
              <li>
                <OutboundLink
                  href={SITE_REPO}
                  item="footer-github"
                  className="inline-flex items-center gap-1 transition-colors hover:text-(--foreground)"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3 opacity-70" />
                </OutboundLink>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_EMAIL}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-(--foreground)"
                >
                  <Mail className="h-3 w-3 opacity-70" />
                  <span>{SITE_EMAIL}</span>
                </a>
              </li>
              <li>
                <OutboundLink
                  href="https://github.com/jackyrwj/scrim-ui/issues"
                  item="feedback"
                  className="inline-flex items-center gap-1 transition-colors hover:text-(--foreground)"
                >
                  <span>Feedback</span>
                  <ArrowUpRight className="h-3 w-3 opacity-70" />
                </OutboundLink>
              </li>
              <li>
                <Link href="/privacy" className="transition-colors hover:text-(--foreground)">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Curated Friends & Partners Bar */}
        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-(--border)/70 pt-5 text-xs text-(--muted-foreground)">
          <span className="text-[11px] font-semibold tracking-wider text-(--foreground)/80 uppercase">
            Friends
          </span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            {FRIEND_LINKS.map((item) => (
              <OutboundLink
                key={item.href}
                href={item.href}
                item={`friend-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                className="inline-flex items-center gap-0.5 transition-colors hover:text-(--foreground)"
              >
                <span>{item.name}</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </OutboundLink>
            ))}
            <a
              href={`mailto:${SITE_EMAIL}?subject=Scrim%20UI%20Friend%20Link%20Exchange`}
              className="text-(--muted-foreground)/80 underline decoration-(--border) underline-offset-4 transition-colors hover:text-(--foreground)"
            >
              Partner with us
            </a>
          </div>
        </div>

        {/* Bottom Legal & Back-to-top bar */}
        <div className="mt-5 flex flex-col items-center justify-between gap-3 border-t border-(--border)/70 pt-5 text-xs text-(--muted-foreground) sm:flex-row">
          <p>
            © {new Date().getFullYear()}{" "}
            <Link href="/" className="font-medium text-(--foreground)">
              Scrim UI
            </Link>
            . Crafted for motion &amp; AI interfaces.
          </p>
          <a
            href="#main-content"
            className="inline-flex items-center gap-1 rounded-full border border-(--border) bg-(--card) px-3 py-1 text-[11px] font-medium text-(--muted-foreground) transition-colors hover:bg-(--muted) hover:text-(--foreground)"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
