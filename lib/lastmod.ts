import { dmcaUpdated, privacyUpdated } from "@/data/legal";
import { nowUpdated } from "@/data/now";
import { personalProjects } from "@/data/personal-projects";
import { pages, site } from "@/data/portfolio";
import { productDetails } from "@/data/product-details";
import { unfollowXPrivacyUpdated } from "@/data/unfollowx";

/**
 * When each page's content last changed (YYYY-MM-DD), for the sitemap's
 * `lastmod`, the pages' JSON-LD `dateModified` and the "Last updated" lines.
 *
 * The dates are written in the data, next to the content they describe:
 * `updatedAt` on each page in data/portfolio.ts (and `site.updatedAt` for
 * the homepage), `updatedAt` on each product in data/product-details.ts
 * and each project in data/personal-projects.ts,
 * and the dates the /now and legal pages already show. Change a page's
 * date when its content changes. Never use the build or deploy time:
 * search engines learn to ignore a date that moves on every deploy.
 */

const byHref = new Map<string, string>([
  ["/", site.updatedAt],
  ...Object.values(pages).flatMap((page): [string, string][] =>
    "updatedAt" in page && page.updatedAt ? [[page.href, page.updatedAt]] : [],
  ),
  [pages.now.href, nowUpdated.dateTime],
  [pages.privacy.href, privacyUpdated.dateTime],
  [pages.dmca.href, dmcaUpdated.dateTime],
  [pages.unfollowXPrivacy.href, unfollowXPrivacyUpdated.dateTime],
  ...Object.entries(productDetails).flatMap(([slug, detail]): [string, string][] =>
    detail.updatedAt ? [[`/projects/${slug}`, detail.updatedAt]] : [],
  ),
  ...personalProjects.flatMap(({ slug, detail }): [string, string][] =>
    detail.updatedAt ? [[`/projects/${slug}`, detail.updatedAt]] : [],
  ),
]);

/** When the page at `href` last changed, if its data says. */
export function pageUpdatedAt(href: string): string | undefined {
  return byHref.get(href);
}

/** "2026-12-21" → "21 December 2026". */
export function formatUpdated(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** The most recent date any page changed, for "last updated" on whole-site files. */
export function siteUpdatedAt(): string {
  return [...byHref.values()].sort().at(-1) ?? site.updatedAt;
}
