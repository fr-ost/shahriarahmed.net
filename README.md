<div align="center">

<img width="100%" alt="shahriarahmed.net — personal website of Shahriar Ahmed, Co-Founder of Unique Labs" src="https://capsule-render.vercel.app/api?type=waving&amp;color=0:6C2BD9,50:FF2E93,100:FFB703&amp;height=210&amp;section=header&amp;text=shahriarahmed.net&amp;fontSize=46&amp;fontColor=ffffff&amp;fontAlignY=30&amp;animation=fadeIn&amp;desc=Researcher%20%C2%B7%20Co-Founder%20of%20Unique%20Labs&amp;descAlignY=62&amp;descAlign=50&amp;descSize=18"/>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://readme-typing-svg.demolab.com?font=Fira+Code&amp;weight=600&amp;size=22&amp;duration=3600&amp;pause=700&amp;color=FFB703&amp;center=true&amp;vCenter=true&amp;width=820&amp;height=48&amp;lines=Personal+website+of+Shahriar+Ahmed;Biochemistry+%26+Molecular+Biology;University+of+Rajshahi;Co-Founder+%26+COO%2C+Unique+Labs;Next.js+%C2%B7+TypeScript+%C2%B7+Tailwind+CSS" />
  <source media="(prefers-color-scheme: light)" srcset="https://readme-typing-svg.demolab.com?font=Fira+Code&amp;weight=600&amp;size=22&amp;duration=3600&amp;pause=700&amp;color=6C2BD9&amp;center=true&amp;vCenter=true&amp;width=820&amp;height=48&amp;lines=Personal+website+of+Shahriar+Ahmed;Biochemistry+%26+Molecular+Biology;University+of+Rajshahi;Co-Founder+%26+COO%2C+Unique+Labs;Next.js+%C2%B7+TypeScript+%C2%B7+Tailwind+CSS" />
  <img width="820" alt="Personal website of Shahriar Ahmed. Biochemistry and Molecular Biology at the University of Rajshahi. Co-Founder and COO of Unique Labs. Built with Next.js, TypeScript, and Tailwind CSS." src="https://readme-typing-svg.demolab.com?font=Fira+Code&amp;weight=600&amp;size=22&amp;duration=3600&amp;pause=700&amp;color=6C2BD9&amp;center=true&amp;vCenter=true&amp;width=820&amp;height=48&amp;lines=Personal+website+of+Shahriar+Ahmed;Biochemistry+%26+Molecular+Biology;University+of+Rajshahi;Co-Founder+%26+COO%2C+Unique+Labs;Next.js+%C2%B7+TypeScript+%C2%B7+Tailwind+CSS" />
</picture>

_A fully static personal site for research, Unique Labs, projects, and a printable CV._

<br/>

<a href="https://www.shahriarahmed.net"><img alt="Live site: shahriarahmed.net" src="https://img.shields.io/badge/shahriarahmed.net-6C2BD9?style=for-the-badge"/></a>
<a href="https://www.uniquelabs.org"><img alt="Unique Labs" src="https://img.shields.io/badge/Unique_Labs-FF2E93?style=for-the-badge"/></a>
<a href="https://github.com/fr-ost"><img alt="GitHub: fr-ost" src="https://img.shields.io/badge/fr--ost-B45309?style=for-the-badge&amp;logo=github&amp;logoColor=white"/></a>

<br/>

<img alt="Next.js 16" src="https://img.shields.io/badge/Next.js_16-6C2BD9?style=for-the-badge&amp;logo=nextdotjs&amp;logoColor=white"/>
<img alt="React 19" src="https://img.shields.io/badge/React_19-087EA4?style=for-the-badge&amp;logo=react&amp;logoColor=white"/>
<img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"/>
<img alt="Tailwind CSS v4" src="https://img.shields.io/badge/Tailwind_CSS_v4-0E7490?style=for-the-badge&amp;logo=tailwindcss&amp;logoColor=white"/>
<img alt="Node.js 20.9 or newer" src="https://img.shields.io/badge/Node.js_20.9+-339933?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"/>
<img alt="Deployed with Vercel" src="https://img.shields.io/badge/Vercel-FF2E93?style=for-the-badge&amp;logo=vercel&amp;logoColor=white"/>
<img alt="Fully static site" src="https://img.shields.io/badge/Fully_static-B45309?style=for-the-badge"/>

</div>

## ✨ Overview

Personal website of **Shahriar Ahmed**, Co-Founder & COO of [Unique Labs](https://www.uniquelabs.org) and Biochemistry & Molecular Biology researcher at the University of Rajshahi. It is live at [shahriarahmed.net](https://www.shahriarahmed.net).

Built with Next.js (App Router), TypeScript and Tailwind CSS v4. The site is fully static: every route is prerendered at build time. Text, links, and facts live in data files. Components only render what is there.

The SEO plan — host set-up, structured data, content calendar, backlinks, measurement, and a 90-day roadmap — is in **[`docs/SEO.md`](docs/SEO.md)**. Most of that on-site work is already in this repository. The file marks what is done and what is still an action in Vercel, Search Console, or elsewhere.

## 🚀 Features

- **Homepage tour.** A large name and portrait, an About statement with key facts, the latest paper with a drawing of its compound, Unique Labs and its Chrome extensions, personal projects, the newest articles, and a contact panel. Each part links to its page.
- **Content that stays honest.** Any field set to `null` (or an empty array) is treated as "not provided yet" and is not shown. There are no "Coming soon" placeholders. Replace the `null` with real content and it appears. Only add verified information.
- **Light and dark.** The theme follows the visitor's system setting until they choose one. The choice is remembered. An inline script applies it before first paint, so there is no flash.
- **Fast on any phone.** Pages are finished HTML with their styles inside, two small font files and one script of about 1 KB. Nothing waits for JavaScript, nothing loops, and pages are prepared before a link is clicked. [Design](#-design) explains the rules that keep it so.
- **Search-ready pages.** Each page has its own title, description, and canonical URL, plus JSON-LD, a sitemap, `robots.txt`, `/llms.txt`, and build-time Open Graph and Twitter images.
- **A CV and a blog that switch themselves on.** `/cv` prints on A4. "Download CV" appears when `public/Shahriar-Ahmed-CV.pdf` exists. The blog, its footer link, the sitemap entry, `llms.txt`, and `/blog/rss.xml` appear with the first post. Until then, `/blog` and its feed return 404.
- **UnfollowX Pro.** The old product page redirects permanently to [www.unfollowx.com](https://www.unfollowx.com/). The privacy policy stays on this site, at the address the Chrome Web Store listing may use.

## 🧰 Tech stack

| Piece     | In this repo                                                                          |
| --------- | ------------------------------------------------------------------------------------- |
| Framework | Next.js 16, App Router, React 19                                                      |
| Language  | TypeScript                                                                            |
| Styling   | Tailwind CSS v4, design tokens in `styles/globals.css`                                |
| Icons     | Drawn in `components/icons`; brand icons from [Simple Icons](https://simpleicons.org) |
| Runtime   | Node.js 20.9 or newer                                                                 |
| Host      | Vercel (`vercel.json` pins the framework, build, and output)                          |
| Fonts     | [Anek Latin](https://github.com/EkType/Anek) through `next/font`, 38 KB in two files  |

There is no icon or animation library and no client component. Pictures are sized and compressed beforehand and served as they are (`images.unoptimized` in `next.config.ts`), so an image-optimisation quota cannot take them down.

## 🏁 Getting started

Requires **Node.js 20.9** or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script               | What it does                                                                                                                                  |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`        | Next.js dev server at `http://localhost:3000`                                                                                                 |
| `npm run lint`       | ESLint                                                                                                                                        |
| `npm run typecheck`  | TypeScript (`next typegen` and `tsc --noEmit`)                                                                                                |
| `npm run build`      | Production build. It also type-checks, then takes the framework's scripts out of the pages that do not need them (`scripts/static-pages.mjs`) |
| `npm run start`      | Serve the production build                                                                                                                    |
| `npm run icons`      | Regenerate the favicon and app icons from `scripts/generate-icons.mjs`                                                                        |
| `npm run images`     | Make the smaller, modern copies of the portrait and product covers, and the share image's picture (see [Images](#images))                     |
| `npm run cv:pdf`     | Print `/cv` to `public/Shahriar-Ahmed-CV.pdf` (see [The CV](#the-cv))                                                                         |
| `npm run seo:check`  | Check titles, canonicals, JSON-LD, dashes and llms files of a running build, e.g. `npm run seo:check http://localhost:3000`                   |
| `npm run check:host` | Check that www answers and the bare domain redirects to it (see `docs/seo-geo/HOST_SWITCH.md`)                                                |
| `npm run indexnow`   | Send the live sitemap's URLs to IndexNow; `-- --changed-days 2` sends only recent changes, `-- --dry-run` sends nothing                       |

No environment variables are required to build or run the site.

<a id="configuration"></a>

## ⚙️ Configuration

Set these in the host (Vercel → Project → Settings → Environment Variables), then redeploy. Names only — never commit values. `.env*` is gitignored.

| Variable                   | Required | What it does                                                                                                |
| -------------------------- | -------- | ----------------------------------------------------------------------------------------------------------- |
| `GOOGLE_SITE_VERIFICATION` | No       | The code from Google Search Console's "HTML tag" method. Adds that `<meta>` verification tag to every page. |
| `BING_SITE_VERIFICATION`   | No       | The code from Bing Webmaster Tools. Adds that `<meta>` verification tag to every page.                      |
| `CV_URL`                   | No       | Base URL for `npm run cv:pdf` only. Default is `http://localhost:3000`. The first argument overrides it.    |

## ✏️ Editing content

All text, links, and facts live in **[`data/portfolio.ts`](data/portfolio.ts)**, apart from the Privacy Policy and DMCA text, which is in **[`data/legal.ts`](data/legal.ts)**, and UnfollowX Pro and its privacy policy, which are in **[`data/unfollowx.ts`](data/unfollowx.ts)**. Components only render what is there, so you rarely need to touch anything else.

| What                                                          | Where in `data/portfolio.ts`                              |
| ------------------------------------------------------------- | --------------------------------------------------------- |
| Name, title, email                                            | `person` (`fullName` is used for search engines)          |
| Social links                                                  | `socials`, `socialGroups`                                 |
| Hero text and buttons                                         | `hero`                                                    |
| About text, highlights, FAQ                                   | `about`                                                   |
| Unique Labs                                                   | `uniqueLabs` (mission, services, products, website, …)    |
| Research placeholder                                          | `currentResearch` (shown until the research is published) |
| Publications                                                  | `publications` (add new papers to the top of the list)    |
| Achievements                                                  | `achievements` (the page appears once the list has items) |
| Projects                                                      | `projects` (apps, links, key facts), `archivedProjects`   |
| Experience, education                                         | `experience`, `education`                                 |
| Web3 experience                                               | `web3Experience`                                          |
| Skills                                                        | `skillGroups`                                             |
| Navigation                                                    | `navigation`, `navigationCta` (the Contact button)        |
| Homepage section headings                                     | `sections`                                                |
| Page headings, summaries                                      | `pages` (plus `seoTitle`, `seoDescription` for search)    |
| SEO title, description                                        | `site`                                                    |
| Extra copy on `/research`, `/unique-labs`, `/experience/web3` | `researchIntro`, `uniqueLabsStory`, `web3Intro`           |

Other content files:

| File                                                     | What it holds                                                                                  |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| [`data/unique-labs.ts`](data/unique-labs.ts)             | Unique Labs services, journey, partners, leadership and FAQ, from www.uniquelabs.org           |
| [`data/product-details.ts`](data/product-details.ts)     | Product page copy: summaries, descriptions, features, FAQs, covers, screenshots                |
| [`data/products.ts`](data/products.ts)                   | Unique Labs Chrome extensions (names, taglines, store links, websites)                         |
| [`data/personal-projects.ts`](data/personal-projects.ts) | My own projects on GitHub (Hisab, SolHunter, …) and the text of their pages                    |
| [`data/bcs-bot.ts`](data/bcs-bot.ts)                     | The text of the BCS Telegram bot's page, from the bot's README                                 |
| [`data/works.ts`](data/works.ts)                         | `/works`, the list of every work. Built from the other files; only `websites` is written there |
| [`data/now.ts`](data/now.ts)                             | The `/now` page. Update `nowUpdated` when you edit it.                                         |
| [`data/posts.ts`](data/posts.ts)                         | Blog posts. The file explains the format.                                                      |
| [`data/legal.ts`](data/legal.ts)                         | Privacy Policy and DMCA. Update that policy's date when you edit it.                           |
| [`data/unfollowx.ts`](data/unfollowx.ts)                 | UnfollowX Pro and `unfollowXPrivacy`                                                           |

### Pages

The navigation and footer link to every page. About, Contact, Privacy Policy, and DMCA sit together in the footer.

| Page                    | Route                                                           | Content                                             |
| ----------------------- | --------------------------------------------------------------- | --------------------------------------------------- |
| About                   | `/about`                                                        | `about`, `education`, `publications`, `skillGroups` |
| Contact                 | `/contact`                                                      | `socials`, `contact` (including `topics`)           |
| Unique Labs             | `/unique-labs`                                                  | `uniqueLabs`                                        |
| Research                | `/research`                                                     | `currentResearch` and `publications`                |
| Projects                | `/projects`                                                     | `projects`                                          |
| All works               | `/works`                                                        | `data/works.ts`                                     |
| Product pages (9)       | `/projects/{slug}`                                              | `data/products.ts`, `data/product-details.ts`       |
| Personal projects (5)   | `/projects/{slug}`                                              | `data/personal-projects.ts`                         |
| BCS Telegram bot        | `/projects/bcs-newspaper-brief`                                 | `data/bcs-bot.ts`, `pages.bcsBot`                   |
| Paper explainer         | `/research/mcl-1-azo-hydrazone-paper`                           | `publications`, text in the page file               |
| CV                      | `/cv` (and the PDF)                                             | `person`, `education`, `experience`, `skillGroups`  |
| Now                     | `/now`                                                          | `data/now.ts`                                       |
| Blog                    | `/blog`, `/blog/{slug}`, `/blog/rss.xml` (once there are posts) | `data/posts.ts`                                     |
| UnfollowX Pro privacy   | `/projects/x-mass-unfollow/privacy`                             | `data/unfollowx.ts` (`unfollowXPrivacy`)            |
| Experience              | `/experience`                                                   | `experience`, `education`                           |
| Web3 Experience         | `/experience/web3`                                              | `web3Experience`                                    |
| Achievements            | `/achievements` (once it has items)                             | `achievements`                                      |
| Privacy Policy and DMCA | `/privacy`, `/dmca`                                             | `data/legal.ts` (update its date on edit)           |

Each page's title, description, and card summary come from `pages`. If you add a page, also list it in `app/sitemap.ts`. Each page has an `updatedAt` date (YYYY-MM-DD) in its data: change it whenever the page's content changes. It feeds the sitemap, `dateModified` and the "Last updated" lines (`lib/lastmod.ts`).

### The CV

`/cv` is built from the site's data and prints on A4. `public/Shahriar-Ahmed-CV.pdf` is printed from it. When the file exists, "Download CV" links appear in the hero and on `/cv`. After changing anything the CV shows, regenerate it. Playwright with Chromium is required, and it is not a dependency of the site:

```bash
npm i -D playwright && npx playwright install chromium

npm run build && npm run start   # terminal 1
npm run cv:pdf                   # terminal 2: writes public/Shahriar-Ahmed-CV.pdf
npm run build                    # picks up the new PDF
```

### The blog

Add posts to `data/posts.ts`. Until the first post exists, `/blog` and its feed return 404 and nothing links to them. With the first post, the blog appears in the footer, the sitemap, `llms.txt`, and `/blog/rss.xml`, and the newest three posts appear on the homepage. Ideas and outlines for the first 12 posts are in [`docs/SEO.md`](docs/SEO.md) (section J).

### Social links

Links appear in the Contact section, grouped by their `group` (`research`, `professional`, or `social`). The headings come from `socialGroups`. Links marked `featured: true` also appear as icons in the hero and footer. A link with `href: null` (currently the WhatsApp username) is shown as its handle with a copy button, because WhatsApp has no confirmed public link for usernames yet. Set `href` if you get a link. Profile links are also added to the page's structured data, and the ORCID iD is included as an identifier.

### Projects

The Chrome extensions come from the Unique Labs website. **[`data/products.ts`](data/products.ts)** copies the names, taglines, summaries, store links, and product websites from `src/content/products.ts` in the `fr-ost/www.uniquelabs.org` repository, and the logos from its `public/images/products/` (saved here in `public/images/products/` as 96 px WebP, without the empty margin around some of them, and with the covers in `covers/`; then run `npm run images`). Each extension also has its own page, `/projects/{slug}`, with the short answer, audience, description, features, FAQs and screenshots from the company website, in `data/product-details.ts` (screenshots in `public/images/products/screenshots/`). The company's services (`service-pages.ts`), journey (`milestones.ts`), partner count and Tier 1 partners (`partnerships.ts`), leadership (`team.ts`) and facts (`company.ts`, the /press page) are in **[`data/unique-labs.ts`](data/unique-labs.ts)**. When something is added or changed there, update these files to match.

My own projects are in **[`data/personal-projects.ts`](data/personal-projects.ts)**, with facts from each repository's README. A project added there gets a page at `/projects/{slug}`, and shows up on the homepage, `/projects`, `/works`, the CV, the sitemap and the `llms` files by itself. Its images go in `public/images/products/` (a 96 px icon, a 1400 × 560 cover in `covers/`, 1280 × 800 screenshots in `screenshots/`). Use made-up data in screenshots, never real accounts. Say "source code on GitHub" rather than "open source" unless the repository has a licence.

- An item can carry a `tagline` and a `status` such as "Beta" or "Private" (shown before the tagline).
- A project can link to its live site (`links.website`), list key facts (`details`), and group several apps under one heading (`items`, each with its own link). The Chrome extensions and the Telegram bot work this way.
- An item can also link to its own website (`page`, shown as "Product page" before the store link), as the extensions do.
- Discontinued projects go in `archivedProjects`: a name, what it was (`kind`), one short sentence, and an icon. They are listed under "Archived projects (discontinued)", with a link only if their code is public (`sourceCode`).

### Images

Every picture is made in the right sizes before it is committed, so the browser downloads only what it shows:

- **Portrait.** `assets/portrait/shahriar-ahmed-cutout.webp` is the portrait without its background. `npm run images` makes the sizes in `public/images/portrait/` from it, and the picture of the share image (`assets/og/picture.jpg`). `public/images/shahriar-ahmed.webp` is the full photo that the structured data and image search use, so keep it at that address.
- **Product covers.** Save a cover as `public/images/products/covers/{slug}.webp` (1400 × 560), then run `npm run images` for its two AVIF copies. Without them the page shows the WebP.
- **After replacing a picture**, run `npm run images -- --all`. Browsers keep `/images` for a day, so give a replaced picture a new name if it must show at once.

### UnfollowX Pro

UnfollowX Pro (formerly X Mass Unfollow) has its own website, [www.unfollowx.com](https://www.unfollowx.com/). The old product page, `/projects/x-mass-unfollow`, redirects there permanently (`next.config.ts`), so old links keep working. Its privacy policy stays at `/projects/x-mass-unfollow/privacy`, the address the Chrome Web Store listing may use. If the policy changes, update `unfollowXPrivacy` and `unfollowXPrivacyUpdated` in `data/unfollowx.ts`.

### Publications

Each entry in `publications` shows its title, authors, journal, abstract, DOI, and where it was presented, plus its publication date (`published`). Your name is highlighted automatically in the author list (any author containing `person.name`). A `null` journal or date is not shown. Papers with a title are also added to the page's structured data (JSON-LD).

### Placeholders to replace

These are intentionally left empty rather than invented:

- **Unique Labs.** GitHub. Its products are the Chrome extensions in `data/products.ts`; its services, journey, partner numbers and leadership are in `data/unique-labs.ts`. The full partner list stays on its own website ([www.uniquelabs.org/partnerships](https://www.uniquelabs.org/partnerships)), which /unique-labs and the Web3 page link to.
- **Achievements.** None listed yet, so the page is hidden. It returns 404 and is not linked.
- **Projects.** GitHub links (`links.github`).
- **Research.** The current research is confidential until published, so the Research page shows a placeholder (`currentResearch`). Add the project details there after publication.
- **Experience and education.** Periods (for example `"2024 — Present"`).
- **Product case studies.** Stack, launch dates, and figures you can verify (see [`docs/SEO.md`](docs/SEO.md), section G).

## 🔎 Search and discovery

<details>
<summary><strong>Titles, structured data, sitemap, and robots</strong></summary>

<br/>

- **Titles and descriptions.** Every page has its own title, description, and canonical URL (`seoTitle` and `seoDescription` in `pages`; the homepage uses `site.title` and `site.description`). Keep titles to 60 characters or fewer, with " | " as the separator, and descriptions between 120 and 160 characters. Do not use em or en dashes in any copy: use a comma, colon or period, and "to" for ranges (2021 to 2026). Write counts with the helpers in the data (for example `extensionsInWords` and `partnerStats`), not by hand. Run `npm run seo:check http://localhost:3000` against a local build to check all of this.
- **IndexNow.** The key is the 32-character hex `.txt` file in `public/`; keep it as the only copy. After each production deploy, `.github/workflows/indexnow.yml` sends the pages whose `updatedAt` is in the last two days. It skips with a warning if the key file is not live.
- **Search engine verification.** Set `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` (the `msvalidate.01` value) in Vercel to add the verification meta tags. Leave them unset to add nothing.
- **Structured data.** Every page describes itself and points to the same person, website, and company (`lib/json-ld.ts`), including the alternative name `person.fullName`, the profile links, the ORCID iD, the University of Rajshahi and Unique Labs, plus a breadcrumb.
- **UnfollowX Pro.** Its privacy page describes the extension as a `SoftwareApplication` whose canonical page is its own website, www.unfollowx.com.
- **FAQs.** /about, /unique-labs and each product page show their questions and answers as text and as FAQPage markup, from the same data (`FaqList` and `faqNode()`).
- **Sitemap and robots.** `/sitemap.xml` lists every page, with the date its content last changed (each page's `updatedAt` in the data, never the build time; see `lib/lastmod.ts`) and the portrait, product covers and screenshots for image search. `/robots.txt` allows all crawlers, names the AI crawlers (GPTBot, ClaudeBot, PerplexityBot and others) explicitly, and points to the sitemap. Sitemaps list pages, not keywords. Keywords belong in titles, headings, text, and structured data, which is where they are.
- **`/llms.txt` and `/llms-full.txt`.** A plain-text summary of the site for AI assistants, and the full text of its main pages, both built from the same data as the pages (`lib/llms.ts`). See [`docs/SEO.md`](docs/SEO.md), section P, for the GEO notes.

</details>

### Getting found for your name

The site already does the on-page work. Titles and headings lead with "Shahriar Ahmed", the homepage is a `ProfilePage` about you, and the structured data lists the name variants (Shahriar, Shahriar Ahmed Tushar) and links every profile. What moves rankings from there:

1. **Google Search Console.** Verify the domain (a DNS record in Vercel, or `GOOGLE_SITE_VERIFICATION`). Submit `https://www.shahriarahmed.net/sitemap.xml` (Sitemaps) and use URL Inspection → Request indexing for `/`, `/about`, `/contact`, and `/unique-labs`. Do the same in Bing Webmaster Tools. Bing can import from Search Console. `BING_SITE_VERIFICATION` covers Bing's HTML-tag method.
2. **Link back from every profile.** Put `https://www.shahriarahmed.net` on Google Scholar (homepage field), ORCID (websites), LinkedIn (contact info), GitHub, X, Instagram, Facebook, and Telegram, using the same name, "Shahriar Ahmed", on each. On publications, the name is Shahriar Ahmed Tushar. Links from these profiles are what tie the name to this site.
3. **Use the address.** Email signature, papers' author pages, conference bios, and Unique Labs' channels.

[`vercel.json`](vercel.json) pins the framework (Next.js), build command, and output directory, so deployments work even if the project's dashboard settings are wrong. Without it, a project whose **Framework Preset** was saved as **Other** (for example because it was imported while the repository was still empty) is built as a plain static site from `public/`, and every page returns Vercel's `404: NOT_FOUND`.

## 🗂️ Project structure

```
app/                  Routes and metadata files
  layout.tsx          Fonts, SEO metadata, the site's script, header and footer
  page.tsx            Home page (composes the sections, JSON-LD)
  about/, contact/, unique-labs/, research/, projects/, experience/ (+ web3/),
  achievements/, privacy/, dmca/, cv/, now/
                      The other pages
  projects/[slug]/    One page per Chrome extension
  projects/bcs-newspaper-brief/        The Telegram bot (with a Bangla section)
  research/mcl-1-azo-hydrazone-paper/  Plain-language explainer of the paper
  blog/               Index, posts and rss.xml (hidden until there are posts)
  projects/x-mass-unfollow/privacy/    UnfollowX Pro privacy policy (old address)
  llms.txt/           Plain-text summary for AI assistants
  not-found.tsx       404 page
  opengraph-image.tsx Social share image (rendered at build time)
  twitter-image.tsx
  robots.ts, sitemap.ts, manifest.ts
  icon.svg, favicon.ico, apple-icon.png
components/
  layout/             Header with the phone menu, and the footer
  sections/           Homepage sections and the content blocks of the other pages
  ui/                 Buttons, page headers, sections, lists, pictures, …
  visuals/            The wells, the portrait on its plate, the paper's compound (SVG)
  icons/              Icons, brand icons and the site mark
data/portfolio.ts     All site content
data/legal.ts         Privacy Policy and DMCA text
data/products.ts      Unique Labs' Chrome extensions (from www.uniquelabs.org)
data/unfollowx.ts     UnfollowX Pro and its privacy policy
data/product-details.ts  Product page copy (from www.uniquelabs.org)
data/personal-projects.ts  Personal projects on GitHub, and their page copy
data/bcs-bot.ts       The BCS Telegram bot's page
data/works.ts         The list of every work, for /works
data/now.ts           The /now page
data/posts.ts         Blog posts
docs/SEO.md           SEO plan and checklist
lib/                  Types, page metadata and structured data, brand colours, the site's
                      script, CV lookup, utilities
styles/globals.css    Colours (light/dark), type, layout and every component's styles
assets/               Fonts, the portrait cut-out and the share image's picture
scripts/              static-pages.mjs (second half of the build), generate-images.mjs,
                      generate-icons.mjs, cv-pdf.mjs (the CV PDF), seo-check.mjs, …
public/               Portrait, manifest icons, extension icons and covers, the CV PDF
```

## 🎨 Design

<details open>
<summary><strong>Colour, type, motion, and performance</strong></summary>

<br/>

- **The idea.** A lab bench. In an MTT assay, a plate of round wells turns from pale yellow to deep violet, and that is where the colours and the rows of dots come from. The marigold disc behind the portrait is one large well. The wells are the one bold thing: everything around them stays quiet.
- **Colours and theme.** CSS variables at the top of `styles/globals.css`, for the light theme, the dark theme and the three grounds a section can have (`tone="soft"`, `"ink"` or `"sun"`). Everything in a section follows its ground, so nothing needs its own dark version. `lib/brand.ts` holds the colours of the wells, for the pages, the icons and the share image. The theme follows the visitor's system setting until they choose one, which is remembered, and it is set before first paint, so there is no flash.
- **Typography.** Anek Latin, an open-source typeface from Mumbai: a wide bold for headings and a normal width for everything else. The files in `assets/fonts` hold only the characters the site uses, so check the result when you add an unusual symbol. Bangla text uses the reader's own Bengali font.
- **Motion.** The plate behind the portrait develops its colour once, when the page opens. Between pages, browsers that can do so fade, and move a product's cover to its place on the next page. Nothing loops, nothing hides until a script runs, and both effects are off for visitors who prefer reduced motion.
- **Performance.** The rule is that a page does nothing it was not asked to do.
  - **No client components.** Links are plain links, and the phone menu is a native popover. The theme button, copy buttons and the mark on the current page share one small inline script (`lib/site-script.ts`).
  - **No framework scripts.** `scripts/static-pages.mjs` runs after `next build` and removes React and the Next.js runtime from pages without a client component. If you add one ("use client"), its page keeps its scripts by itself, and the build log says so. The same happens if a Next.js upgrade changes the pages in a way the script does not know.
  - **Styles inside the page** (`inlineCss` in `next.config.ts`), so the first screen does not wait for a second file.
  - **Prepared pages.** Chrome and Edge fetch a page when its link is pointed at and draw it when the link is pressed (`speculationRules` in `lib/site-script.ts`).
  - **No blur, no masks, no scroll handlers.** Scrolling costs the browser nothing.
  - **Nothing from other domains:** no analytics, ads or trackers.
- **Icons.** The mark is in `lib/brand.ts`. Run `npm run icons` after changing it to regenerate the favicon and app icons.

</details>

## 🚢 Deploying to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New… → Project** and import the repository.
3. Click **Deploy**.
4. Under **Project → Settings → Domains**, add `www.shahriarahmed.net` as the **primary** domain and `shahriarahmed.net` **redirecting (308) to it**, then add the DNS records Vercel shows at your domain registrar. `www` must be the address Vercel serves without redirecting, because every canonical link, the sitemap, and the structured data use it. It is `site.url` in `data/portfolio.ts` (see [`docs/seo-geo/HOST_SWITCH.md`](docs/seo-geo/HOST_SWITCH.md)).

No environment variables are required. `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` are optional and are described under [Configuration](#configuration).

## 🗺️ Roadmap

There is no separate roadmap file. The 90-day content plan, together with host set-up, structured data, backlinks, and measurement, is sectioned inside **[`docs/SEO.md`](docs/SEO.md)**.

## 📜 Licences

Fonts are licensed under the SIL Open Font License 1.1 (see `assets/fonts/`). Brand icons come from [Simple Icons](https://simpleicons.org) (CC0). The brands are trademarks of their owners. This repository has no `LICENSE` file.

## 👤 Credits

Built by **[Shahriar Ahmed](https://github.com/fr-ost)**, Co-Founder & COO of **[Unique Labs](https://www.uniquelabs.org)**.

[shahriarahmed.net](https://www.shahriarahmed.net) · [GitHub](https://github.com/fr-ost) · [Unique Labs](https://www.uniquelabs.org)

<div align="center">

<img width="100%" alt="Footer wave in amber, pink, and violet" src="https://capsule-render.vercel.app/api?type=waving&amp;color=0:FFB703,50:FF2E93,100:6C2BD9&amp;height=120&amp;section=footer"/>

</div>
