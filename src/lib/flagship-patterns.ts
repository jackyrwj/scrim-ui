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
  {
    slug: "flagship-shader-hero",
    name: "Ambient Shader & Kinetic Hero",
    eyebrow: "Editorial & Landing",
    tagline: "Particle flow fields, caustic water light, split-flap & dynamic typography",
    description:
      "High-craft landing hero building blocks pairing real-time particle flow fields and caustic light shaders with mechanical split-flap boards and kinetic typography.",
    componentSlugs: ["flow-field", "caustics-background", "split-flap-text", "dynamic-text"],
    heroComponentSlug: "flow-field",
  },
  {
    slug: "flagship-fintech-checkout",
    name: "Fintech & Tactile Checkout",
    eyebrow: "Payments & Commerce",
    tagline: "Currency transfer, amount pad, thermal receipt printer & slide-to-confirm",
    description:
      "A tactile payment and transfer flow combining animated currency conversion, a crisp numeric keypad, slide-to-confirm protection, and an animated thermal receipt confirmation.",
    componentSlugs: ["currency-transfer", "amount-pad", "slide-to-confirm", "receipt-printer"],
    heroComponentSlug: "receipt-printer",
  },
  {
    slug: "flagship-media-editor",
    name: "Creative Media & Photo Studio",
    eyebrow: "Media Tooling",
    tagline: "Clip trimmer, photo straighten dial, focal-point picker & lightbox grid",
    description:
      "Precision creative tooling built with React and Motion — scrub video clips, level horizon angles, pick responsive image focal points, and inspect frames in a lightbox.",
    componentSlugs: ["clip-trimmer", "photo-straighten", "focal-point-picker", "lightbox-grid"],
    heroComponentSlug: "clip-trimmer",
  },
  {
    slug: "flagship-booking-flow",
    name: "Travel & Scheduling Suite",
    eyebrow: "Booking & Logistics",
    tagline: "Interactive seat map, stay picker, timezone planner & boarding pass",
    description:
      "End-to-end reservation UX pairing an interactive cabin seat map, date-range stay picker, multi-zone meeting planner, and a tactile boarding pass summary.",
    componentSlugs: ["seat-map", "stay-picker", "timezone-planner", "boarding-pass"],
    heroComponentSlug: "seat-map",
  },
  {
    slug: "flagship-tactile-hardware",
    name: "Tactile Hardware & Spatial Controls",
    eyebrow: "Physical Micro-interactions",
    tagline: "Rotary detent dial, 3D liquid slider, fluid gauge & hanging pull cord",
    description:
      "Skeuomorphic-inspired physical controls with spring physics, haptic-like detents, fluid sloshing waves, and elastic cord mechanics for expressive interfaces.",
    componentSlugs: ["detent-dial", "liquid-slider", "liquid-gauge", "pull-cord"],
    heroComponentSlug: "liquid-gauge",
  },
  {
    slug: "flagship-saas-telemetry",
    name: "SaaS Telemetry & Status Center",
    eyebrow: "Observability & Ops",
    tagline: "Morphing status island, activity rings, uptime card & notification stack",
    description:
      "Live operational feedback surfaces combining a morphing dynamic status island, concentric activity rings, service uptime monitors, and stacked real-time notifications.",
    componentSlugs: ["status-island", "apple-activity-card", "uptime-card", "notification-stack"],
    heroComponentSlug: "status-island",
  },
];

export function getFlagshipPattern(slug: string): FlagshipPattern | undefined {
  return flagshipPatterns.find((p) => p.slug === slug);
}
