# SEO and GEO fix plan v2: report

Branch `seo-geo-v2`, made from `4918205`. One commit per phase. Nothing
was pushed or deployed, and no DNS, Vercel setting or environment
variable was changed.

## Commits

| Commit    | Phase | Message                                                          |
| --------- | ----- | ---------------------------------------------------------------- |
| `6a22e80` | 0     | seo: baseline map and seo-check script                           |
| `2ac05a3` | 1, 2  | seo: one host, entity graph and name                             |
| `49bc243` | 3     | seo: real content dates                                          |
| `f0a65e9` | 4     | seo: titles and copy without dashes, 404 title, counts from data |
| `2f81b80` | 5     | content: deeper experience and bot pages                         |
| `25f31e6` | 6     | seo: IndexNow and verification                                   |
| `1a556c8` | 3, 5  | seo: final page dates and CV                                     |
| `9612f3e` | 7     | content: notes hub with drafts                                   |
| (this)    | 8     | docs: owner docs and report                                      |

## Results

`npm run seo:check` against a local production build:

|                     | Before (`baseline.txt`)     | After (`final.txt`)                                       |
| ------------------- | --------------------------- | --------------------------------------------------------- |
| Hard failures       | 72 (all dashes)             | 0                                                         |
| 404 page title      | The homepage title          | Page not found \| Shahriar Ahmed                          |
| Most common lastmod | One commit time on 20 pages | Real dates: 11 pages 21 Dec, 9 pages 20 Dec, others older |
| Titles              | " — " separator             | " \| " separator, all 60 characters or fewer              |
| Descriptions        | 140 to 160 characters       | 120 to 160 characters                                     |

Also checked: TypeScript, ESLint and Prettier pass; the build passes; a
visual pass over all 24 pages at 390 and 1440 pixels, light and dark, found
no overflow, console errors or broken internal links. The CV PDF is
regenerated and still two pages.

The live site (`baseline-live.txt`) still fails because every bare-domain
URL answers 308 to www. That clears after the host switch.

## What changed

**Phase 1, one host.** `site.url` is fixed to `https://shahriarahmed.net`
(the env override is gone). There was no www redirect in code to remove.
`HOST_SWITCH.md` has the four Vercel and Search Console steps, and
`npm run check:host` tests the result.

**Phase 2, entity and name.** The Person node has `alternateName`
"Shahriar Ahmed Tushar" (plus the Bangla name once you set it), the
disambiguation sentence, a Scholar link without `hl`, and empty slots for
ResearchGate, BDResNET and Academia.edu. Unique Labs uses
`https://www.uniquelabs.org/#organization`: full on `/unique-labs`,
compact elsewhere. The WebSite node has both alternate names. New
homepage and `/about` titles, the homepage About text starts "I am
Shahriar Ahmed Tushar", and `/` and `/about` have `primaryImageOfPage`.

**Phase 3, real dates.** Every page has an `updatedAt` in the data. The
sitemap `lastmod`, JSON-LD `dateModified` and a visible "Last updated"
line all read it. No dates come from git or the build any more.

**Phase 4, copy.** " | " title separator; no em or en dashes in copy,
metadata, alt text, aria labels, JSON-LD or the llms files (the paper's
own title and abstract excepted); ranges read "2021 to 2026"; a 404 title;
extension and partner counts and the Projects card ("09 extensions · 01
bot") come from the data.

**Phase 5, depth.** Each role on `/experience` and `/experience/web3` has
its title, a linked organization where one is known, dates, location
where known, two to four sentences and related links, newest first. The
BCS bot page has What is, What you get, How to start, Who it is for,
Privacy and a four-question FAQ with FAQPage markup. Product and bot
pages link to Unique Labs, the experience page and all projects.

**Phase 6, discovery.** IndexNow key file, `npm run indexnow`, and a
workflow that runs after each Vercel production deploy. Verification tags
from `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` (this already
existed). `robots.txt` unchanged. The llms files carry the disambiguation
sentence, "Also known as" and each page's real date.

**Phase 7, drafts.** Two drafts and eight topic ideas. See
`CONTENT_PLAN.md`.

**Phase 8, owner docs.** `CONTENT_TODO.md`, `OFFSITE_CHECKLIST.md` and this
report.

## Decisions to know about

Where the plan was unclear, I chose the safest option:

1. **Not pushed.** The plan says not to push. Earlier you asked to push
   to main every time, so I am asking before I push.
2. **No new notes section.** Phase 7 uses the blog that already exists
   (ground rule 2). The drafts stay in `docs/seo-geo/drafts/` rather than
   in `data/posts.ts`, so nothing is published and no draft text ships in
   the site's code.
3. **Draft title.** "How I built nine Chrome extensions for X growth"
   became "...for X growth and everyday work", because four of the nine
   are not for X.
4. **Explainer date.** Its `datePublished` stays 22 November 2026, the day
   it went up. 17 April 2026 is the paper's date, which the
   ScholarlyArticle already carries.
5. **Page dates.** Pages with real text changes are dated today. The
   product pages only gained a links box, so they keep 20 December 2026,
   their last content change. `/contact` keeps 6 November 2026. The
   privacy policies keep their own dates: punctuation edits do not change
   a policy.
6. **ASM in JSON-LD.** The former ASM role has no end date, so it is left
   out of `memberOf` rather than shown as current. It still appears on
   the page.
7. **Unique Labs role title.** The experience entry now reads "Co-Founder
   & COO" (from `person.jobTitle`), matching the rest of the site, where
   it said "Co-Founder".
8. **Organization links.** Only Unique Labs has a website in the repo, so
   only it is linked. The others are listed in `CONTENT_TODO.md`.
9. **Bot privacy.** The repo says nothing about what the bot stores, so
   the Privacy section only says that Telegram's policy applies and that
   the site's policy covers the website.
10. **CV length.** The longer experience text pushed the CV to three
    pages, so each entry now has a short `description` (the CV prints it)
    and optional `details` (the experience pages add them).
11. **IndexNow in CI.** The workflow sends only pages changed in the last
    two days, and skips with a warning until the bare domain serves the
    key file. `npm run indexnow` by hand sends every URL.
12. **Experience heading separator.** The accent em dash between role
    and organization is now an accent middle dot, so the design stays the
    same.
13. **A bug the new check caught.** `seo-check` now fails on an unfilled
    `${...}`. It found one in a Unique Labs FAQ answer, which is fixed.
14. **The plan was cut off** in OFFSITE item 12 ("claim it wit"). That
    item is completed with Google's standard claim process.

## What you do next

1. Decide whether I push `seo-geo-v2` (see below).
2. After it is live: `HOST_SWITCH.md`, then `OFFSITE_CHECKLIST.md` in order.
3. Fill in what you can from `CONTENT_TODO.md`, starting with the Bangla
   name and the research profile URLs.
4. Fill in the two drafts when you have time.

## Files

- `docs/seo-geo/PLAN.md`: map of the repo and baseline notes
- `docs/seo-geo/baseline.txt`, `baseline-live.txt`, `final.txt`: check output
- `docs/seo-geo/HOST_SWITCH.md`: the domain switch
- `docs/seo-geo/OFFSITE_CHECKLIST.md`: everything outside the repo
- `docs/seo-geo/CONTENT_TODO.md`: facts to confirm or add
- `docs/seo-geo/CONTENT_PLAN.md` and `drafts/`: posts
- `scripts/seo-check.mjs`, `scripts/check-host.mjs`, `scripts/indexnow.mjs`
- `.github/workflows/indexnow.yml`

## Update, 22 December 2026: every work on the site

Asked for: "do maximum seo and geo", and all works added.

**Added**

- `/works`: all 25 works in one list, with ItemList markup.
- Pages for five personal projects: Hisab, SolHunter, TG Cleaner, SF
  Scrapper and PDF Converter Bot, with covers, screenshots made from
  invented data, FAQs, and SoftwareApplication and SoftwareSourceCode markup.
- The BCS bot page rewritten from the bot's README, with a section in Bangla.
- The SSRN preprint of the paper, a research FAQ, and the Semantic Scholar
  and OpenAlex author pages in the Person markup.
- Links to the public source code of Signova and four websites.

**Corrected**

- GrowX: the trial is 14 days, and the free plan has the Slow pace.
- Rowlio: linked to its Chrome Web Store listing.

**Search check** (not on Google itself): the site did not come up for
"Shahriar Ahmed" or "Shahriar Ahmed Tushar". Nobody else in the results
uses the full name, so that one is realistic. The short name is shared
with a cricketer and many others.

**One address.** The site's address is now `https://www.shahriarahmed.net`
in the code, which is the address Vercel serves. Until then every page named
the bare domain, and the bare domain redirects to www. This replaces the
choice in Phase 1 above and step 2 of "What you do next": no Vercel change is
needed. See `HOST_SWITCH.md`.
