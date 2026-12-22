# One address: https://www.shahriarahmed.net

**Decided on 22 December 2026:** the site's address is
`https://www.shahriarahmed.net`. Before that, the code named the bare domain
while Vercel served www, so every page pointed search engines at an address
that redirects away. Now the code and Vercel agree, and no Vercel setting
had to change.

- **Code:** `site.url` in `data/portfolio.ts`. The canonical links, sitemap,
  robots.txt, structured data, share images and llms files are all built
  from it. `site.domain` is only the short name that people read.
- **Vercel:** `www.shahriarahmed.net` is served directly.
  `shahriarahmed.net` redirects to it with a 308 and keeps the path, so old
  links still work.
- **Scripts:** `scripts/check-host.mjs`, `scripts/indexnow.mjs` and
  `scripts/seo-check.mjs` use the same address.

## Check it

```bash
npm run check:host
```

It passes when www answers 200, the page names itself as the canonical, and
the bare domain answers 308 to the same path on www.

## In Google Search Console

1. Use a **Domain** property, which covers both addresses.
2. Submit the sitemap at its www address, and remove an older one on the
   bare domain if it is listed: `OFFSITE_CHECKLIST.md`, step 2.
3. In **Pages**, bare-domain URLs show as "Page with redirect". That is
   expected.

## If you ever want the bare domain instead

Change both on the same day, or search engines see two addresses again.

1. **Vercel → the project → Settings → Domains:** serve `shahriarahmed.net`
   with no redirect, and redirect `www.shahriarahmed.net` to it with a 308.
2. **Code:** change `site.url` and the address at the top of the three
   scripts, run `npm run cv:pdf`, and deploy.

Do not add a redirect between the two in `next.config.ts`. Vercel already
does it, and two of them can loop.
