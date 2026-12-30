export type FlagshipGroup =
  | "Bencho Physics"
  | "Motion & Physics"
  | "Tactile Controls"
  | "Typography & Text"
  | "Shader & Backgrounds"
  | "Interactive Cards & UI"
  | "Composer & Input"
  | "Agent & Workflow"
  | "Response & Context";

export interface KokonutAIComponent {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  sourceFile: string;
  group: FlagshipGroup;
  source: "bencho" | "kokonut";
  featured?: boolean;
}

export const FLAGSHIP_GROUPS: { key: FlagshipGroup; slug: string; description: string }[] = [
  {
    key: "Bencho Physics",
    slug: "bencho-physics",
    description: "42 spring-physics micro-interactions, metaball toggles, magnifying docks, and tactile toys from Bencho (MIT).",
  },
  {
    key: "Motion & Physics",
    slug: "motion-physics",
    description: "Fluid gauges, morphing status islands, 3D card decks, page flips, and thermal receipt animations.",
  },
  {
    key: "Tactile Controls",
    slug: "tactile-controls",
    description: "Rotary detent dials, hanging pull cords, liquid sliders, tear buttons, and press-and-hold controls.",
  },
  {
    key: "Typography & Text",
    slug: "typography-text",
    description: "Split-flap departure boards, glitch text, plucked strings, highlighter markers, and dynamic text reveals.",
  },
  {
    key: "Shader & Backgrounds",
    slug: "shader-backgrounds",
    description: "Caustic water ripples, flow fields, rain glass, ink diffusion, topographic lines, and animated paths.",
  },
  {
    key: "Interactive Cards & UI",
    slug: "interactive-cards",
    description: "Liquid glass cards, boarding passes, seat maps, signature pads, clip trimmers, and timezone planners.",
  },
  {
    key: "Composer & Input",
    slug: "composer-input",
    description: "AI prompt composers, effort model selectors, tool mode switchers, and ghost-text autocomplete.",
  },
  {
    key: "Agent & Workflow",
    slug: "agent-workflow",
    description: "Parallel sub-agent lanes, tool approval cards, streaming step logs, and follow-up message queues.",
  },
  {
    key: "Response & Context",
    slug: "response-context",
    description: "Streaming diff reviews, grounded citations, conversation branches, voice waveforms, and token meters.",
  },
];

export const kokonutAIComponents: KokonutAIComponent[] = [
  {
    "slug": "bencho-liq-toggle",
    "name": "Liquid toggle",
    "tagline": "Physics-driven liquid toggle micro-interaction",
    "description": "Interactive liquid toggle block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/liq-toggle/Toggle.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": true
  },
  {
    "slug": "bencho-dock",
    "name": "Magnifying dock",
    "tagline": "Physics-driven magnifying dock micro-interaction",
    "description": "Interactive magnifying dock block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/dock/GlassDock.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": true
  },
  {
    "slug": "bencho-eye-tracker",
    "name": "Eye tracker",
    "tagline": "Physics-driven eye tracker micro-interaction",
    "description": "Interactive eye tracker block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/eye-tracker/Watcher.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": true
  },
  {
    "slug": "bencho-folding-bill",
    "name": "Folding bill",
    "tagline": "Physics-driven folding bill micro-interaction",
    "description": "Interactive folding bill block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/folding-bill/FoldingBill.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": true
  },
  {
    "slug": "bencho-slingshot",
    "name": "Slingshot",
    "tagline": "Physics-driven slingshot micro-interaction",
    "description": "Interactive slingshot block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/slingshot/Slingshot.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": true
  },
  {
    "slug": "bencho-rolling-counter",
    "name": "Rolling counter",
    "tagline": "Physics-driven rolling counter micro-interaction",
    "description": "Interactive rolling counter block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/rolling-counter/Counter.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": true
  },
  {
    "slug": "bencho-glass-bubble",
    "name": "Glass bubble",
    "tagline": "Physics-driven glass bubble micro-interaction",
    "description": "Interactive glass bubble block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/glass-bubble/LiquidGlass.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": true
  },
  {
    "slug": "bencho-ascii-wake",
    "name": "ASCII wake",
    "tagline": "Physics-driven ascii wake micro-interaction",
    "description": "Interactive ascii wake block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/ascii-wake/AsciiWake.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": true
  },
  {
    "slug": "bencho-heat-word",
    "name": "Heat map",
    "tagline": "Physics-driven heat map micro-interaction",
    "description": "Interactive heat map block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/heat-word/HeatWord.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": true
  },
  {
    "slug": "bencho-card-swap",
    "name": "Card swap",
    "tagline": "Physics-driven card swap micro-interaction",
    "description": "Interactive card swap block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/card-swap/CardSwap.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": true
  },
  {
    "slug": "bencho-like",
    "name": "Like",
    "tagline": "Physics-driven like micro-interaction",
    "description": "Interactive like block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/like/Like.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": true
  },
  {
    "slug": "bencho-wake-slider",
    "name": "Wake slider",
    "tagline": "Physics-driven wake slider micro-interaction",
    "description": "Interactive wake slider block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/wake-slider/WakeSlider.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": true
  },
  {
    "slug": "bencho-magnet-select",
    "name": "Magnetic select",
    "tagline": "Physics-driven magnetic select micro-interaction",
    "description": "Interactive magnetic select block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/magnet-select/MagneticSelect.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-pull",
    "name": "Pull to refresh",
    "tagline": "Physics-driven pull to refresh micro-interaction",
    "description": "Interactive pull to refresh block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/pull/Balance.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-tilt",
    "name": "Tilt card",
    "tagline": "Physics-driven tilt card micro-interaction",
    "description": "Interactive tilt card block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/tilt/Tilt.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-particles",
    "name": "Particles",
    "tagline": "Physics-driven particles micro-interaction",
    "description": "Interactive particles block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/particles/Particles.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-liq-create",
    "name": "Create menu",
    "tagline": "Physics-driven create menu micro-interaction",
    "description": "Interactive create menu block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/liq-create/Create.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-time-scrubber",
    "name": "Time scrubber",
    "tagline": "Physics-driven time scrubber micro-interaction",
    "description": "Interactive time scrubber block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/time-scrubber/Scrub.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-action-node",
    "name": "Action node",
    "tagline": "Physics-driven action node micro-interaction",
    "description": "Interactive action node block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/action-node/ActionNode.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-aspect",
    "name": "Aspect ratio",
    "tagline": "Physics-driven aspect ratio micro-interaction",
    "description": "Interactive aspect ratio block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/aspect/Aspect.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-asset-swap",
    "name": "Asset swap",
    "tagline": "Physics-driven asset swap micro-interaction",
    "description": "Interactive asset swap block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/asset-swap/Swap.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-budget-donut",
    "name": "Budget donut",
    "tagline": "Physics-driven budget donut micro-interaction",
    "description": "Interactive budget donut block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/budget-donut/BudgetDonut.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-carousel",
    "name": "Carousel",
    "tagline": "Physics-driven carousel micro-interaction",
    "description": "Interactive carousel block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/carousel/Carousel.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-checklist",
    "name": "Checklist",
    "tagline": "Physics-driven checklist micro-interaction",
    "description": "Interactive checklist block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/checklist/Checklist.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-context-meter",
    "name": "Context meter",
    "tagline": "Physics-driven context meter micro-interaction",
    "description": "Interactive context meter block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/context-meter/ContextMeter.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-emoji-reactions",
    "name": "Emoji reactions",
    "tagline": "Physics-driven emoji reactions micro-interaction",
    "description": "Interactive emoji reactions block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/emoji-reactions/Reactions.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-generate",
    "name": "Generate",
    "tagline": "Physics-driven generate micro-interaction",
    "description": "Interactive generate block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/generate/Generate.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-image-accordion",
    "name": "Image accordion",
    "tagline": "Physics-driven image accordion micro-interaction",
    "description": "Interactive image accordion block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/image-accordion/Accordion.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-image-compare",
    "name": "Image compare",
    "tagline": "Physics-driven image compare micro-interaction",
    "description": "Interactive image compare block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/image-compare/Compare.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-label-input",
    "name": "Label input",
    "tagline": "Physics-driven label input micro-interaction",
    "description": "Interactive label input block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/label-input/LabelInput.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-one-time-code",
    "name": "One-time code",
    "tagline": "Physics-driven one-time code micro-interaction",
    "description": "Interactive one-time code block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/one-time-code/Otp.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-palette",
    "name": "Palette",
    "tagline": "Physics-driven palette micro-interaction",
    "description": "Interactive palette block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/palette/Palette.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-picker",
    "name": "Assignees",
    "tagline": "Physics-driven assignees micro-interaction",
    "description": "Interactive assignees block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/picker/Picker.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-seek",
    "name": "Search",
    "tagline": "Physics-driven search micro-interaction",
    "description": "Interactive search block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/seek/Seek.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-signature",
    "name": "Signature pad",
    "tagline": "Physics-driven signature pad micro-interaction",
    "description": "Interactive signature pad block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/signature/Signature.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-slide-confirm",
    "name": "Slide to confirm",
    "tagline": "Physics-driven slide to confirm micro-interaction",
    "description": "Interactive slide to confirm block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/slide-confirm/SlideConfirm.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-sound",
    "name": "Now playing",
    "tagline": "Physics-driven now playing micro-interaction",
    "description": "Interactive now playing block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/sound/Sound.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-stacked-bars",
    "name": "Stacked bars",
    "tagline": "Physics-driven stacked bars micro-interaction",
    "description": "Interactive stacked bars block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/stacked-bars/StackedBars.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-step-player",
    "name": "Step player",
    "tagline": "Physics-driven step player micro-interaction",
    "description": "Interactive step player block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/step-player/StepPlayer.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-toast-stack",
    "name": "Toast stack",
    "tagline": "Physics-driven toast stack micro-interaction",
    "description": "Interactive toast stack block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/toast-stack/ToastStack.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-todo-tower",
    "name": "Todo tower",
    "tagline": "Physics-driven todo tower micro-interaction",
    "description": "Interactive todo tower block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/todo-tower/Tower.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "bencho-voice-note",
    "name": "Voice note",
    "tagline": "Physics-driven voice note micro-interaction",
    "description": "Interactive voice note block built with spring physics, crisp CSS tokens, and Motion. MIT licensed from Bencho.",
    "sourceFile": "bencho/voice-note/VoiceNote.tsx",
    "group": "Bencho Physics",
    "source": "bencho",
    "featured": false
  },
  {
    "slug": "status-island",
    "name": "Status Island",
    "tagline": "Interactive Status Island component with smooth motion",
    "description": "Interactive Status Island component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/status-island.tsx",
    "group": "Motion & Physics",
    "source": "kokonut",
    "featured": true
  },
  {
    "slug": "liquid-gauge",
    "name": "Liquid Gauge",
    "tagline": "Interactive Liquid Gauge component with smooth motion",
    "description": "Interactive Liquid Gauge component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/liquid-gauge.tsx",
    "group": "Motion & Physics",
    "source": "kokonut",
    "featured": true
  },
  {
    "slug": "detent-dial",
    "name": "Detent Dial",
    "tagline": "Interactive Detent Dial component with smooth motion",
    "description": "Interactive Detent Dial component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/detent-dial.tsx",
    "group": "Tactile Controls",
    "source": "kokonut",
    "featured": true
  },
  {
    "slug": "split-flap-text",
    "name": "Split Flap Text",
    "tagline": "Interactive Split Flap Text component with smooth motion",
    "description": "Interactive Split Flap Text component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/split-flap-text.tsx",
    "group": "Typography & Text",
    "source": "kokonut",
    "featured": true
  },
  {
    "slug": "liquid-slider",
    "name": "Liquid Slider",
    "tagline": "Interactive Liquid Slider component with smooth motion",
    "description": "Interactive Liquid Slider component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/liquid-slider.tsx",
    "group": "Tactile Controls",
    "source": "kokonut",
    "featured": true
  },
  {
    "slug": "pull-cord",
    "name": "Pull Cord",
    "tagline": "Interactive Pull Cord component with smooth motion",
    "description": "Interactive Pull Cord component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/pull-cord.tsx",
    "group": "Tactile Controls",
    "source": "kokonut",
    "featured": true
  },
  {
    "slug": "tear-button",
    "name": "Tear Button",
    "tagline": "Interactive Tear Button component with smooth motion",
    "description": "Interactive Tear Button component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/tear-button.tsx",
    "group": "Tactile Controls",
    "source": "kokonut",
    "featured": true
  },
  {
    "slug": "slide-to-confirm",
    "name": "Slide To Confirm",
    "tagline": "Interactive Slide To Confirm component with smooth motion",
    "description": "Interactive Slide To Confirm component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/slide-to-confirm.tsx",
    "group": "Tactile Controls",
    "source": "kokonut",
    "featured": true
  },
  {
    "slug": "hold-button",
    "name": "Hold Button",
    "tagline": "Interactive Hold Button component with smooth motion",
    "description": "Interactive Hold Button component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/hold-button.tsx",
    "group": "Tactile Controls",
    "source": "kokonut",
    "featured": true
  },
  {
    "slug": "receipt-printer",
    "name": "Receipt Printer",
    "tagline": "Interactive Receipt Printer component with smooth motion",
    "description": "Interactive Receipt Printer component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/receipt-printer.tsx",
    "group": "Motion & Physics",
    "source": "kokonut",
    "featured": true
  },
  {
    "slug": "card-stack",
    "name": "Card Stack",
    "tagline": "Throw Deck",
    "description": "Throw Deck. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/card-stack.tsx",
    "group": "Motion & Physics",
    "source": "kokonut",
    "featured": true
  },
  {
    "slug": "wheel-picker",
    "name": "Wheel Picker",
    "tagline": "Interactive Wheel Picker component with smooth motion",
    "description": "Interactive Wheel Picker component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/wheel-picker.tsx",
    "group": "Tactile Controls",
    "source": "kokonut",
    "featured": true
  },
  {
    "slug": "card-flip",
    "name": "Card Flip",
    "tagline": "Flick Card",
    "description": "Flick Card. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/card-flip.tsx",
    "group": "Motion & Physics",
    "source": "kokonut",
    "featured": true
  },
  {
    "slug": "apple-activity-card",
    "name": "Apple Activity Card",
    "tagline": "Interactive Apple Activity Card component with smooth motion",
    "description": "Interactive Apple Activity Card component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/apple-activity-card.tsx",
    "group": "Motion & Physics",
    "source": "kokonut",
    "featured": true
  },
  {
    "slug": "page-flip",
    "name": "Page Flip",
    "tagline": "Interactive Page Flip component with smooth motion",
    "description": "Interactive Page Flip component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/page-flip.tsx",
    "group": "Motion & Physics",
    "source": "kokonut",
    "featured": true
  },
  {
    "slug": "ai-prompt",
    "name": "AI Prompt",
    "tagline": "AI Prompt Input",
    "description": "AI Prompt Input. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/ai-prompt.tsx",
    "group": "Composer & Input",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "ai-tool-approval",
    "name": "AI Tool Approval",
    "tagline": "Interactive AI Tool Approval component with smooth motion",
    "description": "Interactive AI Tool Approval component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/ai-tool-approval.tsx",
    "group": "Agent & Workflow",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "ai-diff-review",
    "name": "AI Diff Review",
    "tagline": "Interactive AI Diff Review component with smooth motion",
    "description": "Interactive AI Diff Review component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/ai-diff-review.tsx",
    "group": "Response & Context",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "ai-agent-lanes",
    "name": "AI Agent Lanes",
    "tagline": "Interactive AI Agent Lanes component with smooth motion",
    "description": "Interactive AI Agent Lanes component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/ai-agent-lanes.tsx",
    "group": "Agent & Workflow",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "ai-citations",
    "name": "AI Citations",
    "tagline": "AI Inline Citations",
    "description": "AI Inline Citations. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/ai-citations.tsx",
    "group": "Response & Context",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "ai-voice",
    "name": "AI Voice",
    "tagline": "Interactive AI Voice component with smooth motion",
    "description": "Interactive AI Voice component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/ai-voice.tsx",
    "group": "Response & Context",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "ai-context-meter",
    "name": "AI Context Meter",
    "tagline": "Interactive AI Context Meter component with smooth motion",
    "description": "Interactive AI Context Meter component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/ai-context-meter.tsx",
    "group": "Response & Context",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "ai-model-selector",
    "name": "AI Model Selector",
    "tagline": "Interactive AI Model Selector component with smooth motion",
    "description": "Interactive AI Model Selector component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/ai-model-selector.tsx",
    "group": "Composer & Input",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "ai-loading",
    "name": "AI Loading",
    "tagline": "AI Loading State",
    "description": "AI Loading State. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/ai-loading.tsx",
    "group": "Agent & Workflow",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "action-search-bar",
    "name": "Action Search Bar",
    "tagline": "Command Palette with ⌘K, nested pages, fuzzy matching and in-row action progress",
    "description": "Command Palette with ⌘K, nested pages, fuzzy matching and in-row action progress. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/action-search-bar.tsx",
    "group": "Interactive Cards & UI",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "activity-terrain",
    "name": "Activity Terrain",
    "tagline": "Interactive Activity Terrain component with smooth motion",
    "description": "Interactive Activity Terrain component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/activity-terrain.tsx",
    "group": "Motion & Physics",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "ai-autocomplete",
    "name": "AI Autocomplete",
    "tagline": "Interactive AI Autocomplete component with smooth motion",
    "description": "Interactive AI Autocomplete component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/ai-autocomplete.tsx",
    "group": "Composer & Input",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "ai-branches",
    "name": "AI Branches",
    "tagline": "AI Conversation Branches",
    "description": "AI Conversation Branches. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/ai-branches.tsx",
    "group": "Response & Context",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "ai-inline-edit",
    "name": "AI Inline Edit",
    "tagline": "Interactive AI Inline Edit component with smooth motion",
    "description": "Interactive AI Inline Edit component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/ai-inline-edit.tsx",
    "group": "Response & Context",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "ai-input-search",
    "name": "AI Input Search",
    "tagline": "Interactive AI Input Search component with smooth motion",
    "description": "Interactive AI Input Search component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/ai-input-search.tsx",
    "group": "Composer & Input",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "ai-memory",
    "name": "AI Memory",
    "tagline": "Interactive AI Memory component with smooth motion",
    "description": "Interactive AI Memory component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/ai-memory.tsx",
    "group": "Response & Context",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "ai-message-queue",
    "name": "AI Message Queue",
    "tagline": "Interactive AI Message Queue component with smooth motion",
    "description": "Interactive AI Message Queue component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/ai-message-queue.tsx",
    "group": "Agent & Workflow",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "ai-redact",
    "name": "AI Redact",
    "tagline": "Interactive AI Redact component with smooth motion",
    "description": "Interactive AI Redact component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/ai-redact.tsx",
    "group": "Response & Context",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "ai-text-loading",
    "name": "AI Text Loading",
    "tagline": "Interactive AI Text Loading component with smooth motion",
    "description": "Interactive AI Text Loading component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/ai-text-loading.tsx",
    "group": "Agent & Workflow",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "ai-token-alternatives",
    "name": "AI Token Alternatives",
    "tagline": "Interactive AI Token Alternatives component with smooth motion",
    "description": "Interactive AI Token Alternatives component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/ai-token-alternatives.tsx",
    "group": "Response & Context",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "amount-pad",
    "name": "Amount Pad",
    "tagline": "Interactive Amount Pad component with smooth motion",
    "description": "Interactive Amount Pad component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/amount-pad.tsx",
    "group": "Tactile Controls",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "attract-button",
    "name": "Attract Button",
    "tagline": "Interactive Attract Button component with smooth motion",
    "description": "Interactive Attract Button component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/attract-button.tsx",
    "group": "Tactile Controls",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "avatar-picker",
    "name": "Avatar Picker",
    "tagline": "Interactive Avatar Picker component with smooth motion",
    "description": "Interactive Avatar Picker component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/avatar-picker.tsx",
    "group": "Interactive Cards & UI",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "background-paths",
    "name": "Background Paths",
    "tagline": "Interactive Background Paths component with smooth motion",
    "description": "Interactive Background Paths component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/background-paths.tsx",
    "group": "Shader & Backgrounds",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "bell-button",
    "name": "Bell Button",
    "tagline": "Interactive Bell Button component with smooth motion",
    "description": "Interactive Bell Button component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/bell-button.tsx",
    "group": "Tactile Controls",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "bento-grid",
    "name": "Bento Grid",
    "tagline": "Widget Grid",
    "description": "Widget Grid. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/bento-grid.tsx",
    "group": "Motion & Physics",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "boarding-pass",
    "name": "Boarding Pass",
    "tagline": "Interactive Boarding Pass component with smooth motion",
    "description": "Interactive Boarding Pass component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/boarding-pass.tsx",
    "group": "Interactive Cards & UI",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "card-field",
    "name": "Card Field",
    "tagline": "Interactive Card Field component with smooth motion",
    "description": "Interactive Card Field component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/card-field.tsx",
    "group": "Interactive Cards & UI",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "carousel-cards",
    "name": "Carousel Cards",
    "tagline": "Momentum Rail. A card rail you can flick with the mouse: the",
    "description": "Momentum Rail. A card rail you can flick with the mouse: the. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/carousel-cards.tsx",
    "group": "Motion & Physics",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "cart-button",
    "name": "Cart Button",
    "tagline": "Interactive Cart Button component with smooth motion",
    "description": "Interactive Cart Button component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/cart-button.tsx",
    "group": "Tactile Controls",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "caustics-background",
    "name": "Caustics Background",
    "tagline": "Interactive Caustics Background component with smooth motion",
    "description": "Interactive Caustics Background component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/caustics-background.tsx",
    "group": "Shader & Backgrounds",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "clip-trimmer",
    "name": "Clip Trimmer",
    "tagline": "Interactive Clip Trimmer component with smooth motion",
    "description": "Interactive Clip Trimmer component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/clip-trimmer.tsx",
    "group": "Interactive Cards & UI",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "command-button",
    "name": "Command Button",
    "tagline": "Interactive Command Button component with smooth motion",
    "description": "Interactive Command Button component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/command-button.tsx",
    "group": "Tactile Controls",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "contact-sheet",
    "name": "Contact Sheet",
    "tagline": "Interactive Contact Sheet component with smooth motion",
    "description": "Interactive Contact Sheet component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/contact-sheet.tsx",
    "group": "Interactive Cards & UI",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "cradle-text",
    "name": "Cradle Text",
    "tagline": "Interactive Cradle Text component with smooth motion",
    "description": "Interactive Cradle Text component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/cradle-text.tsx",
    "group": "Typography & Text",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "currency-transfer",
    "name": "Currency Transfer",
    "tagline": "Interactive Currency Transfer component with smooth motion",
    "description": "Interactive Currency Transfer component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/currency-transfer.tsx",
    "group": "Interactive Cards & UI",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "drape-background",
    "name": "Drape Background",
    "tagline": "Interactive Drape Background component with smooth motion",
    "description": "Interactive Drape Background component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/drape-background.tsx",
    "group": "Shader & Backgrounds",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "dynamic-text",
    "name": "Dynamic Text",
    "tagline": "Dynamic Text. Morphing text where letters are physical",
    "description": "Dynamic Text. Morphing text where letters are physical. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/dynamic-text.tsx",
    "group": "Typography & Text",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "file-upload",
    "name": "File Upload",
    "tagline": "Interactive File Upload component with smooth motion",
    "description": "Interactive File Upload component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/file-upload.tsx",
    "group": "Interactive Cards & UI",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "flow-field",
    "name": "Flow Field",
    "tagline": "Wind. Streamlines that part around the cursor, swirl in its wake and scatter on click.",
    "description": "Wind. Streamlines that part around the cursor, swirl in its wake and scatter on click.. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/flow-field.tsx",
    "group": "Shader & Backgrounds",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "focal-point-picker",
    "name": "Focal Point Picker",
    "tagline": "Interactive Focal Point Picker component with smooth motion",
    "description": "Interactive Focal Point Picker component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/focal-point-picker.tsx",
    "group": "Interactive Cards & UI",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "glitch-text",
    "name": "Glitch Text",
    "tagline": "Glitch Text (Signal Text). Flat text that bursts into hard-cut",
    "description": "Glitch Text (Signal Text). Flat text that bursts into hard-cut. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/glitch-text.tsx",
    "group": "Typography & Text",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "gradient-button",
    "name": "Gradient Button",
    "tagline": "Interactive Gradient Button component with smooth motion",
    "description": "Interactive Gradient Button component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/gradient-button.tsx",
    "group": "Tactile Controls",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "halftone-background",
    "name": "Halftone Background",
    "tagline": "Interactive Halftone Background component with smooth motion",
    "description": "Interactive Halftone Background component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/halftone-background.tsx",
    "group": "Shader & Backgrounds",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "ink-background",
    "name": "Ink Background",
    "tagline": "Interactive Ink Background component with smooth motion",
    "description": "Interactive Ink Background component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/ink-background.tsx",
    "group": "Shader & Backgrounds",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "lightbox-grid",
    "name": "Lightbox Grid",
    "tagline": "Interactive Lightbox Grid component with smooth motion",
    "description": "Interactive Lightbox Grid component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/lightbox-grid.tsx",
    "group": "Motion & Physics",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "liquid-glass-card",
    "name": "Liquid Glass Card",
    "tagline": "Now Playing - music card with a spinning, scrubbable disc",
    "description": "Now Playing - music card with a spinning, scrubbable disc. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/liquid-glass-card.tsx",
    "group": "Interactive Cards & UI",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "loader",
    "name": "Loader",
    "tagline": "Interactive Loader component",
    "description": "Interactive Loader component. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/loader.tsx",
    "group": "Motion & Physics",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "location-picker",
    "name": "Location Picker",
    "tagline": "Interactive Location Picker component with smooth motion",
    "description": "Interactive Location Picker component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/location-picker.tsx",
    "group": "Interactive Cards & UI",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "marker-text",
    "name": "Marker Text",
    "tagline": "Interactive Marker Text component with smooth motion",
    "description": "Interactive Marker Text component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/marker-text.tsx",
    "group": "Typography & Text",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "marking-menu",
    "name": "Marking Menu",
    "tagline": "Interactive Marking Menu component with smooth motion",
    "description": "Interactive Marking Menu component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/marking-menu.tsx",
    "group": "Tactile Controls",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "metric-card",
    "name": "Metric Card",
    "tagline": "Interactive Metric Card component with smooth motion",
    "description": "Interactive Metric Card component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/metric-card.tsx",
    "group": "Interactive Cards & UI",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "morph-popover",
    "name": "Morph Popover",
    "tagline": "Interactive Morph Popover component with smooth motion",
    "description": "Interactive Morph Popover component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/morph-popover.tsx",
    "group": "Interactive Cards & UI",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "morphic-navbar",
    "name": "Morphic Navbar",
    "tagline": "Split Nav",
    "description": "Split Nav. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/morphic-navbar.tsx",
    "group": "Interactive Cards & UI",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "notification-stack",
    "name": "Notification Stack",
    "tagline": "Interactive Notification Stack component with smooth motion",
    "description": "Interactive Notification Stack component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/notification-stack.tsx",
    "group": "Motion & Physics",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "particle-button",
    "name": "Particle Button",
    "tagline": "Interactive Particle Button component with smooth motion",
    "description": "Interactive Particle Button component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/particle-button.tsx",
    "group": "Tactile Controls",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "photo-straighten",
    "name": "Photo Straighten",
    "tagline": "Interactive Photo Straighten component with smooth motion",
    "description": "Interactive Photo Straighten component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/photo-straighten.tsx",
    "group": "Interactive Cards & UI",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "plucked-text",
    "name": "Plucked Text",
    "tagline": "Interactive Plucked Text component with smooth motion",
    "description": "Interactive Plucked Text component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/plucked-text.tsx",
    "group": "Typography & Text",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "profile-dropdown",
    "name": "Profile Dropdown",
    "tagline": "Account Menu",
    "description": "Account Menu. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/profile-dropdown.tsx",
    "group": "Interactive Cards & UI",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "rain-glass-background",
    "name": "Rain Glass Background",
    "tagline": "Interactive Rain Glass Background component with smooth motion",
    "description": "Interactive Rain Glass Background component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/rain-glass-background.tsx",
    "group": "Shader & Backgrounds",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "save-button",
    "name": "Save Button",
    "tagline": "Interactive Save Button component with smooth motion",
    "description": "Interactive Save Button component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/save-button.tsx",
    "group": "Tactile Controls",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "scroll-index",
    "name": "Scroll Index",
    "tagline": "Interactive Scroll Index component with smooth motion",
    "description": "Interactive Scroll Index component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/scroll-index.tsx",
    "group": "Interactive Cards & UI",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "seat-map",
    "name": "Seat Map",
    "tagline": "Interactive Seat Map component with smooth motion",
    "description": "Interactive Seat Map component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/seat-map.tsx",
    "group": "Interactive Cards & UI",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "shadow-text",
    "name": "Shadow Text",
    "tagline": "Interactive Shadow Text component with smooth motion",
    "description": "Interactive Shadow Text component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/shadow-text.tsx",
    "group": "Typography & Text",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "shape-hero",
    "name": "Shape Hero",
    "tagline": "Interactive Shape Hero component with smooth motion",
    "description": "Interactive Shape Hero component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/shape-hero.tsx",
    "group": "Shader & Backgrounds",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "signature-pad",
    "name": "Signature Pad",
    "tagline": "Interactive Signature Pad component with smooth motion",
    "description": "Interactive Signature Pad component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/signature-pad.tsx",
    "group": "Interactive Cards & UI",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "slot-picker",
    "name": "Slot Picker",
    "tagline": "Interactive Slot Picker component with smooth motion",
    "description": "Interactive Slot Picker component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/slot-picker.tsx",
    "group": "Tactile Controls",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "smooth-tab",
    "name": "Smooth Tab",
    "tagline": "Swipe Tabs",
    "description": "Swipe Tabs. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/smooth-tab.tsx",
    "group": "Tactile Controls",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "spending-ring",
    "name": "Spending Ring",
    "tagline": "Interactive Spending Ring component with smooth motion",
    "description": "Interactive Spending Ring component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/spending-ring.tsx",
    "group": "Interactive Cards & UI",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "spoiler-text",
    "name": "Spoiler Text",
    "tagline": "Interactive Spoiler Text component with smooth motion",
    "description": "Interactive Spoiler Text component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/spoiler-text.tsx",
    "group": "Typography & Text",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "stack-panel",
    "name": "Stack Panel",
    "tagline": "Interactive Stack Panel component with smooth motion",
    "description": "Interactive Stack Panel component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/stack-panel.tsx",
    "group": "Motion & Physics",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "stay-picker",
    "name": "Stay Picker",
    "tagline": "Interactive Stay Picker component with smooth motion",
    "description": "Interactive Stay Picker component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/stay-picker.tsx",
    "group": "Interactive Cards & UI",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "switch-button",
    "name": "Switch Button",
    "tagline": "Interactive Switch Button component with smooth motion",
    "description": "Interactive Switch Button component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/switch-button.tsx",
    "group": "Tactile Controls",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "swoosh-text",
    "name": "Swoosh Text",
    "tagline": "Extruded Text",
    "description": "Extruded Text. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/swoosh-text.tsx",
    "group": "Typography & Text",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "synced-transcript",
    "name": "Synced Transcript",
    "tagline": "Interactive Synced Transcript component with smooth motion",
    "description": "Interactive Synced Transcript component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/synced-transcript.tsx",
    "group": "Typography & Text",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "team-selector",
    "name": "Team Selector",
    "tagline": "Interactive Team Selector component with smooth motion",
    "description": "Interactive Team Selector component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/team-selector.tsx",
    "group": "Interactive Cards & UI",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "timezone-planner",
    "name": "Timezone Planner",
    "tagline": "Interactive Timezone Planner component with smooth motion",
    "description": "Interactive Timezone Planner component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/timezone-planner.tsx",
    "group": "Interactive Cards & UI",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "tip-selector",
    "name": "Tip Selector",
    "tagline": "Interactive Tip Selector component with smooth motion",
    "description": "Interactive Tip Selector component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/tip-selector.tsx",
    "group": "Tactile Controls",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "toolbar",
    "name": "Toolbar",
    "tagline": "Tool Dock",
    "description": "Tool Dock. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/toolbar.tsx",
    "group": "Tactile Controls",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "topo-background",
    "name": "Topo Background",
    "tagline": "Interactive Topo Background component with smooth motion",
    "description": "Interactive Topo Background component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/topo-background.tsx",
    "group": "Shader & Backgrounds",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "type-writer",
    "name": "Type Writer",
    "tagline": "Typewriter",
    "description": "Typewriter. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/type-writer.tsx",
    "group": "Typography & Text",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "undo-button",
    "name": "Undo Button",
    "tagline": "Interactive Undo Button component with smooth motion",
    "description": "Interactive Undo Button component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/undo-button.tsx",
    "group": "Tactile Controls",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "uptime-card",
    "name": "Uptime Card",
    "tagline": "Interactive Uptime Card component with smooth motion",
    "description": "Interactive Uptime Card component with smooth motion. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/uptime-card.tsx",
    "group": "Interactive Cards & UI",
    "source": "kokonut",
    "featured": false
  },
  {
    "slug": "v0-button",
    "name": "v0 Button",
    "tagline": "Interactive v0 Button component",
    "description": "Interactive v0 Button component. Copy-ready React & Tailwind component powered by Motion (MIT).",
    "sourceFile": "kokonut-ai/v0-button.tsx",
    "group": "Tactile Controls",
    "source": "kokonut",
    "featured": false
  }
];

export function getKokonutAIComponent(slug: string): KokonutAIComponent | undefined {
  return kokonutAIComponents.find((item) => item.slug === slug);
}

export const featuredKokonutAIComponents = kokonutAIComponents.filter((c) => c.featured);
