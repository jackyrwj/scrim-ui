/* ------------------------------------------------------------------ */
/* The single source of truth for first-party /tools pages.            */
/* Read by the /tools index, the homepage, header search and sitemap — */
/* add a tool here once and it shows up everywhere.                    */
/* ------------------------------------------------------------------ */

export type Tool = {
  slug: string;
  name: string;
  /** Shorter label for the compact homepage cards. Defaults to `name`. */
  shortName?: string;
  /** Full description, used on the /tools index and the homepage. */
  description: string;
  /** One line. Used in the header search results and on the homepage cards. */
  tagline: string;
  /** Call to action on the homepage card. */
  cta?: string;
  status: "published" | "planned";
  /** Surfaced on the homepage, newest first. */
  featured?: boolean;
  /** Shows a "New" pill and the accent border on the homepage. */
  isNew?: boolean;
};

export const tools: Tool[] = [
  {
    slug: "chart-studio",
    name: "Chart Studio",
    description:
      "Interactive Apache ECharts data visualization studio. Import CSV/Excel, pick presets, customize themes, and export publication-grade SVG, PNG, or PDF charts in your browser.",
    tagline: "Build & export publication-grade ECharts visualizations in your browser",
    cta: "Launch studio",
    status: "published",
    featured: true,
    isNew: true,
  },
  {
    slug: "workshop",
    name: "AI Component Workshop",
    description:
      "Describe an AI product interface, compose it from real Scrim UI components, refine individual layers and export the React implementation.",
    tagline: "Build and refine AI interfaces with a constrained design agent",
    cta: "Try prototype",
    status: "published",
    featured: true,
    isNew: true,
  },
  {
    slug: "pricing-calculator",
    name: "AI Pricing Calculator",
    description:
      "Compare AI model costs across providers. Input your estimated usage and see monthly cost breakdowns for GPT, Claude, Gemini and DeepSeek.",
    tagline: "Compare monthly costs across AI models and providers",
    cta: "Open tool",
    status: "published",
    featured: true,
    isNew: true,
  },
  {
    slug: "system-prompt-builder",
    name: "System Prompt Builder",
    description:
      "Build structured system prompts from modular blocks — role, rules, output format, constraints. Edit each section and copy the combined prompt.",
    tagline: "Build structured system prompts from modular blocks",
    cta: "Open tool",
    status: "published",
    featured: true,
    isNew: true,
  },
  {
    slug: "mcp-config-builder",
    name: "MCP Config Builder",
    description:
      "Visually configure MCP server connections for Claude, Cursor and other AI tools. Add servers, set transport and environment variables, then copy the JSON.",
    tagline: "Configure MCP servers visually and copy the JSON config",
    cta: "Open tool",
    status: "published",
    featured: true,
    isNew: true,
  },
  {
    slug: "response-diff",
    name: "AI Response Diff",
    description:
      "Compare two AI model outputs side by side. Paste responses and see word counts, token estimates and structural differences highlighted.",
    tagline: "Compare AI model outputs side by side",
    cta: "Open tool",
    status: "published",
    featured: true,
    isNew: true,
  },
  {
    slug: "model-switcher",
    name: "Model Switcher Builder",
    description:
      "Design the control people use to pick a model — dropdown, segmented, pills or command list — and copy a dependency-free React component.",
    tagline: "Design a custom AI model switcher and copy the React component",
    cta: "Open tool",
    status: "published",
    featured: true,
    isNew: true,
  },
  {
    slug: "chat-mockup",
    name: "AI Chat Mockup Generator",
    description:
      "Compose a realistic AI chat screen — streaming, reasoning, tool calls, citations — and export it as a PNG for your landing page or deck.",
    tagline: "Compose a realistic AI chat screen and export as PNG",
    cta: "Open tool",
    status: "published",
    featured: true,
  },
  {
    slug: "theme-generator",
    name: "AI Chat Theme Generator",
    description:
      "Pick a brand color and generate a complete AI chat interface color scheme with live preview. Export as CSS variables or Tailwind config.",
    tagline: "Generate a full AI chat color scheme from one brand color",
    cta: "Open tool",
    status: "published",
    featured: true,
  },
  {
    slug: "token-counter",
    name: "Prompt Token Counter",
    description:
      "Paste text and see estimated token counts and API costs for GPT-5.6, Claude, Gemini, DeepSeek and more. All counting runs locally.",
    tagline: "Estimated token counts and API costs for GPT, Claude, Gemini and DeepSeek",
    status: "published",
    featured: true,
  },
  {
    slug: "screenshot-mockup",
    name: "Screenshot Device Mockup",
    description:
      "Upload a screenshot and place it in iPhone, MacBook, iPad or browser device frames. Export a polished mockup PNG.",
    tagline: "Place a screenshot in an iPhone, MacBook, iPad or browser frame",
    status: "published",
  },
  {
    slug: "voice-mockup",
    name: "Voice Assistant Mockup Generator",
    description:
      "Compose a realistic voice assistant screen — listening, thinking, speaking, interrupted — and export it as a PNG for your landing page or deck.",
    tagline: "Compose a realistic voice assistant screen and export as PNG",
    status: "published",
    featured: true,
  },
  {
    slug: "voice-scripts",
    name: "Voice Conversation Script Library",
    shortName: "Voice Conversation Scripts",
    description:
      "Ready-made voice assistant transcripts for common scenarios. Load them into the mockup generator or copy the text.",
    tagline: "Ready-made voice assistant transcripts for common scenarios",
    cta: "Browse scripts",
    status: "published",
  },
  {
    slug: "prompt-generator",
    name: "AI Interface Prompt Generator",
    description:
      "Describe your product and get a copy-ready prompt for generating the interface in v0, Claude or Cursor.",
    tagline: "Generate UI prompts for AI coding tools",
    status: "published",
  },
  {
    slug: "playground",
    name: "Component Playground",
    description:
      "Try the prompt input, streaming message and tool call components in one place — tune their states live and jump to the full component page.",
    tagline: "Interactive playground for all components",
    status: "published",
  },
];

export const publishedTools = tools.filter((t) => t.status === "published");

/** The tools the homepage gallery puts forward, in array order.
 *
 *  Flagged ones first, then topped up from the rest so the gallery always
 *  fills whole rows — five tools in a three-column grid left a hole in the
 *  bottom-right corner, which reads as missing content rather than as a
 *  curated selection. */
export const featuredTools = [
  ...publishedTools.filter((t) => t.featured),
  ...publishedTools.filter((t) => !t.featured),
].slice(0, 6);

export function toolHref(tool: Tool): string {
  return `/tools/${tool.slug}`;
}

export function toolLabel(tool: Tool): string {
  return tool.shortName ?? tool.name;
}
