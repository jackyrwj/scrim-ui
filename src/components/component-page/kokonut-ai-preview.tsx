"use client";

import dynamic from "next/dynamic";
import { type ComponentType, useEffect, useRef, useState } from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const registry: Record<string, ComponentType<any>> = {
  "bencho-liq-toggle": dynamic(() => import("@/components/bencho/liq-toggle/Toggle"), { ssr: false }),
  "bencho-dock": dynamic(() => import("@/components/bencho/dock/GlassDock"), { ssr: false }),
  "bencho-eye-tracker": dynamic(() => import("@/components/bencho/eye-tracker/Watcher"), { ssr: false }),
  "bencho-folding-bill": dynamic(() => import("@/components/bencho/folding-bill/FoldingBill"), { ssr: false }),
  "bencho-slingshot": dynamic(() => import("@/components/bencho/slingshot/Slingshot"), { ssr: false }),
  "bencho-rolling-counter": dynamic(() => import("@/components/bencho/rolling-counter/Counter"), { ssr: false }),
  "bencho-glass-bubble": dynamic(() => import("@/components/bencho/glass-bubble/LiquidGlass"), { ssr: false }),
  "bencho-ascii-wake": dynamic(() => import("@/components/bencho/ascii-wake/AsciiWake"), { ssr: false }),
  "bencho-heat-word": dynamic(() => import("@/components/bencho/heat-word/HeatWord"), { ssr: false }),
  "bencho-card-swap": dynamic(() => import("@/components/bencho/card-swap/CardSwap"), { ssr: false }),
  "bencho-like": dynamic(() => import("@/components/bencho/like/Like"), { ssr: false }),
  "bencho-wake-slider": dynamic(() => import("@/components/bencho/wake-slider/WakeSlider"), { ssr: false }),
  "bencho-magnet-select": dynamic(() => import("@/components/bencho/magnet-select/MagneticSelect"), { ssr: false }),
  "bencho-pull": dynamic(() => import("@/components/bencho/pull/Balance"), { ssr: false }),
  "bencho-tilt": dynamic(() => import("@/components/bencho/tilt/Tilt"), { ssr: false }),
  "bencho-particles": dynamic(() => import("@/components/bencho/particles/Particles"), { ssr: false }),
  "bencho-liq-create": dynamic(() => import("@/components/bencho/liq-create/Create"), { ssr: false }),
  "bencho-time-scrubber": dynamic(() => import("@/components/bencho/time-scrubber/Scrub"), { ssr: false }),
  "bencho-action-node": dynamic(() => import("@/components/bencho/action-node/ActionNode"), { ssr: false }),
  "bencho-aspect": dynamic(() => import("@/components/bencho/aspect/Aspect"), { ssr: false }),
  "bencho-asset-swap": dynamic(() => import("@/components/bencho/asset-swap/Swap"), { ssr: false }),
  "bencho-budget-donut": dynamic(() => import("@/components/bencho/budget-donut/BudgetDonut"), { ssr: false }),
  "bencho-carousel": dynamic(() => import("@/components/bencho/carousel/Carousel"), { ssr: false }),
  "bencho-checklist": dynamic(() => import("@/components/bencho/checklist/Checklist"), { ssr: false }),
  "bencho-context-meter": dynamic(() => import("@/components/bencho/context-meter/ContextMeter"), { ssr: false }),
  "bencho-emoji-reactions": dynamic(() => import("@/components/bencho/emoji-reactions/Reactions"), { ssr: false }),
  "bencho-generate": dynamic(() => import("@/components/bencho/generate/Generate"), { ssr: false }),
  "bencho-image-accordion": dynamic(() => import("@/components/bencho/image-accordion/Accordion"), { ssr: false }),
  "bencho-image-compare": dynamic(() => import("@/components/bencho/image-compare/Compare"), { ssr: false }),
  "bencho-label-input": dynamic(() => import("@/components/bencho/label-input/LabelInput"), { ssr: false }),
  "bencho-one-time-code": dynamic(() => import("@/components/bencho/one-time-code/Otp"), { ssr: false }),
  "bencho-palette": dynamic(() => import("@/components/bencho/palette/Palette"), { ssr: false }),
  "bencho-picker": dynamic(() => import("@/components/bencho/picker/Picker"), { ssr: false }),
  "bencho-seek": dynamic(() => import("@/components/bencho/seek/Seek"), { ssr: false }),
  "bencho-signature": dynamic(() => import("@/components/bencho/signature/Signature"), { ssr: false }),
  "bencho-slide-confirm": dynamic(() => import("@/components/bencho/slide-confirm/SlideConfirm"), { ssr: false }),
  "bencho-sound": dynamic(() => import("@/components/bencho/sound/Sound"), { ssr: false }),
  "bencho-stacked-bars": dynamic(() => import("@/components/bencho/stacked-bars/StackedBars"), { ssr: false }),
  "bencho-step-player": dynamic(() => import("@/components/bencho/step-player/StepPlayer"), { ssr: false }),
  "bencho-toast-stack": dynamic(() => import("@/components/bencho/toast-stack/ToastStack"), { ssr: false }),
  "bencho-todo-tower": dynamic(() => import("@/components/bencho/todo-tower/Tower"), { ssr: false }),
  "bencho-voice-note": dynamic(() => import("@/components/bencho/voice-note/VoiceNote"), { ssr: false }),
  "status-island": dynamic(() => import("@/components/kokonut-ai/status-island"), { ssr: false }),
  "liquid-gauge": dynamic(() => import("@/components/kokonut-ai/liquid-gauge"), { ssr: false }),
  "detent-dial": dynamic(() => import("@/components/kokonut-ai/detent-dial"), { ssr: false }),
  "split-flap-text": dynamic(() => import("@/components/kokonut-ai/split-flap-text"), { ssr: false }),
  "liquid-slider": dynamic(() => import("@/components/kokonut-ai/liquid-slider"), { ssr: false }),
  "pull-cord": dynamic(() => import("@/components/kokonut-ai/pull-cord"), { ssr: false }),
  "tear-button": dynamic(() => import("@/components/kokonut-ai/tear-button"), { ssr: false }),
  "slide-to-confirm": dynamic(() => import("@/components/kokonut-ai/slide-to-confirm"), { ssr: false }),
  "hold-button": dynamic(() => import("@/components/kokonut-ai/hold-button"), { ssr: false }),
  "receipt-printer": dynamic(() => import("@/components/kokonut-ai/receipt-printer"), { ssr: false }),
  "card-stack": dynamic(() => import("@/components/kokonut-ai/card-stack"), { ssr: false }),
  "wheel-picker": dynamic(() => import("@/components/kokonut-ai/wheel-picker"), { ssr: false }),
  "card-flip": dynamic(() => import("@/components/kokonut-ai/card-flip"), { ssr: false }),
  "apple-activity-card": dynamic(() => import("@/components/kokonut-ai/apple-activity-card"), { ssr: false }),
  "page-flip": dynamic(() => import("@/components/kokonut-ai/page-flip"), { ssr: false }),
  "ai-prompt": dynamic(() => import("@/components/kokonut-ai/ai-prompt"), { ssr: false }),
  "ai-tool-approval": dynamic(() => import("@/components/kokonut-ai/ai-tool-approval"), { ssr: false }),
  "ai-diff-review": dynamic(() => import("@/components/kokonut-ai/ai-diff-review"), { ssr: false }),
  "ai-agent-lanes": dynamic(() => import("@/components/kokonut-ai/ai-agent-lanes"), { ssr: false }),
  "ai-citations": dynamic(() => import("@/components/kokonut-ai/ai-citations"), { ssr: false }),
  "ai-voice": dynamic(() => import("@/components/kokonut-ai/ai-voice"), { ssr: false }),
  "ai-context-meter": dynamic(() => import("@/components/kokonut-ai/ai-context-meter"), { ssr: false }),
  "ai-model-selector": dynamic(() => import("@/components/kokonut-ai/ai-model-selector"), { ssr: false }),
  "ai-loading": dynamic(() => import("@/components/kokonut-ai/ai-loading"), { ssr: false }),
  "action-search-bar": dynamic(() => import("@/components/kokonut-ai/action-search-bar"), { ssr: false }),
  "activity-terrain": dynamic(() => import("@/components/kokonut-ai/activity-terrain"), { ssr: false }),
  "ai-autocomplete": dynamic(() => import("@/components/kokonut-ai/ai-autocomplete"), { ssr: false }),
  "ai-branches": dynamic(() => import("@/components/kokonut-ai/ai-branches"), { ssr: false }),
  "ai-inline-edit": dynamic(() => import("@/components/kokonut-ai/ai-inline-edit"), { ssr: false }),
  "ai-input-search": dynamic(() => import("@/components/kokonut-ai/ai-input-search"), { ssr: false }),
  "ai-memory": dynamic(() => import("@/components/kokonut-ai/ai-memory"), { ssr: false }),
  "ai-message-queue": dynamic(() => import("@/components/kokonut-ai/ai-message-queue"), { ssr: false }),
  "ai-redact": dynamic(() => import("@/components/kokonut-ai/ai-redact"), { ssr: false }),
  "ai-text-loading": dynamic(() => import("@/components/kokonut-ai/ai-text-loading"), { ssr: false }),
  "ai-token-alternatives": dynamic(() => import("@/components/kokonut-ai/ai-token-alternatives"), { ssr: false }),
  "amount-pad": dynamic(() => import("@/components/kokonut-ai/amount-pad"), { ssr: false }),
  "attract-button": dynamic(() => import("@/components/kokonut-ai/attract-button"), { ssr: false }),
  "avatar-picker": dynamic(() => import("@/components/kokonut-ai/avatar-picker"), { ssr: false }),
  "background-paths": dynamic(() => import("@/components/kokonut-ai/background-paths"), { ssr: false }),
  "bell-button": dynamic(() => import("@/components/kokonut-ai/bell-button"), { ssr: false }),
  "bento-grid": dynamic(() => import("@/components/kokonut-ai/bento-grid"), { ssr: false }),
  "boarding-pass": dynamic(() => import("@/components/kokonut-ai/boarding-pass"), { ssr: false }),
  "card-field": dynamic(() => import("@/components/kokonut-ai/card-field"), { ssr: false }),
  "carousel-cards": dynamic(() => import("@/components/kokonut-ai/carousel-cards"), { ssr: false }),
  "cart-button": dynamic(() => import("@/components/kokonut-ai/cart-button"), { ssr: false }),
  "caustics-background": dynamic(() => import("@/components/kokonut-ai/caustics-background"), { ssr: false }),
  "clip-trimmer": dynamic(() => import("@/components/kokonut-ai/clip-trimmer"), { ssr: false }),
  "command-button": dynamic(() => import("@/components/kokonut-ai/command-button"), { ssr: false }),
  "contact-sheet": dynamic(() => import("@/components/kokonut-ai/contact-sheet"), { ssr: false }),
  "cradle-text": dynamic(() => import("@/components/kokonut-ai/cradle-text"), { ssr: false }),
  "currency-transfer": dynamic(() => import("@/components/kokonut-ai/currency-transfer"), { ssr: false }),
  "drape-background": dynamic(() => import("@/components/kokonut-ai/drape-background"), { ssr: false }),
  "dynamic-text": dynamic(() => import("@/components/kokonut-ai/dynamic-text"), { ssr: false }),
  "file-upload": dynamic(() => import("@/components/kokonut-ai/file-upload"), { ssr: false }),
  "flow-field": dynamic(() => import("@/components/kokonut-ai/flow-field"), { ssr: false }),
  "focal-point-picker": dynamic(() => import("@/components/kokonut-ai/focal-point-picker"), { ssr: false }),
  "glitch-text": dynamic(() => import("@/components/kokonut-ai/glitch-text"), { ssr: false }),
  "gradient-button": dynamic(() => import("@/components/kokonut-ai/gradient-button"), { ssr: false }),
  "halftone-background": dynamic(() => import("@/components/kokonut-ai/halftone-background"), { ssr: false }),
  "ink-background": dynamic(() => import("@/components/kokonut-ai/ink-background"), { ssr: false }),
  "lightbox-grid": dynamic(() => import("@/components/kokonut-ai/lightbox-grid"), { ssr: false }),
  "liquid-glass-card": dynamic(() => import("@/components/kokonut-ai/liquid-glass-card"), { ssr: false }),
  "loader": dynamic(() => import("@/components/kokonut-ai/loader"), { ssr: false }),
  "location-picker": dynamic(() => import("@/components/kokonut-ai/location-picker"), { ssr: false }),
  "marker-text": dynamic(() => import("@/components/kokonut-ai/marker-text"), { ssr: false }),
  "marking-menu": dynamic(() => import("@/components/kokonut-ai/marking-menu"), { ssr: false }),
  "metric-card": dynamic(() => import("@/components/kokonut-ai/metric-card"), { ssr: false }),
  "morph-popover": dynamic(() => import("@/components/kokonut-ai/morph-popover"), { ssr: false }),
  "morphic-navbar": dynamic(() => import("@/components/kokonut-ai/morphic-navbar"), { ssr: false }),
  "notification-stack": dynamic(() => import("@/components/kokonut-ai/notification-stack"), { ssr: false }),
  "particle-button": dynamic(() => import("@/components/kokonut-ai/particle-button"), { ssr: false }),
  "photo-straighten": dynamic(() => import("@/components/kokonut-ai/photo-straighten"), { ssr: false }),
  "plucked-text": dynamic(() => import("@/components/kokonut-ai/plucked-text"), { ssr: false }),
  "profile-dropdown": dynamic(() => import("@/components/kokonut-ai/profile-dropdown"), { ssr: false }),
  "rain-glass-background": dynamic(() => import("@/components/kokonut-ai/rain-glass-background"), { ssr: false }),
  "save-button": dynamic(() => import("@/components/kokonut-ai/save-button"), { ssr: false }),
  "scroll-index": dynamic(() => import("@/components/kokonut-ai/scroll-index"), { ssr: false }),
  "seat-map": dynamic(() => import("@/components/kokonut-ai/seat-map"), { ssr: false }),
  "shadow-text": dynamic(() => import("@/components/kokonut-ai/shadow-text"), { ssr: false }),
  "shape-hero": dynamic(() => import("@/components/kokonut-ai/shape-hero"), { ssr: false }),
  "signature-pad": dynamic(() => import("@/components/kokonut-ai/signature-pad"), { ssr: false }),
  "slot-picker": dynamic(() => import("@/components/kokonut-ai/slot-picker"), { ssr: false }),
  "smooth-tab": dynamic(() => import("@/components/kokonut-ai/smooth-tab"), { ssr: false }),
  "spending-ring": dynamic(() => import("@/components/kokonut-ai/spending-ring"), { ssr: false }),
  "spoiler-text": dynamic(() => import("@/components/kokonut-ai/spoiler-text"), { ssr: false }),
  "stack-panel": dynamic(() => import("@/components/kokonut-ai/stack-panel"), { ssr: false }),
  "stay-picker": dynamic(() => import("@/components/kokonut-ai/stay-picker"), { ssr: false }),
  "switch-button": dynamic(() => import("@/components/kokonut-ai/switch-button"), { ssr: false }),
  "swoosh-text": dynamic(() => import("@/components/kokonut-ai/swoosh-text"), { ssr: false }),
  "synced-transcript": dynamic(() => import("@/components/kokonut-ai/synced-transcript"), { ssr: false }),
  "team-selector": dynamic(() => import("@/components/kokonut-ai/team-selector"), { ssr: false }),
  "timezone-planner": dynamic(() => import("@/components/kokonut-ai/timezone-planner"), { ssr: false }),
  "tip-selector": dynamic(() => import("@/components/kokonut-ai/tip-selector"), { ssr: false }),
  "toolbar": dynamic(() => import("@/components/kokonut-ai/toolbar"), { ssr: false }),
  "topo-background": dynamic(() => import("@/components/kokonut-ai/topo-background"), { ssr: false }),
  "type-writer": dynamic(() => import("@/components/kokonut-ai/type-writer"), { ssr: false }),
  "undo-button": dynamic(() => import("@/components/kokonut-ai/undo-button"), { ssr: false }),
  "uptime-card": dynamic(() => import("@/components/kokonut-ai/uptime-card"), { ssr: false }),
  "v0-button": dynamic(() => import("@/components/kokonut-ai/v0-button"), { ssr: false }),
};

function BenchoGooFilter() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <filter id="liq-goo" x="-50%" y="-50%" width="200%" height="200%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation={7} result="smear" />
          <feColorMatrix
            in="smear"
            type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10"
          />
        </filter>
      </defs>
    </svg>
  );
}

export function KokonutAIPreview({
  slug,
  compact = false,
}: {
  slug: string;
  compact?: boolean;
}) {
  const Comp = registry[slug];
  const hostRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(!compact);

  useEffect(() => {
    if (!compact || visible) return;
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "280px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [compact, visible]);

  if (!Comp) return null;
  const isBencho = slug.startsWith("bencho-");

  if (compact) {
    return (
      <div
        ref={hostRef}
        className={`relative flex h-[240px] w-full items-center justify-center overflow-hidden bg-(--stage) p-4 ${
          isBencho ? "bencho-scope" : ""
        }`}
      >
        {isBencho && visible && <BenchoGooFilter />}
        {visible ? (
          <div className="pointer-events-none flex w-[480px] shrink-0 origin-center scale-[0.68] items-center justify-center">
            <Comp />
          </div>
        ) : (
          <div className="h-24 w-48 animate-pulse rounded-xl bg-(--muted)/60" aria-hidden="true" />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-(--stage) to-transparent"
        />
      </div>
    );
  }

  return (
    <div
      className={`flex min-h-[360px] w-full items-center justify-center overflow-x-auto rounded-2xl border border-(--border) bg-(--stage) p-6 sm:p-10 ${
        isBencho ? "bencho-scope" : ""
      }`}
    >
      {isBencho && <BenchoGooFilter />}
      <div className="flex w-full max-w-2xl items-center justify-center">
        <Comp />
      </div>
    </div>
  );
}
