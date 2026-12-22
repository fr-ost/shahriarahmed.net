# Content to confirm or add

Facts the site does not show yet, because they are not in the repo. The
site renders nothing for a missing fact. Fill in what you can, and leave
the rest. Each item says where the value goes.

## 1. Your name in Bangla

- **Suggestion:** শাহরিয়ার আহমেদ তুষার
- **Confirm the spelling**, then set `person.nameBn` in `data/portfolio.ts`.
- It is then added to the Person JSON-LD `alternateName` and to the
  "Also known as" line in `llms.txt` and `llms-full.txt`. Nothing else
  changes on the page.

## 2. Research profiles

Add each URL as `href` in `laterProfiles` in `data/portfolio.ts`. A profile
with a URL appears in the social links and in the Person `sameAs`. One
without a URL appears nowhere.

- [ ] ResearchGate profile URL
- [ ] BDResNET profile URL
- [ ] Academia.edu profile URL (only if the profile is yours; see the
      offsite checklist, item 6)

## 3. Missing role details

Each role on `/experience` shows its title, organization, dates, location
and links. These are the gaps. They live in `experience` and
`web3Experience` in `data/portfolio.ts`.

| Role                                    | Missing                                                                                                      |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Master’s Student                        | Start month and year (`period`). University website, if you want it linked (`organizationUrl`).              |
| Developer (Unique Labs & independent)   | Start year. Whether it should show as current (the /now page says you still maintain the extensions).        |
| Research Member, CBCRO                  | Website (`organizationUrl`). Location, or "Remote" (`location`).                                             |
| Conference Presenter, ICRAST            | Date, location, organiser's website. Oral talk or poster.                                                    |
| Joint IT Secretary, ASM Student Chapter | Dates. What "ASM" stands for in the chapter's name. One sentence on what the role involved. Website, if any. |
| Published Author                        | Nothing missing.                                                                                             |
| Developer, Signova (Web3)               | Dates.                                                                                                       |
| Co-Founder & COO (Web3)                 | Confirm "2019 to Present" is right for the Web3 work. The company was founded in 2019.                       |

## 4. Counts and dates to confirm

- **Partners:** 243, with 38 Tier 1, as of November 2026. These come from
  uniquelabs.org. Update `partnerStats` in `data/unique-labs.ts` when the
  company updates its list. Every sentence that mentions them reads the
  numbers from there.
- **Extensions:** the site counts them from `data/products.ts` (nine
  today). Add or remove a product there and every count follows.
- **GrowX's second screenshot** (`growx-2.webp`, also on uniquelabs.org)
  is from an older version: it shows the free pace as "Safe", about 150 a
  day. It is now "Slow", about 100 a day. The newer picture on growxapp.org
  has the right pace, but its button still says "Try free for 30 days" and
  the trial is 14 days. Send a new screenshot of that screen to replace it.
- **Unique PDF, "20 PDF tools":** from the product's own description.
  Confirm it is still 20.
- **Explainer date:** the explainer's `datePublished` stays 22 November
  2026, the day it went up on this site. The plan suggested 17 April 2026,
  but that is the paper's publication date, which the ScholarlyArticle
  node already carries. Change `explainerPublished` in
  `app/research/mcl-1-azo-hydrazone-paper/page.tsx` only if the explainer
  really went up on another day.
- **Obatoclax wording:** the explainer calls obatoclax "a preclinical
  drug". Obatoclax was tested in clinical trials. Check the paper's own
  wording and change the explainer if needed.
- **BCS bot:** its page now follows the bot's README (Bangladesh time, what
  it stores, its sources). Still open: whether to call it free, since no
  price is written anywhere. Please also read the Bangla text in
  `data/bcs-bot.ts` (`bcsBotBangla`): I wrote all of it except the first line.
- **BCS bot's source code:** the site does not link to it yet. Go through
  "Public or private" in the bot's README before adding the link.
- **Page dates:** every page now has an `updatedAt` in the data. Pages
  whose text changed in this task are dated 21 December 2026. The nine
  product pages keep 20 December 2026 (their last real content change);
  this task only added a links box to them. `/contact` keeps 6 November 2026. Change a page's `updatedAt` whenever its content changes.
- **Legal pages:** the UnfollowX Pro privacy policy had punctuation-only
  edits (dashes to colons). Its "Last updated" date was left as it was,
  because the policy itself did not change.

## 5. Personal projects

The five are in `data/personal-projects.ts`, with facts from their READMEs.

- [ ] They are called "personal projects" because they are on your GitHub
      and not on the Unique Labs website. Tell me if any of them belongs
      to Unique Labs.
- [ ] If Hisab or SolHunter runs somewhere other people can use it, send
      the address. The pages only link to the source code.
- [ ] None of the five repositories has a licence, so the site says
      "source code on GitHub", not "open source". Add a licence if you
      want to call them open source.

## 6. Carried over from earlier work

These were open before this task and are still open:

- [ ] Your exact title at Unique Labs ("Co-Founder & COO" is used everywhere).
- [ ] The spelling of XAICG.
- [ ] Your Chrome Web Store developer page URL.
- [ ] Whether you want a `/hire` page.
- [ ] Facts for product case studies (users, ratings, launch dates).
- [ ] The draft insight article from the earlier SEO work.

## 7. Drafts

Two blog drafts are in `docs/seo-geo/drafts/`. Fill in every
`[OWNER INPUT: …]`, add citations to the Mcl-1 draft, then publish as
described at the top of each file. See `CONTENT_PLAN.md`.
