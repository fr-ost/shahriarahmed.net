# Host switch: serve the site from https://shahriarahmed.net only

**Why:** every canonical link, the sitemap, the structured data, robots.txt
and the llms files say the site lives at `https://shahriarahmed.net`. But
today Vercel sends that address to `https://www.shahriarahmed.net` with a
308 redirect. So every canonical points at a URL that redirects away, and
Google has indexed some pages on each host. This splits the ranking signals.

The code is already set to the bare domain (`site.url` in
`data/portfolio.ts`, fixed, with no setting that can change it). Do not add
a redirect in code: with the current Vercel setting it could loop. The fix
is in Vercel, and only you can make it.

## Steps (about 5 minutes)

1. **Vercel → the project → Settings → Domains.** Make `shahriarahmed.net`
   the primary domain, connected to Production, with no redirect.
2. **Edit `www.shahriarahmed.net`** so it redirects to `shahriarahmed.net`
   with **308 Permanent Redirect**.
3. **Check** (after a minute or two):

   ```bash
   curl -sI https://www.shahriarahmed.net/about   # must show 308 and location: https://shahriarahmed.net/about
   curl -sI https://shahriarahmed.net/about       # must show 200
   ```

   Or run `npm run check:host`, which does the same check and fails loudly.

4. **Google Search Console:** use a Domain property (it covers both hosts).
   Resubmit `https://shahriarahmed.net/sitemap.xml`. Run URL Inspection on
   these pages, which Google indexed on www, and request indexing:
   - https://shahriarahmed.net/cv
   - https://shahriarahmed.net/research
   - https://shahriarahmed.net/contact
   - https://shahriarahmed.net/now

## What you should see afterwards

- In Search Console → Pages, the www URLs move to "Page with redirect" and
  then drop out over a few weeks. That is expected.
- `npm run seo:check -- https://shahriarahmed.net` stops reporting
  "answers 308, not 200" for every page.
