"use client";
// Public preview recreation. Generates local artwork, not a network AI request.
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Check, Copy, Download, RefreshCw } from "lucide-react";
import { useMotionPreference } from "@/hooks/use-motion-preference";
import { Action } from "./pro-public/primitives";
function artwork(variant: number) {
  const colors = [
    ["#ede4d4", "#c88562", "#d9c8af", "#c1a78c", "#927665", "#55493f"],
    ["#e5dfcd", "#c27a5d", "#c6bda6", "#a9aa92", "#6b7e72", "#394b49"],
    ["#e5e0e6", "#bc8c80", "#c6becb", "#a999b4", "#796b91", "#444154"],
    ["#e6ddc8", "#d49968", "#d7c5a6", "#b4a488", "#7e8064", "#4b5145"],
  ][variant];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><rect width="800" height="600" fill="${colors[0]}"/><circle cx="${520 + variant * 24}" cy="170" r="52" fill="${colors[1]}"/><path d="M0 320 Q70 270 160 320T330 320T510 320T680 320T850 320V600H0Z" fill="${colors[2]}"/><path d="M0 395 Q100 375 220 410T450 405T660 390T850 410V600H0Z" fill="${colors[3]}"/><path d="M0 470 Q90 430 170 475T350 465T540 460T720 480T850 460V600H0Z" fill="${colors[4]}"/><path d="M0 540 Q120 495 260 540T500 545T700 555T850 530V600H0Z" fill="${colors[5]}"/></svg>`;
}
const url = (v: number) =>
  "data:image/svg+xml;charset=utf-8," + encodeURIComponent(artwork(v));
export default function ImageGenerationCard() {
  const [variant, setVariant] = useState(0);
  const [prompt, setPrompt] = useState(
    "Layered hills beneath a warm evening sun.",
  );
  const [model, setModel] = useState("Flux 1.1 Pro");
  const [ratio, setRatio] = useState(0);
  const [step, setStep] = useState(24);
  const [notice, setNotice] = useState("");
  const [seed, setSeed] = useState(89702);
  const reduced = useMotionPreference();
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const generating = step < 24;
  useEffect(
    () => () => {
      if (timer.current) clearInterval(timer.current);
    },
    [],
  );
  useEffect(() => {
    if (!generating) return;
    let alive = true;
    const img = new Image();
    img.onload = () => {
      if (!alive) return;
      const ctx = canvas.current?.getContext("2d");
      if (!ctx) return;
      const small = document.createElement("canvas");
      small.width = Math.round(8 + step * 8);
      small.height = Math.round(small.width * 0.75);
      small.getContext("2d")?.drawImage(img, 0, 0, small.width, small.height);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(small, 0, 0, 800, 600);
    };
    img.src = url(variant);
    return () => {
      alive = false;
    };
  }, [step, variant, generating]);
  const generate = () => {
    if (generating) return;
    setNotice("");
    setStep(0);
    setSeed((v) => v + 137);
    if (reduced) {
      setVariant((v) => (v + 1) % 4);
      setStep(24);
      return;
    }
    let n = 0;
    timer.current = setInterval(() => {
      n++;
      setStep(n);
      if (n === 24) {
        if (timer.current) clearInterval(timer.current);
        timer.current = null;
        setVariant((v) => (v + 1) % 4);
      }
    }, 75);
  };
  const download = () => {
    const blob = new Blob([artwork(variant)], { type: "image/svg+xml" });
    const href = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = href;
    a.download = `landscape-${seed}.svg`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(href), 500);
  };
  return (
    <div className="w-full max-w-[400px] overflow-hidden rounded-2xl border border-neutral-200 bg-white p-2 font-sans text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-white">
      <div
        className="relative overflow-hidden rounded-xl bg-neutral-100 transition-[aspect-ratio]"
        style={{ aspectRatio: ["4/3", "1/1", "16/9"][ratio] }}
      >
        <img
          src={url(variant)}
          alt={`Generated landscape variation ${variant + 1}`}
          className="size-full object-cover"
        />
        {generating && (
          <canvas
            ref={canvas}
            width="800"
            height="600"
            className="absolute inset-0 size-full object-cover"
          />
        )}
        {generating && (
          <span className="absolute right-3 bottom-3 rounded-full bg-black/60 px-2 py-1 font-mono text-[10px] text-white">
            {step}/24 steps
          </span>
        )}
      </div>
      <div className="flex items-center gap-3 px-1 py-3 text-[10px] text-neutral-400">
        <span>1152 × 864 · Seed {seed}</span>
        <button
          aria-label="Copy image"
          className="ml-auto"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(artwork(variant));
              setNotice("SVG copied");
            } catch {
              setNotice("Use download to save the SVG");
            }
          }}
        >
          <Copy size={13} />
        </button>
        <button aria-label="Download image" onClick={download}>
          <Download size={13} />
        </button>
      </div>
      <div
        className="grid grid-cols-4 gap-2"
        role="group"
        aria-label="Variations"
      >
        {[0, 1, 2, 3].map((v) => (
          <motion.button
            key={v}
            aria-label={`Variation ${v + 1}`}
            aria-pressed={variant === v}
            disabled={generating}
            onClick={() => setVariant(v)}
            whileTap={reduced ? {} : { scale: 0.96 }}
            className={`overflow-hidden rounded-lg outline-offset-2 ${variant === v ? "outline outline-1 outline-neutral-800 dark:outline-white" : ""}`}
          >
            <img
              src={url(v)}
              alt=""
              className="aspect-square w-full object-cover"
            />
          </motion.button>
        ))}
      </div>
      <label className="sr-only" htmlFor="pro-image-prompt">
        Prompt
      </label>
      <textarea
        id="pro-image-prompt"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        className="mt-3 min-h-14 w-full resize-none border-neutral-100 border-t bg-transparent px-1 pt-3 text-xs leading-relaxed outline-none dark:border-neutral-800"
      />
      <div className="flex items-center gap-3 text-[10px] text-neutral-500">
        <select
          aria-label="Model"
          value={model}
          onChange={(e) => setModel(e.target.value)}
          className="max-w-28 bg-transparent"
        >
          {["Flux 1.1 Pro", "DALL·E", "Stable Diffusion"].map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
        <button
          aria-label="Change aspect ratio"
          onClick={() => setRatio((v) => (v + 1) % 3)}
        >
          {["▭ 4:3", "□ 1:1", "▱ 16:9"][ratio]}
        </button>
        <Action
          className="ml-auto rounded-lg"
          disabled={generating || !prompt.trim()}
          onClick={generate}
        >
          {generating ? <RefreshCw size={12} /> : null}
          {generating ? "Generating" : "Generate"}
        </Action>
      </div>
      {notice && (
        <p role="status" className="mt-2 px-1 text-[10px] text-neutral-500">
          <Check size={10} className="mr-1 inline" />
          {notice}
        </p>
      )}
    </div>
  );
}
