# Offsite checklist

Things only you can do, outside this repo. Do them in order. The first
one matters most: until it is done, search engines see two copies of the
site.

## 1. Switch the host first

Follow `docs/seo-geo/HOST_SWITCH.md`: make `shahriarahmed.net` the primary
domain in Vercel and redirect `www` to it with a 308. Then run:

```
npm run check:host
```

It passes when www answers 308 to the bare domain and the bare domain
answers 200. Do everything below after it passes.

## 2. Google Search Console

1. Open the **Domain** property for `shahriarahmed.net`. The domain's DNS
   already has a `google-site-verification` record (checked 22 December
   2026), so it is probably verified. If it is not there, add it again.
2. Submit `https://shahriarahmed.net/sitemap.xml` under Sitemaps.
3. Use URL Inspection, then Request indexing, for:
   - `https://shahriarahmed.net/`
   - `https://shahriarahmed.net/about`
   - `https://shahriarahmed.net/research`
   - `https://shahriarahmed.net/experience`
   - `https://shahriarahmed.net/cv`
   - `https://shahriarahmed.net/works`
   - `https://shahriarahmed.net/projects/bcs-newspaper-brief`
   - `https://shahriarahmed.net/projects/hisab`
4. Over the next weeks, watch the **Pages** report. "Page with redirect"
   for www URLs is expected and goes away over time.

## 3. Bing Webmaster Tools

1. Sign in and import the site from Search Console (one click), or set
   `BING_SITE_VERIFICATION` (the `msvalidate.01` value) in Vercel.
2. Submit `https://shahriarahmed.net/sitemap.xml`.
3. Run `npm run indexnow` once. It sends every URL in the live sitemap to
   IndexNow, which Bing and others use.

After that, `.github/workflows/indexnow.yml` sends the pages that changed
after each production deploy. Until step 1 is done it only logs a warning.

## 4. Put the site in every profile

Use the same name, the same photo and the same one-line bio everywhere.

- **Name:** Shahriar Ahmed (with "Shahriar Ahmed Tushar" where a profile
  allows a full or alternative name)
- **Bio:** Biochemistry and Molecular Biology researcher at the
  University of Rajshahi, Bangladesh, and Co-Founder and COO of Unique
  Labs.
- **Website:** https://shahriarahmed.net

Profiles the site already links to:

- [ ] Google Scholar: https://scholar.google.com/citations?user=Z7z7L_kAAAAJ
      (homepage field; empty on 22 December 2026)
- [ ] ORCID: https://orcid.org/0009-0005-3432-7559 (on 22 December 2026 the
      public record had no website, biography, keywords or other names. Add
      the website and the bio, and under "Also known as" add: Shahriar Ahmed,
      Shahriar Tushar)
- [ ] Semantic Scholar: https://www.semanticscholar.org/author/2430392126
      (claim the author page, then add the homepage)
- [ ] SSRN: your author page for the preprint, https://doi.org/10.2139/ssrn.6172703
      (use the full name, and add the website)
- [ ] GitHub: https://github.com/fr-ost (website field)
- [ ] LinkedIn: https://www.linkedin.com/in/shahriar-bmb/ (contact info, website)
- [ ] X: https://x.com/0x_nation (website field)
- [ ] Facebook: https://www.facebook.com/ig.frostt (intro, website)
- [ ] Instagram: https://www.instagram.com/ig.frostt (bio link)
- [ ] Telegram: https://t.me/igfrostt (bio)

## 5. Claim BDResNET

Create or claim your BDResNET researcher profile, add the paper, and put
the site URL in it. Then add the profile URL to `laterProfiles` in
`data/portfolio.ts` (see `CONTENT_TODO.md`, item 2).

## 6. Academia.edu

There is an Academia.edu profile under the name with interests in HCI and
robotics. Those are not the fields this site describes, so it may belong
to someone else with the same name. If it is yours, update it (field, institution, the
paper and the site URL) and add its URL to `laterProfiles`. If it is not
yours, do not link to it.

## 7. Instagram @y0ur.tushar

The site links to Instagram @ig.frostt. If @y0ur.tushar is also yours,
decide which one is your main account. Put the site URL in its bio, and
tell me which one to link. If it is not yours, do nothing.

## 8. ResearchGate

Create or claim a ResearchGate profile, add the paper (DOI
10.1016/j.molstruc.2026.146299) and the site URL. Then add the profile URL
to `laterProfiles`.

## 9. Use one Person @id on uniquelabs.org

In the uniquelabs.org repo, the team page `/team/shahriar-ahmed` should
use `https://shahriarahmed.net/#person` as the Person `@id`. Both sites
then describe the same person node, which helps search engines join them.
Keep the team page's `sameAs` link to https://shahriarahmed.net. (I can
make this change in that repo if you ask.)

## 10. "Built by Shahriar Ahmed" on the product sites

On each product site, add a small footer line, "Built by Shahriar Ahmed",
linking to https://shahriarahmed.net/about. Checked on 22 December 2026:

No link to your site yet:

- [ ] https://scorex.uniquelabs.org/
- [ ] https://xaicg.uniquelabs.org/
- [ ] https://farm.uniquelabs.org/
- [ ] https://twofold.uniquelabs.org/
- [ ] https://rowlio.uniquelabs.org/

Already linked, to the www address (change it to the address you keep in
step 1): unfollowx.com, growxapp.org, pdf.uniquelabs.org and
frameshot.uniquelabs.org.

Also put the site URL in the "website" field of your Chrome Web Store
developer account.

On GitHub, fill in the "Website" field of each project's repository with
its page here, for example https://shahriarahmed.net/projects/hisab for
EXPENSE-TRACKER. The same goes for SOLHUNTER, TGCLEANER, SF-SCRAPPER and
PDFCONVERTER.

## 11. Earn real links

Links from pages that already know you count most. Never buy links.

- A profile on the University of Rajshahi department website.
- A member page on the CBCRO website.
- The ICRAST programme or proceedings, if they list presenters.
- Your author profile at the journal's publisher.
- Interviews, talks or guest posts where you are named as the author.

## 12. Claim the Knowledge Panel

When Google shows a Knowledge Panel for your name, claim it with the
"Claim this knowledge panel" button at the bottom of the panel. Google
asks you to sign in with an account linked to one of your official
profiles, such as Search Console for shahriarahmed.net. After that, you
can suggest changes to the panel.

(The plan's text for this item was cut off after "claim it wit". This is
the standard process.)
