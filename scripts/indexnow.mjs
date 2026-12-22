#!/usr/bin/env node
/**
 * Tells IndexNow (Bing, Yandex, Seznam, Naver and others) which pages of
 * shahriarahmed.net exist or changed, so they are crawled sooner.
 *
 *   npm run indexnow                      every URL in the live sitemap
 *   npm run indexnow -- --changed-days 2  only URLs whose lastmod is in the last 2 days
 *   npm run indexnow -- --dry-run         show what would be sent, send nothing
 *   --soft                                if the key file is not live yet, warn and exit 0
 *                                         (used by .github/workflows/indexnow.yml)
 *
 * The key is the name of the 32-character hex .txt file in public/, which
 * the site serves at https://www.shahriarahmed.net/<key>.txt. Keep that one
 * file as the only copy of the key. IndexNow checks the key file on the same
 * host as the pages, so HOST must be the one that answers without a redirect
 * (docs/seo-geo/HOST_SWITCH.md).
 *
 * Uses built-in Node only (Node 18 or later).
 */

import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const HOST = "www.shahriarahmed.net";
const ORIGIN = `https://${HOST}`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const soft = args.includes("--soft");
const daysArg = args.indexOf("--changed-days");
const changedDays = daysArg >= 0 ? Number(args[daysArg + 1]) : null;
if (changedDays !== null && !(changedDays > 0)) {
  console.error("--changed-days needs a number of days greater than 0");
  process.exit(1);
}

/* ── The key ────────────────────────────────────────────────────────── */

const publicDir = fileURLToPath(new URL("../public/", import.meta.url));
const keyFiles = readdirSync(publicDir).filter((name) => /^[0-9a-f]{32}\.txt$/.test(name));
if (keyFiles.length !== 1) {
  console.error(
    `Expected one <32 hex characters>.txt key file in public/, found ${keyFiles.length}.`,
  );
  process.exit(1);
}
const key = keyFiles[0].replace(/\.txt$/, "");
const keyLocation = `${ORIGIN}/${key}.txt`;

/* ── The live key file must answer 200 with the key ─────────────────── */

const keyResponse = await fetch(keyLocation, { redirect: "manual" });
const keyBody = keyResponse.status === 200 ? (await keyResponse.text()).trim() : "";
if (keyBody !== key) {
  console.error(
    `${keyLocation} answered ${keyResponse.status}${keyResponse.headers.get("location") ? ` (redirect to ${keyResponse.headers.get("location")})` : ""}, not 200 with the key.`,
  );
  console.error("Deploy the key file first, and check the host with: npm run check:host");
  if (soft) {
    console.log(`::warning::IndexNow skipped: the key file is not live on ${HOST} yet.`);
    process.exit(0);
  }
  if (!dryRun) process.exit(1);
}

/* ── URLs from the live sitemap ─────────────────────────────────────── */

const sitemap = await fetch(`${ORIGIN}/sitemap.xml`);
if (!sitemap.ok) {
  console.error(`${ORIGIN}/sitemap.xml answered ${sitemap.status}`);
  process.exit(1);
}
const xml = await sitemap.text();
const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => ({
  loc: match[1].match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim(),
  lastmod: match[1].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim(),
}));

const since =
  changedDays === null ? null : new Date(Date.now() - changedDays * 24 * 60 * 60 * 1000);
const urlList = entries
  .filter((entry) => entry.loc && new URL(entry.loc).host === HOST)
  .filter((entry) => !since || (entry.lastmod && new Date(entry.lastmod) >= since))
  .map((entry) => entry.loc);

if (!urlList.length) {
  console.log(
    since
      ? `No sitemap URL changed in the last ${changedDays} day(s). Nothing to send.`
      : "The sitemap has no URLs. Nothing to send.",
  );
  process.exit(0);
}

const payload = { host: HOST, key, keyLocation, urlList: urlList.slice(0, 10000) };
console.log(
  `${payload.urlList.length} URL(s):\n${payload.urlList.map((url) => `  ${url}`).join("\n")}`,
);

if (dryRun) {
  console.log("\nDry run: nothing sent.");
  process.exit(0);
}

/* ── Send ───────────────────────────────────────────────────────────── */

const response = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
});
const meaning = {
  200: "OK, the URLs were received",
  202: "Accepted, the key is still being checked",
  400: "Bad request",
  403: "Key not valid: the key file was not found or does not match",
  422: "The URLs do not belong to the host, or the key does not match",
  429: "Too many requests: try again later",
};
console.log(
  `\nIndexNow answered ${response.status}: ${meaning[response.status] ?? response.statusText}`,
);
if (response.status !== 200 && response.status !== 202) process.exit(1);
