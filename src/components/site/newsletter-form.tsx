"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function NewsletterForm({ source = "footer" }: { source?: string }) {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "already" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed, source, website }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        alreadySubscribed?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setErrorMessage(data.error || "Could not subscribe. Please try again.");
        return;
      }

      setEmail("");
      const already = Boolean(data.alreadySubscribed);
      trackEvent("newsletter_subscribe", { source, alreadySubscribed: already });
      setStatus(already ? "already" : "success");
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again.");
    }
  }

  return (
    <div className="mt-5 max-w-xs">
      <div className="text-[11px] font-semibold tracking-wider text-(--foreground) uppercase">
        Stay in the loop
      </div>
      <p className="mt-1 text-xs leading-5 text-(--muted-foreground)">
        Occasional notes when new motion components &amp; patterns drop. No spam.
      </p>

      {status === "success" || status === "already" ? (
        <div
          role="status"
          className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-300"
        >
          <Check className="h-3.5 w-3.5 shrink-0" />
          <span>
            {status === "already" ? "You're already on the list." : "Subscribed! We'll keep you posted."}
          </span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-2.5 flex items-center gap-1.5" noValidate>
          <label htmlFor="footer-newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="footer-newsletter-email"
            type="email"
            name="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === "error") {
                setStatus("idle");
                setErrorMessage("");
              }
            }}
            placeholder="you@company.com"
            disabled={status === "loading"}
            className="h-9 min-w-0 flex-1 rounded-lg border border-(--border) bg-(--card) px-3 text-xs text-(--foreground) placeholder:text-(--muted-foreground)/70 focus:border-(--foreground)/40 focus:outline-none disabled:opacity-60"
          />
          {/* Honeypot field for bots */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            aria-hidden="true"
            className="hidden"
          />
          <button
            type="submit"
            disabled={status === "loading" || !email.trim()}
            className="inline-flex h-9 shrink-0 items-center justify-center gap-1 rounded-lg bg-(--primary) px-3 text-xs font-medium text-(--primary-foreground) transition-colors hover:bg-(--primary-hover) disabled:cursor-not-allowed disabled:opacity-50"
          >
            {status === "loading" ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <>
                <span>Join</span>
                <ArrowRight className="h-3 w-3" />
              </>
            )}
          </button>
        </form>
      )}

      {status === "error" && errorMessage ? (
        <p role="alert" className="mt-1.5 text-[11px] text-red-600 dark:text-red-400">
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}
