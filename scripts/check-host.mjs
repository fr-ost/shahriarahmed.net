#!/usr/bin/env node
/**
 * Checks that the site is served from one host: the bare domain answers
 * 200, and www answers a permanent redirect to the same path on the bare
 * domain. Run it after the Vercel domain switch (docs/seo-geo/HOST_SWITCH.md):
 *
 *   npm run check:host
 */

const BARE = "https://shahriarahmed.net";
const WWW = "https://www.shahriarahmed.net";
const path = process.argv[2] || "/about";

const failures = [];

const www = await fetch(`${WWW}${path}`, { redirect: "manual" });
const location = www.headers.get("location");
console.log(`${WWW}${path} → ${www.status}${location ? ` location: ${location}` : ""}`);
if (www.status !== 308 && www.status !== 301) failures.push(`www answers ${www.status}, not 308`);
if (location !== `${BARE}${path}`)
  failures.push(`www redirects to ${location}, not ${BARE}${path}`);

const bare = await fetch(`${BARE}${path}`, { redirect: "manual" });
console.log(
  `${BARE}${path} → ${bare.status}${bare.headers.get("location") ? ` location: ${bare.headers.get("location")}` : ""}`,
);
if (bare.status !== 200) failures.push(`the bare domain answers ${bare.status}, not 200`);

if (failures.length) {
  console.error(`\nHost check failed:\n- ${failures.join("\n- ")}`);
  console.error("Follow docs/seo-geo/HOST_SWITCH.md, then run this again.");
  process.exit(1);
}
console.log("\nHost check passed: one host, https://shahriarahmed.net.");
