#!/usr/bin/env node
/**
 * SEO and GEO checks against a running copy of the site.
 *
 *   node scripts/seo-check.mjs http://localhost:3000
 *   node scripts/seo-check.mjs https://www.shahriarahmed.net
 *
 * Reads /sitemap.xml and checks every page in it, plus /robots.txt,
 * /llms.txt, /llms-full.txt and a made-up URL (which must be a 404).
 * Sitemap URLs are fetched on the given host, so a local build can be
 * checked before it goes live. Uses built-in Node APIs only.
 *
 * Exits with code 1 on a hard failure:
 * - a sitemap URL that does not answer 200 directly (a redirect counts)
 * - a missing or duplicate title
 * - a canonical that is missing or not CANONICAL_ORIGIN + the page path
 * - more than one H1
 * - JSON-LD that does not parse
 * - a noindex page in the sitemap
 * - an em dash (U+2014) or en dash (U+2013) in a title, description,
 *   JSON-LD string, main text or llms file. The published paper's title
 *   and abstract are exempt: they are quoted exactly as published.
 */

import { readFileSync } from "node:fs";

const CANONICAL_ORIGIN = (process.env.CANONICAL_ORIGIN || "https://www.shahriarahmed.net").replace(
  /\/$/,
  "",
);
const base = (process.argv[2] || "http://localhost:3000").replace(/\/+$/, "");
const DASHES = /[\u2013\u2014]/;

/* ── Exempt text: the published paper's title and abstract ────────────── */

/** Read from data/portfolio.ts so the exemption follows the data. */
function exemptStrings() {
  try {
    const source = readFileSync(new URL("../data/portfolio.ts", import.meta.url), "utf8");
    const block = source.slice(source.indexOf("export const publications"));
    const values = [];
    for (const key of ["title", "abstract"]) {
      const match = block.match(new RegExp(`\\n\\s+${key}:\\s*\\n?\\s*"((?:[^"\\\\]|\\\\.)*)"`));
      if (match) values.push(JSON.parse(`"${match[1]}"`));
    }
    // The page sets "10⁻³¹" as a real superscript, so there it reads "10 −31".
    const onPage = values.map((value) =>
      value
        .replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (power) => ` ${power.normalize("NFKC")} `)
        .replace(/\s+/g, " "),
    );
    return [...values, ...onPage].filter((value) => DASHES.test(value));
  } catch {
    return [];
  }
}
const exempt = exemptStrings();
const withoutExempt = (text) => exempt.reduce((out, value) => out.split(value).join(" "), text);

/* ── HTML helpers ─────────────────────────────────────────────────────── */

const entities = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
function decode(text) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&([a-z]+);/gi, (match, name) => entities[name.toLowerCase()] ?? match);
}

function attr(tag, name) {
  const match = tag.match(new RegExp(`\\s${name}="([^"]*)"`, "i"));
  return match ? decode(match[1]) : null;
}

function metaContent(html, key, value) {
  for (const tag of html.match(/<meta\b[^>]*>/gi) ?? []) {
    if ((attr(tag, key) ?? "").toLowerCase() === value) return attr(tag, "content");
  }
  return null;
}

function canonicalOf(html) {
  for (const tag of html.match(/<link\b[^>]*>/gi) ?? []) {
    if ((attr(tag, "rel") ?? "").toLowerCase() === "canonical") return attr(tag, "href");
  }
  return null;
}

function mainText(html) {
  const main = html.match(/<main\b[\s\S]*?<\/main>/i)?.[0] ?? html;
  return decode(
    main
      .replace(/<(script|style|noscript|template)\b[\s\S]*?<\/\1>/gi, " ")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim();
}

/** Every string value in a JSON-LD tree. */
function strings(node, out = []) {
  if (typeof node === "string") out.push(node);
  else if (Array.isArray(node)) node.forEach((item) => strings(item, out));
  else if (node && typeof node === "object") Object.values(node).forEach((v) => strings(v, out));
  return out;
}

function ldSummary(node, types, nodeIds) {
  if (Array.isArray(node)) return node.forEach((item) => ldSummary(item, types, nodeIds));
  if (!node || typeof node !== "object") return;
  if (node["@type"]) [node["@type"]].flat().forEach((type) => types.add(type));
  if (node["@id"] && node["@type"]) nodeIds.add(node["@id"]);
  Object.values(node).forEach((value) => ldSummary(value, types, nodeIds));
}

const FULL_DATE_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})$/;

/**
 * Dates Google wants as a full date and time with a time zone: those of pages
 * and articles. The paper (ScholarlyArticle) and the code repositories keep
 * the plain day their source gives.
 */
function badDates(node, out = []) {
  if (Array.isArray(node)) node.forEach((item) => badDates(item, out));
  else if (node && typeof node === "object") {
    const type = [node["@type"]].flat().join(" ");
    if (!/ScholarlyArticle|SoftwareSourceCode/.test(type)) {
      for (const key of ["datePublished", "dateModified"]) {
        if (key in node && !FULL_DATE_TIME.test(node[key]))
          out.push(`${type} ${key} "${node[key]}"`);
      }
    }
    Object.values(node).forEach((value) => badDates(value, out));
  }
  return out;
}

function dashSnippets(text) {
  const out = [];
  const re = /[\u2013\u2014]/g;
  let match;
  while ((match = re.exec(text)) && out.length < 3) {
    out.push(`…${text.slice(Math.max(0, match.index - 30), match.index + 30)}…`);
  }
  return out;
}

/* ── Fetching ─────────────────────────────────────────────────────────── */

async function get(url) {
  const first = await fetch(url, { redirect: "manual" });
  let final = first;
  let finalUrl = url;
  if (first.status >= 300 && first.status < 400) {
    final = await fetch(url, { redirect: "follow" });
    finalUrl = final.url;
  }
  return { status: first.status, finalStatus: final.status, finalUrl, body: await final.text() };
}

/** A sitemap URL, on the host being checked. */
const onBase = (url) => {
  const { pathname, search } = new URL(url);
  return `${base}${pathname}${search}`;
};

/* ── Checks ───────────────────────────────────────────────────────────── */

const failures = [];
const fail = (where, message) => failures.push(`${where}: ${message}`);
const titles = new Map();

async function checkPage(sitemapUrl) {
  const path = new URL(sitemapUrl).pathname;
  const res = await get(onBase(sitemapUrl));
  const html = res.body;
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? "").trim();
  const description = metaContent(html, "name", "description");
  const canonical = canonicalOf(html);
  const robots = metaContent(html, "name", "robots");
  const h1 = (html.match(/<h1\b/gi) ?? []).length;
  const text = mainText(html);
  const words = text ? text.split(" ").length : 0;

  const types = new Set();
  const nodeIds = new Set();
  const ldStrings = [];
  const ldDates = [];
  let ldBlocks = 0;
  let ldErrors = 0;
  for (const match of html.matchAll(
    /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi,
  )) {
    ldBlocks += 1;
    try {
      const data = JSON.parse(match[1]);
      ldSummary(data, types, nodeIds);
      strings(data, ldStrings);
      badDates(data, ldDates);
    } catch {
      ldErrors += 1;
    }
  }

  const lines = [
    `${path} [${res.status}]${res.status !== 200 ? ` → ${res.finalUrl} [${res.finalStatus}]` : ""}`,
  ];
  lines.push(`  title (${title.length}): ${title || "(missing)"}`);
  lines.push(`  description: ${description ? description.length : "(missing)"} characters`);
  lines.push(`  canonical: ${canonical ?? "(missing)"}   robots: ${robots ?? "(none)"}`);
  lines.push(`  H1: ${h1}   main words: ${words}`);
  lines.push(
    `  JSON-LD: ${ldBlocks} block(s), ${ldErrors ? `${ldErrors} FAIL to parse` : "parse ok"}; types: ${[...types].join(", ")}`,
  );
  lines.push(`  @ids: ${[...nodeIds].join(", ")}`);

  if (res.status !== 200) fail(path, `answers ${res.status}, not 200`);
  if (!title) fail(path, "missing title");
  else titles.set(title, [...(titles.get(title) ?? []), path]);
  const expected =
    path === "/" ? [CANONICAL_ORIGIN, `${CANONICAL_ORIGIN}/`] : [`${CANONICAL_ORIGIN}${path}`];
  if (!canonical) fail(path, "missing canonical");
  else if (!expected.includes(canonical))
    fail(path, `canonical ${canonical} is not ${expected[0]}`);
  if (h1 > 1) fail(path, `${h1} H1 elements`);
  if (ldErrors) fail(path, "JSON-LD does not parse");
  for (const date of ldDates) fail(path, `JSON-LD date without time and time zone: ${date}`);
  if (/noindex/i.test(robots ?? "")) fail(path, "noindex page in the sitemap");

  const fields = {
    title,
    description: description ?? "",
    "JSON-LD": withoutExempt(ldStrings.filter((s) => !exempt.includes(s)).join(" | ")),
    "main text": withoutExempt(text),
  };
  for (const [field, value] of Object.entries(fields)) {
    if (DASHES.test(value)) {
      fail(path, `dash in ${field}`);
      lines.push(`  DASH in ${field}: ${dashSnippets(value).join("  ")}`);
    }
    // A plain string that should have been a template literal leaks "${...}".
    if (value.includes("${")) fail(path, `unfilled \${...} placeholder in ${field}`);
  }
  console.log(lines.join("\n"));
}

async function checkText(path, { dashes = false } = {}) {
  const res = await get(`${base}${path}`);
  const type = res.status === 200 ? "" : ` → ${res.finalUrl} [${res.finalStatus}]`;
  console.log(`${path} [${res.status}]${type} ${res.body.length} bytes`);
  if (res.status !== 200) fail(path, `answers ${res.status}, not 200`);
  if (dashes) {
    const text = withoutExempt(res.body);
    if (DASHES.test(text)) {
      fail(path, "em or en dash in the text");
      console.log(`  DASH: ${dashSnippets(text).join("  ")}`);
    }
    if (text.includes("${")) fail(path, "unfilled ${...} placeholder in the text");
  }
}

async function main() {
  console.log(`SEO check of ${base} (canonical origin ${CANONICAL_ORIGIN})\n`);
  const sitemap = await get(`${base}/sitemap.xml`);
  if (sitemap.finalStatus !== 200) {
    console.error(`/sitemap.xml answered ${sitemap.finalStatus}`);
    process.exit(1);
  }
  const urls = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decode(m[1]));
  const pages = urls.filter((url) => !/\.(png|jpe?g|webp|gif|svg)$/i.test(url));
  const lastmods = [...sitemap.body.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]);
  console.log(`sitemap: ${pages.length} pages, ${lastmods.length} lastmod values`);
  const counts = lastmods.reduce(
    (map, value) => map.set(value, (map.get(value) ?? 0) + 1),
    new Map(),
  );
  const [mostCommon, times] = [...counts].sort((a, b) => b[1] - a[1])[0] ?? [];
  if (mostCommon) console.log(`  most common lastmod: ${mostCommon} (${times} pages)\n`);

  for (const url of pages) await checkPage(url);

  console.log("");
  await checkText("/robots.txt");
  await checkText("/llms.txt", { dashes: true });
  await checkText("/llms-full.txt", { dashes: true });

  const missing = await get(`${base}/this-page-does-not-exist-${Date.now()}`);
  const robots = metaContent(missing.body, "name", "robots");
  const title = decode(missing.body.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? "");
  console.log(`404 test [${missing.finalStatus}] robots: ${robots ?? "(none)"} title: ${title}`);
  if (missing.finalStatus !== 404) fail("404 test", `answers ${missing.finalStatus}, not 404`);
  if (!/noindex/i.test(robots ?? "")) fail("404 test", "not noindex");

  for (const [title, paths] of titles) {
    if (paths.length > 1) fail(paths.join(", "), `duplicate title "${title}"`);
  }

  console.log(`\nHard failures (${failures.length}):`);
  for (const line of failures) console.log(`- ${line}`);
  if (failures.length) process.exit(1);
  console.log("none");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
