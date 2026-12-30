#!/usr/bin/env node
/**
 * Link health checker for src/data/design-systems/catalog.json.
 * Run anytime: node scripts/check-design-systems.mjs
 */
import fs from "node:fs";
import path from "node:path";

const catalogPath = path.join(process.cwd(), "src", "data", "design-systems", "catalog.json");
const raw = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
const items = Array.isArray(raw) ? raw : raw.systems;

const urls = [];
for (const item of items) {
  if (item.website) urls.push({ id: item.id, name: item.name, kind: "website", url: item.website });
  if (item.figma) urls.push({ id: item.id, name: item.name, kind: "figma", url: item.figma });
}

async function checkOne(entry) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    let res = await fetch(entry.url, {
      method: "HEAD",
      redirect: "follow",
      signal: controller.signal,
      headers: { "User-Agent": "Mozilla/5.0 (compatible; ScrimUILinkCheck/1.0)" },
    });
    if (res.status === 405 || res.status === 403 || res.status === 400) {
      res = await fetch(entry.url, {
        method: "GET",
        redirect: "follow",
        signal: controller.signal,
        headers: { "User-Agent": "Mozilla/5.0 (compatible; ScrimUILinkCheck/1.0)" },
      });
    }
    return { ...entry, status: res.status, ok: res.status < 400 };
  } catch (err) {
    return {
      ...entry,
      status: 0,
      ok: false,
      error: err.name === "AbortError" ? "TIMEOUT" : (err.cause?.code || err.message),
    };
  } finally {
    clearTimeout(timer);
  }
}

const results = [];
const CONCURRENCY = 20;
for (let i = 0; i < urls.length; i += CONCURRENCY) {
  const batch = urls.slice(i, i + CONCURRENCY);
  results.push(...(await Promise.all(batch.map(checkOne))));
}

const ok = results.filter((r) => r.ok);
const dead = results.filter((r) => r.status === 404 || r.status === 410);
const err5xx = results.filter((r) => r.status >= 500);
const netErr = results.filter((r) => r.status === 0);

console.log(
  `Checked ${results.length} URLs across ${items.length} design systems: OK=${ok.length}, 404/410=${dead.length}, 5xx=${err5xx.length}, NetErr=${netErr.length}`,
);

for (const [label, list] of [
  ["404/410 Dead Links", dead],
  ["5xx Server Errors", err5xx],
  ["Network/SSL/Timeout", netErr],
]) {
  if (!list.length) continue;
  console.log(`\n=== ${label} ===`);
  for (const r of list) {
    console.log(`  [${r.status || r.error}] ${r.name} (${r.kind}): ${r.url}`);
  }
}
