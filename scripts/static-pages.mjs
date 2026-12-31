#!/usr/bin/env node
/**
 * The second half of `npm run build`: takes the framework's scripts out of the
 * pages that have no use for them.
 *
 * Every page of this site is finished HTML. Links are plain links, and the few
 * things that respond to a click run on the small script in lib/site-script.ts.
 * Next.js still gives each page its runtime (about 180 KB to download) and a
 * second copy of the page as data, which a phone would fetch and run for
 * nothing.
 *
 * A page with a client component ("use client") needs both, so it keeps them
 * and is named in the build log. So does a page that does not look the way this
 * script expects, for example after a Next.js upgrade. Such a page works as any
 * Next.js page does, only slower: nothing here can break the build.
 *
 * Next.js writes the pages to .next/server/app. On Vercel they are also in
 * .next/output by the time `next build` ends, and that copy is the one Vercel
 * publishes, so both places are handled.
 */

import { existsSync } from "node:fs";
import { readFile, readdir, writeFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { runInNewContext } from "node:vm";

const BUILD = ".next";
const PAGES = [join(BUILD, "server/app"), join(BUILD, "output")];

/** Client parts of Next.js itself that a page with plain links can do without. */
const ROUTER =
  /\/node_modules\/next\/dist\/(?:esm\/)?(?:client\/components|lib\/(?:framework|metadata))\//;

const RUNTIME = /<script src="\/_next\/static\/[^"]+"[^>]*><\/script>/g;
const EARLY_RUNTIME =
  /<link rel="(?:preload|modulepreload)"[^>]*href="\/_next\/static\/[^"]+\.js[^"]*"[^>]*>/g;
const PAGE_DATA = /<script>(?:\(self\.__next_f=|self\.__next_f\.push\()[\s\S]*?<\/script>/g;

async function filesIn(folder, ending) {
  if (!existsSync(folder)) return [];
  const entries = await readdir(folder, { recursive: true, withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(ending))
    .map((entry) => join(entry.parentPath, entry.name));
}

/** The module numbers this build gave to the router's own client parts. */
async function routerModules() {
  const ids = new Set();
  for (const file of await filesIn(PAGES[0], "_client-reference-manifest.js")) {
    const context = {};
    runInNewContext(await readFile(file, "utf8"), context);
    for (const { clientModules } of Object.values(context.__RSC_MANIFEST ?? {}))
      for (const [path, { id }] of Object.entries(clientModules))
        if (ROUTER.test(path)) ids.add(String(id));
  }
  return ids;
}

/** Why a page has to keep its scripts, or nothing when it does not. */
function reasonToKeep(html, router) {
  const used = [...html.matchAll(/[0-9a-f]+:I\[(\d+),/g)].map((match) => match[1]);
  if (!used.length) return "its data has an unknown format";
  if (used.some((id) => !router.has(id))) return "it uses a client component";
  if (/<template id="|<div hidden id="S:/.test(html)) return "parts of it arrive later";
}

const router = await routerModules().catch(() => new Set());
const kept = new Map();
let done = 0;
let saved = 0;

for (const folder of PAGES) {
  for (const file of await filesIn(folder, ".html")) {
    const html = await readFile(file, "utf8");
    if (!html.includes("__next_f")) continue; // Not a Next.js page, or done already.

    let reason = reasonToKeep(html, router);
    const page = html.replace(RUNTIME, "").replace(EARLY_RUNTIME, "").replace(PAGE_DATA, "");
    if (!reason && (/__next_f|\/_next\/static\/[^"]+\.js/.test(page) || !page.endsWith("</html>")))
      reason = "it has framework code this script does not know";

    if (reason) {
      kept.set(relative(BUILD, file), reason);
      continue;
    }
    await writeFile(file, page);
    done += 1;
    saved += html.length - page.length;
  }
}

console.log(
  `\nFramework scripts removed from ${done} pages, with ${Math.round(saved / 1024)} KB of page data.`,
);
for (const [file, reason] of kept) console.log(`  Kept on ${file}: ${reason}.`);
