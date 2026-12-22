#!/usr/bin/env node
/**
 * Checks that the site is served from one host: www answers 200, and the
 * bare domain answers a permanent redirect to the same path on www. Run it
 * after any change to the domains in Vercel (docs/seo-geo/HOST_SWITCH.md):
 *
 *   npm run check:host
 */

const MAIN = "https://www.shahriarahmed.net";
const BARE = "https://shahriarahmed.net";
const path = process.argv[2] || "/about";

const failures = [];

const main = await fetch(`${MAIN}${path}`, { redirect: "manual" });
const mainLocation = main.headers.get("location");
console.log(`${MAIN}${path} → ${main.status}${mainLocation ? ` location: ${mainLocation}` : ""}`);
if (main.status !== 200) failures.push(`www answers ${main.status}, not 200`);

const canonical = (await main.text()).match(/<link rel="canonical" href="([^"]+)"/)?.[1];
console.log(`  canonical: ${canonical ?? "none"}`);
if (canonical !== `${MAIN}${path}`)
  failures.push(`the page names ${canonical ?? "no address"}, not ${MAIN}${path}`);

const bare = await fetch(`${BARE}${path}`, { redirect: "manual" });
const bareLocation = bare.headers.get("location");
console.log(`${BARE}${path} → ${bare.status}${bareLocation ? ` location: ${bareLocation}` : ""}`);
if (bare.status !== 308 && bare.status !== 301)
  failures.push(`the bare domain answers ${bare.status}, not 308`);
if (bareLocation !== `${MAIN}${path}`)
  failures.push(`the bare domain redirects to ${bareLocation}, not ${MAIN}${path}`);

if (failures.length) {
  console.error(`\nHost check failed:\n- ${failures.join("\n- ")}`);
  console.error("See docs/seo-geo/HOST_SWITCH.md, then run this again.");
  process.exit(1);
}
console.log(`\nHost check passed: one host, ${MAIN}.`);
