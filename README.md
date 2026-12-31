<div align="center">

<img src="src/app/icon.svg" width="56" height="56" alt="Scrim UI">

# Scrim UI

**Design and build better AI interfaces.**

Copy-ready motion, shader, and AI React components, interactive agent patterns,
146 official design systems, and Chart Studio — in one workspace.

[scrimui.dev](https://scrimui.dev) · [Components](https://scrimui.dev/components) · [Patterns](https://scrimui.dev/patterns) · [Design Systems](https://scrimui.dev/design-systems) · [Chart Studio](https://scrimui.dev/chart-studio) · [X (@scrimuidev)](https://x.com/scrimuidev)

<br>

<img src="screenshots/hero.png" width="840" alt="Scrim UI homepage featuring interactive shaders, motion & AI React components">

</div>

---

## What is inside

| Section | Highlights |
|---|---|
| **[Components](https://scrimui.dev/components)** | **197 curated React + Tailwind components** (138 free + 59 Pro) across Bencho Physics, Motion & Physics, Tactile Controls, Typography & Text, Shaders & Backgrounds, Interactive Cards, Composer & Input, Agent & Workflow, and Response & Context. |
| **[Patterns](https://scrimui.dev/patterns)** | **10 interactive AI workflow patterns** — multi-agent lanes, diff review, coding agent, research chat, approval gates, voice assistant, and more. |
| **[Design Systems Hub](https://scrimui.dev/design-systems)** | **146 official design systems & 69 Figma kits** from leading product teams, filterable by Web, Mobile, Enterprise, and Figma availability. |
| **[Chart Studio](https://scrimui.dev/chart-studio)** | Interactive web sandbox and companion **[Figma Community Plugin](https://www.figma.com/community/plugin/1688934672862377167/chart-studio-line-chart-bar-chart-area-chart-pie-chart-scatter-chart-radar-chart)** with 43 ECharts types, CSV/Excel/JSON import, live themes, and editable Figma vector export. |
| **[Icons](https://scrimui.dev/icons)** | Concept-to-icon guide for AI products (tool calls, reasoning, memory, citations, streaming) with live size, stroke, and color controls. |
| **[Inspiration](https://scrimui.dev/inspiration) & [Resources](https://scrimui.dev/resources)** | Element-by-element UI studies of ChatGPT, Claude, Perplexity, and Cursor, plus a curated directory of AI UI libraries, generators, and guides. |

## Component Library

Every component page includes a live interactive preview and copy-ready React + Tailwind source code.

<img src="screenshots/components.png" width="840" alt="Scrim UI 197-component library with live previews and category filters">

## Chart Studio (Web Sandbox + Figma Plugin)

Try 43 chart types right in the browser or install the official Figma plugin to turn CSV/Excel/JSON data into editable vector charts directly on your Figma, FigJam, or Slides canvas.

<img src="screenshots/chart-studio.png" width="840" alt="Chart Studio web sandbox and Figma plugin">

## Install via shadcn CLI

```bash
npx shadcn@latest add @scrimui/prompt-input
```

Or install the full free registry:

```bash
npx shadcn@latest add @scrimui/all
```

`@scrimui` is listed in the [official shadcn registry directory](https://ui.shadcn.com/docs/directory); the registry index lives at [`/r/registry.json`](https://scrimui.dev/r/registry.json).

You can also skip the CLI entirely — every free component page exposes the full MIT source with a one-click copy button. Pro components are delivered from a separate private repository after entitlement verification.

## Run locally

```bash
npm install
npm run dev
```

Built with Next.js App Router, React 19, Tailwind CSS v4, TypeScript, Motion, and Three.js.

| Command | Description |
|---|---|
| `npm run dev` | Start local dev server on `http://localhost:3000` |
| `npm run build` | Production standalone build |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | TypeScript type check |
| `npm run check:public` | Verify public/Pro source boundary before publishing |
| `node scripts/check-design-systems.mjs` | Audit all Design Systems Hub links for dead URLs |

Set `NEXT_PUBLIC_SITE_URL` to override the canonical origin used by sitemaps, metadata, and the registry.

## Project structure

```text
src/
  app/                     App Router pages, OG images, sitemaps, and /r/[name] registry routes
  components/
    kokonut-ai/            Motion, shader, physics, and AI interactive React components
    component-page/        Component detail views, interactive previews, and source viewers
    site/                  Header, footer, hero stage, navigation, and design systems marquee
    pro/                   Pro paywall and entitlement UI
  lib/
    kokonut-ai-catalog.ts  Catalog metadata and free/Pro classification for the 197 components
    flagship-patterns.ts   Interactive AI workflow pattern definitions
    design-systems.ts      146 official design systems and Figma kit links
    registry.ts            shadcn registry source of truth
```

Pro implementations do not live in this public repository. See [`LICENSING.md`](LICENSING.md) for the exact public/commercial boundary.

## License

- Public software source in this repository is licensed under [MIT](LICENSE).
- Pro source is distributed separately under the [commercial license](PRO-LICENSE.md).
- Editorial content, branding, and third-party screenshots are covered in [`LICENSING.md`](LICENSING.md).
- Icons are from [Lucide](https://lucide.dev) under the ISC license.

## Community & Support

- **X / Twitter**: [@scrimuidev](https://x.com/scrimuidev)
- **Issues & Feedback**: [GitHub Issues](https://github.com/jackyrwj/scrim-ui/issues)
