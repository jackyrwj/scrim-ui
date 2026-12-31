import { databaseConfigured, getSql } from "./db.server";

if (typeof window !== "undefined") {
  throw new Error("lib/newsletter.server.ts was imported into client code.");
}

let tableEnsured = false;

async function ensureNewsletterTable(): Promise<void> {
  if (tableEnsured) return;
  const sql = getSql();
  await sql`
    CREATE TABLE IF NOT EXISTS newsletter_subscribers (
      id BIGSERIAL PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      source TEXT NOT NULL DEFAULT 'footer',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  tableEnsured = true;
}

async function syncWithResend(email: string, isNew: boolean): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return;

  const audienceId = process.env.RESEND_AUDIENCE_ID?.trim();
  if (audienceId) {
    try {
      await fetch(`https://api.resend.com/audiences/${encodeURIComponent(audienceId)}/contacts`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, unsubscribed: false }),
      });
    } catch (error) {
      console.error("[newsletter] Resend audience sync failed:", error);
    }
  }

  if (!isNew) return;

  const from = process.env.RESEND_FROM_EMAIL?.trim() || "Scrim UI <hello@scrimui.dev>";
  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [email],
        reply_to: "hello@scrimui.dev",
        subject: "Welcome to Scrim UI",
        text: [
          "Thanks for subscribing to Scrim UI.",
          "",
          "You'll get occasional updates when we ship new motion/AI React components, interactive patterns, and Chart Studio releases.",
          "",
          "Explore the library: https://scrimui.dev/components",
          "Questions or feedback? Just reply to this email or reach us at hello@scrimui.dev.",
        ].join("\n"),
      }),
    });
  } catch (error) {
    console.error("[newsletter] Resend welcome email failed:", error);
  }
}

export type SubscribeResult = {
  alreadySubscribed: boolean;
  stored: boolean;
};

export async function subscribeNewsletter(
  rawEmail: string,
  source = "footer",
): Promise<SubscribeResult> {
  const email = rawEmail.trim().toLowerCase();
  const safeSource = source.trim().slice(0, 64) || "footer";

  let alreadySubscribed = false;
  let stored = false;

  if (databaseConfigured()) {
    await ensureNewsletterTable();
    const sql = getSql();
    const rows = (await sql`
      INSERT INTO newsletter_subscribers (email, source)
      VALUES (${email}, ${safeSource})
      ON CONFLICT (email) DO UPDATE
        SET updated_at = NOW()
      RETURNING (xmax <> 0) AS already_subscribed
    `) as Array<{ already_subscribed: boolean }>;
    alreadySubscribed = Boolean(rows[0]?.already_subscribed);
    stored = true;
  }

  await syncWithResend(email, !alreadySubscribed);

  return { alreadySubscribed, stored };
}
