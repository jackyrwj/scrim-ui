import type { Metadata } from "next";
import { ClerkProvider, GoogleOneTap } from "@clerk/nextjs";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site/header";
import { PreviewMotion } from "@/components/site/preview-motion";
import { SiteFooter } from "@/components/site/footer";
import { GoogleAnalytics } from "@/components/site/google-analytics";
import { MicrosoftClarity } from "@/components/site/ms-clarity";
import { SITE_URL as BASE_URL, SITE_NAME } from "@/lib/site";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    /* The head term first, the brand after it. The brand token does not
       rank; the descriptive half does, and SERP titles truncate around 60
       characters, so the words worth reading go where they survive. */
    default: "Copy-ready UI components for AI products — Scrim UI",
    template: "%s — Scrim UI",
  },
  description:
    "Copy-ready React components, complete interface patterns and practical tools for streaming, tool calls, citations, agents and more.",
  /* Google ignores meta keywords for ranking, but other crawlers and SEO
     auditing tools still expose the field. Keep this short and aligned with
     phrases that the visible page copy actually supports. */
  keywords: [
    "AI UI components",
    "React AI components",
    "AI interface components",
    "AI chat UI",
    "React chat components",
    "Tailwind CSS components",
    "shadcn components",
    "AI agent UI",
    "streaming UI",
    "tool call UI",
    "citation UI",
    "Next.js AI templates",
  ],
  /* Every page declares its own address on the canonical host. metadataBase
     alone does NOT emit this tag — it only absolutises relative URLs — and
     without it the project's permanent *.vercel.app alias serves a second,
     identical copy of the whole site with nothing to say which one counts. */
  alternates: { canonical: "./" },
  verification: {
    google: "q9XeVxN3vnRIl6aeqoyMgat1_ehAk9hSGrAw0X5li2w",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
  },
};

/**
 * Site-level structured data.
 *
 * Two nodes, linked by @id so they are one graph rather than two unrelated
 * blobs: the Organization is who publishes, the WebSite is what is published.
 * Emitted only from the root layout — repeating it per page would have every
 * page claim to be the site.
 *
 * No SearchAction. That markup promises a URL a search engine can hand a
 * query to, and this site's search is a client-side command palette with no
 * results route to point at. Claiming one would be a lie Google can check.
 */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: SITE_NAME,
      url: BASE_URL,
      sameAs: [
        "https://x.com/scrimuidev",
        "https://github.com/jackyrwj/scrim-ui",
      ],
      description:
        "Copy-ready motion, shader & AI React components, interactive workflows, and 146 official design systems.",
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      name: SITE_NAME,
      url: BASE_URL,
      inLanguage: "en-US",
      publisher: { "@id": `${BASE_URL}/#organization` },
    },
  ],
};

const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem("theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (stored === "dark" || (!stored && prefersDark)) {
      document.documentElement.classList.add("dark");
      document.documentElement.dataset.theme = "dark";
    } else {
      document.documentElement.dataset.theme = "light";
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const accountAuthConfigured = Boolean(
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY,
  );
  const content = (
    <>
      <a href="#main-content" className="fixed top-2 left-4 z-[100] -translate-y-20 rounded-full bg-(--foreground) px-4 py-2 text-sm text-(--background) focus:translate-y-0">Skip to content</a>
      <PreviewMotion />
      <SiteHeader />
      <main id="main-content" className="flex-1">{children}</main>
      <SiteFooter />
    </>
  );
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script async src="https://plausible.io/js/pa-y03ZdFqmP-3YKB1QHYL4I.js" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};plausible.init()`,
          }}
        />
        <script
          type="application/ld+json"
          /* JSON.stringify, not a template literal: the values are ours, but
             serialising by hand is how a stray quote becomes broken markup. */
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="471a6099-b6d7-4908-a86e-e5af83ebf243"
        />
        <GoogleAnalytics />
        <MicrosoftClarity />
      </head>
      <body className={`${inter.variable} ${geistMono.variable} min-h-screen flex flex-col`}>
        {accountAuthConfigured ? (
          <ClerkProvider afterSignOutUrl="/">
            <GoogleOneTap />
            {content}
          </ClerkProvider>
        ) : (
          content
        )}
      </body>
    </html>
  );
}
