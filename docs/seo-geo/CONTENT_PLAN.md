# Content plan

New pages earn search traffic when they answer a question people really
ask, in plain words, with facts only you can give. This plan uses the
blog that is already built into the site (`data/posts.ts`, `/blog`, the
RSS feed). It stays hidden until the first post is added, then appears in
the footer, the sitemap and `llms.txt` by itself. There is no separate
notes section.

## How to publish a post

1. Write it in `docs/seo-geo/drafts/` first. Use question headings (H2s).
2. Fill in every `[OWNER INPUT: …]`. Add a link for every claim that is
   not your own experience.
3. Check the writing rules: short sentences, no hype, no em or en dashes.
4. Add it to `posts` in `data/posts.ts` with `slug`, `title`,
   `description` (120 to 160 characters), `published` (YYYY-MM-DD), `tags`
   and `body`.
5. Build, then run `npm run seo:check http://localhost:3000`.
6. After it is live, run `npm run indexnow -- --changed-days 1` (the
   workflow does this after each deploy anyway).

## Drafts ready for your input

| Draft                                                                | File                                                | What it needs from you                                                    |
| -------------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------------------------------------------- |
| How I built nine Chrome extensions for X growth and everyday work    | `drafts/how-i-built-nine-chrome-extensions.md`      | Why you started, which came first and when, your tools, one lesson        |
| What is the Mcl-1 protein, and why do cancer researchers target it?  | `drafts/what-is-mcl-1.md`                           | Citations for each science claim, the state of Mcl-1 drugs today, a closing line |

The first title differs from the plan's ("for X growth"): only five of the
nine extensions are for X, so the title says "and everyday work".

## Eight more topics

Each one links to a page that already exists, so it also helps that page.

1. **What is KOC marketing in Web3, and how is it different from KOL
   marketing?**
   Supports `/unique-labs` and `/experience/web3`. Needs: how Unique Labs
   runs a KOC campaign, in your words, with one example you can name.
2. **How do you see who does not follow you back on X, safely?**
   Supports `/projects/unfollowx-pro`. Facts in the repo: safe pace,
   daily limits, whitelist, data kept on your device. Needs: the X limits
   you design around.
3. **What can DFT tell you about a molecule? A guide for biology
   students.**
   Supports `/research` and the paper explainer. Needs: the software and
   settings you use, and one result from the paper explained step by step.
4. **What is molecular docking, and what can it not tell you?**
   Supports the paper explainer. Builds on the last sections of the Mcl-1
   draft. Needs: the docking tools you used.
5. **How do you keep up with current affairs for the BCS exam?**
   Supports `/projects/bcs-newspaper-brief`. Write it in English with a
   Bangla summary. Needs: how the daily brief is put together and who
   checks it.
6. **Why should a PDF editor never upload your files?**
   Supports `/projects/unique-pdf`. Facts in the repo: 20 tools, nothing
   is uploaded. Needs: how it works without a server, in plain words.
7. **From airdrop hunting to a Web3 company: how did Unique Labs start?**
   Supports `/unique-labs`. Facts in the repo: founded in 2019 as Unique
   Tech by a group of friends, 2024 as the turning point. Needs: your own
   story and one moment you remember.
8. **What is nonlinear optics, and why did the solvent matter in our
   paper?**
   Supports the paper explainer. Facts in the repo: about 69 times urea,
   the solvent changed the response. Needs: one figure from the paper you
   are allowed to show, with credit.

Do not write about the Master's research until it is published. Its
details stay confidential.
