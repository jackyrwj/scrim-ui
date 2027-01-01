"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, X } from "lucide-react";
import { SITE_EMAIL, SITE_X_URL } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

export function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(SITE_EMAIL);
      trackEvent("copy_email", { source: "footer" });
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE_EMAIL}`;
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={`Copy ${SITE_EMAIL}`}
      className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-(--foreground)"
    >
      {copied ? (
        <Check className="h-3 w-3 text-emerald-500" />
      ) : (
        <Mail className="h-3 w-3 opacity-70" />
      )}
      <span>{copied ? "Copied email!" : SITE_EMAIL}</span>
    </button>
  );
}

export function PartnerButton() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(SITE_EMAIL);
      trackEvent("copy_email", { source: "partner_dialog" });
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: select or open mailto
      window.location.href = `mailto:${SITE_EMAIL}?subject=Scrim%20UI%20Partnership`;
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          trackEvent("partner_open", { source: "footer" });
          setOpen(true);
        }}
        className="cursor-pointer text-(--muted-foreground)/85 underline decoration-(--border) underline-offset-4 transition-colors hover:text-(--foreground)"
      >
        Partner with us
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="partner-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-2xl border border-(--border) bg-(--card) p-6 text-left shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close dialog"
              className="absolute top-4 right-4 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-(--muted-foreground) transition-colors hover:bg-(--muted) hover:text-(--foreground)"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-[11px] font-semibold tracking-wider text-(--muted-foreground) uppercase">
              Friends &amp; Partnerships
            </p>
            <h3
              id="partner-dialog-title"
              className="mt-1 text-lg font-semibold tracking-tight text-(--foreground)"
            >
              Partner with Scrim UI
            </h3>
            <p className="mt-2 text-sm leading-6 text-(--muted-foreground)">
              Building a frontend, design, or AI developer tool? We keep our footer Friends bar
              selective (under 8 tools) and love swapping links or collaborating with indie makers.
            </p>

            {/* Copyable email box */}
            <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-(--border) bg-(--muted)/40 px-3.5 py-2.5">
              <div className="flex min-w-0 items-center gap-2 text-sm font-medium text-(--foreground)">
                <Mail className="h-4 w-4 shrink-0 text-(--muted-foreground)" />
                <span className="truncate">{SITE_EMAIL}</span>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-(--border) bg-(--card) px-2.5 py-1.5 text-xs font-medium text-(--foreground) transition-colors hover:bg-(--muted)"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <a
                href={`mailto:${SITE_EMAIL}?subject=Scrim%20UI%20Friend%20Link%20Exchange&body=Hi%20Scrim%20UI%20team%2C%0A%0AMy%20site%3A%20%0AWhat%20it%20does%3A%20`}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-(--primary) px-4 text-xs font-semibold text-(--primary-foreground) transition-colors hover:bg-(--primary-hover)"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Open Mail app</span>
              </a>
              <a
                href={SITE_X_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-(--border) bg-(--card) px-4 text-xs font-semibold text-(--foreground) transition-colors hover:bg-(--muted)"
              >
                <span>DM @scrimuidev</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
