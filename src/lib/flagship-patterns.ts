export interface FlagshipPattern {
  slug: string;
  name: string;
  eyebrow: string;
  tagline: string;
  description: string;
  componentSlugs: string[];
  heroComponentSlug: string;
}

export const flagshipPatterns: FlagshipPattern[] = [
  {
    slug: "flagship-coding-agent",
    name: "Coding Agent Workspace",
    eyebrow: "Autonomous Engineering",
    tagline: "Parallel sub-agents, streaming file diffs & destructive tool approval",
    description:
      "A complete autonomous coding workspace combining multi-agent execution lanes, per-file streaming diff review, and tactile press-and-hold approval for destructive shell commands.",
    componentSlugs: ["ai-agent-lanes", "ai-diff-review", "ai-tool-approval"],
    heroComponentSlug: "ai-diff-review",
  },
  {
    slug: "flagship-research-chat",
    name: "Grounded Research Chat",
    eyebrow: "RAG & Exploration",
    tagline: "Prompt composer, gliding citation previews, context meter & branch tree",
    description:
      "An end-to-end research assistant pairing an Effort-aware composer with inline source chips, gliding citation previews, live context-window budgeting, and conversation branching.",
    componentSlugs: ["ai-prompt", "ai-citations", "ai-context-meter", "ai-branches"],
    heroComponentSlug: "ai-citations",
  },
  {
    slug: "flagship-voice-assistant",
    name: "Voice & Memory Agent",
    eyebrow: "Multimodal & Personal",
    tagline: "Live waveform capture, multi-step agent progress & editable memory",
    description:
      "A personal voice-first AI interface featuring scrolling audio waveforms, real-time step logs with elapsed timers, and transparent memory inspection.",
    componentSlugs: ["ai-voice", "ai-loading", "ai-memory"],
    heroComponentSlug: "ai-voice",
  },
  {
    slug: "flagship-document-copilot",
    name: "Document Copilot & Guard",
    eyebrow: "Enterprise Writing",
    tagline: "Inline streaming rewrites, PII redaction & queued follow-up prompts",
    description:
      "Enterprise document copilot combining inline text rewriting, client-side PII/secret redaction before prompts leave the browser, and queued follow-up instructions while the agent runs.",
    componentSlugs: ["ai-inline-edit", "ai-redact", "ai-message-queue"],
    heroComponentSlug: "ai-inline-edit",
  },
];

export function getFlagshipPattern(slug: string): FlagshipPattern | undefined {
  return flagshipPatterns.find((p) => p.slug === slug);
}
