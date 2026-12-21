# SEO and GEO plan v2: repo map

Where each part of the SEO and GEO setup lives, recorded before any change
(Phase 0, 21 December 2026). Later phases extend these files. They do not
add a second system next to them.

| What                              | Where                                                                                                                                                                                                                                          | Notes                                                                                                                                                                                                       |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Site URL constant                 | `data/portfolio.ts` → `site.url`                                                                                                                                                                                                               | `https://shahriarahmed.net`, or `NEXT_PUBLIC_SITE_URL` if set. Every absolute URL is built from it.                                                                                                         |
| Owner facts (one source of truth) | `data/portfolio.ts` (person, socials, pages, about, experience, projects, publications), `data/unique-labs.ts` (company facts), `data/products.ts` and `data/product-details.ts` (extensions), `data/now.ts`, `data/legal.ts`, `data/posts.ts` | Pages, JSON-LD, the sitemap and the llms files read from these.                                                                                                                                             |
| Metadata and title template       | `app/layout.tsx` (root `metadata`, `title.template`, `metadataBase`, verification), `lib/metadata.ts` (`pageMetadata()` for each page), `lib/pages.ts` (`pageTitle()`)                                                                         | Pages with a `seoTitle` use it as an absolute title.                                                                                                                                                        |
| JSON-LD helpers                   | `lib/json-ld.ts` (`ids`, `personNode`, `organizationNode`, `websiteNode`, `buildHomeJsonLd`, `buildPageJsonLd`, `faqNode`, `productNode`, `articleNodes`), rendered by `components/seo/json-ld.tsx`                                            |                                                                                                                                                                                                             |
| Content dates                     | `lib/lastmod.ts` (dates from `git log`)                                                                                                                                                                                                        | Used for sitemap `lastmod` and JSON-LD `dateModified`. Most pages list `data/portfolio.ts` as a source, so one edit there moves 20 of 24 dates at once. Phase 3 replaces this with an `updatedAt` per page. |
| Sitemap                           | `app/sitemap.ts`                                                                                                                                                                                                                               |                                                                                                                                                                                                             |
| robots.txt                        | `app/robots.ts`                                                                                                                                                                                                                                | Allows all crawlers and names the AI crawlers.                                                                                                                                                              |
| llms files                        | `app/llms.txt/route.ts`, `app/llms-full.txt/route.ts`, built by `lib/llms.ts`                                                                                                                                                                  | Static at build time.                                                                                                                                                                                       |
| OG and Twitter images             | `app/opengraph-image.tsx`, `app/twitter-image.tsx`, `lib/og.tsx`, `lib/social-image.ts` (alt text)                                                                                                                                             |                                                                                                                                                                                                             |
| 404 page                          | `app/not-found.tsx`                                                                                                                                                                                                                            | No metadata of its own: it shows the homepage title.                                                                                                                                                        |
| Blog (notes) system               | `data/posts.ts`, `app/blog/page.tsx`, `app/blog/[slug]/page.tsx`, `app/blog/rss.xml/route.ts`                                                                                                                                                  | Hidden (404) until the first post exists. Phase 7 extends this system instead of adding /notes.                                                                                                             |
| Counts on "Keep exploring" cards  | `components/sections/explore.tsx`                                                                                                                                                                                                              | "03 projects" counts project groups, not projects.                                                                                                                                                          |
| CV page and PDF                   | `app/cv/page.tsx`, `scripts/cv-pdf.mjs`, `public/Shahriar-Ahmed-CV.pdf`                                                                                                                                                                        |                                                                                                                                                                                                             |

## Redirects between www and the bare domain

Searched `next.config.ts`, `vercel.json` and the repo for a middleware or
proxy file:

- `next.config.ts` has one redirect only: `/projects/x-mass-unfollow` to
  `https://www.unfollowx.com/`. Nothing about www.
- `vercel.json` sets the framework and build command only. No redirects.
- There is no `middleware.ts` or `proxy.ts`.

So the redirect from `https://shahriarahmed.net` to
`https://www.shahriarahmed.net` (a 308, confirmed with curl on 21 December 2026) comes from the Vercel Domains setting, not from code. The fix is in
`HOST_SWITCH.md`.

## Baselines

- `baseline.txt`: `scripts/seo-check.mjs` against the local production
  build of commit 4918205.
- `baseline-live.txt`: the same script against https://shahriarahmed.net.
  Every page answers 308 and ends on www.
