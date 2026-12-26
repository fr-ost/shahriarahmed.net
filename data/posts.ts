/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  Blog posts.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  The blog stays hidden — /blog and /blog/rss.xml return 404, and nothing
 *  links to them — until the first post is added here. Then it appears in
 *  the footer, the sitemap and llms.txt by itself.
 *
 *  `body` takes the Markdown subset of components/ui/markdown.tsx:
 *  paragraphs, "## " headings (all rendered as h2), "- " and "1. " lists, **bold**
 *  and [links](/research). Dates are ISO (YYYY-MM-DD). Write only what is
 *  true; cite sources with links.
 *
 *  Example:
 *  {
 *    slug: "koc-marketing-web3",
 *    title: "What is KOC marketing in Web3 (and how it differs from KOL)",
 *    description: "…about 150 characters for search results…",
 *    published: "2026-12-01",
 *    tags: ["Web3", "Marketing"],
 *    body: `First paragraph…\n\n## A heading\n\nMore text…`,
 *  }
 */

export interface Post {
  slug: string;
  title: string;
  /** Title for search results, up to 60 characters, if `title` is too long. */
  seoTitle?: string;
  /** For search results and the feed: about 150 characters. */
  description: string;
  published: string;
  /** When the post last changed meaningfully, if after `published`. */
  updated?: string;
  tags?: string[];
  body: string;
}

export const posts: Post[] = [
  {
    slug: "what-is-mcl-1",
    title: "What is the Mcl-1 protein, and why do cancer researchers target it?",
    seoTitle: "What Is Mcl-1? The Cancer Survival Protein Explained",
    description:
      "Mcl-1 keeps cells alive, and many cancers depend on it. Learn what this protein does, why researchers want to block it, and why that is hard to do safely.",
    published: "2026-12-27",
    tags: ["Research", "Cancer biology", "Mcl-1"],
    body: `Mcl-1 is a protein that keeps cells alive. Healthy cells need it. But many cancers make too much of it and use it to avoid dying. That is why researchers want to block it, and it is also why blocking it safely is hard.

I am a co-author of a 2026 paper that studied a new compound against Mcl-1 on the computer. This article explains the protein itself, in plain words.

## How a cell decides to die

Your body removes old and badly damaged cells on purpose. This process is called apoptosis, or programmed cell death. When it is blocked, cells can keep dividing when they should not, and a tumor can form [1].

A group of proteins called the BCL-2 family helps control this decision. Some members push the cell towards death. Others hold it back.

## What Mcl-1 does

Mcl-1 is one of the members that hold death back. It grabs proteins such as BAK and BIM, which would otherwise help start the cell’s death. While Mcl-1 holds them, the cell survives [2].

Mcl-1 also breaks down fast. Half of it is usually gone in less than an hour [2]. So a cell that depends on Mcl-1 has to keep making more of it.

The name is short for myeloid cell leukemia 1. Researchers first reported the gene in 1993, in a human leukemia cell line called ML-1 [3].

## Why many cancers depend on it

- **Extra copies of the gene.** A study of 3,131 cancer samples found that the part of the genome around the MCL1 gene was copied extra times in 10.9% of cancers [4].
- **Cancer cells can need it to grow.** In the same study, lowering Mcl-1 slowed the growth of cancer cells that had extra copies more than it slowed cells that did not [4].
- **It can help cancers resist treatment.** Venetoclax is a cancer drug that blocks BCL-2, a close relative of Mcl-1. Several studies have linked Mcl-1 to venetoclax resistance [2].

## Why it is so hard to block

**The shape is difficult.** Drugs need a good place to hold on to a protein. The binding groove on Mcl-1 is large and open, which makes it hard to design a small molecule that fits well and leaves similar proteins alone [2].

**Healthy cells need it too.** Heart muscle cells, liver cells and blood stem cells all rely on Mcl-1 [2]. When researchers removed it from the hearts of adult mice, the mice quickly developed fatal heart failure [5].

This has been a real problem in human trials. Trials of some Mcl-1 blockers were paused or stopped over heart safety concerns [6]. A review published in November 2026 reported that no drug designed to target Mcl-1 has been approved so far [7].

## What researchers are trying now

One newer idea is to destroy Mcl-1 instead of only blocking it. These molecules are called degraders. They mark the protein so that the cell’s own recycling system removes it. According to the same review, none of them had reached a registered human trial yet [7].

Other ideas include giving the drug with breaks between doses, combining it with other cancer drugs, and delivering it in ways that keep it away from the heart [6, 7].

## Where our paper fits in

In our 2026 paper in the Journal of Molecular Structure, we made a new compound called PDPMP. We then used molecular docking, a computer method that predicts how a small molecule may fit into a protein. The docking predicted that PDPMP binds Mcl-1 more strongly than obatoclax, an older compound that also targets Mcl-1.

This is a prediction, not proof. Docking does not show that a compound works in cells, in animals or in people. It only gives a reason to test it further. I explain the full study here: [Our Mcl-1 paper, in plain language](/research/mcl-1-azo-hydrazone-paper).

## Short answers

**Is Mcl-1 always bad?** No. Healthy cells in the heart, liver and blood need it. The problem starts when cancer cells use it to stay alive.

**Is there an approved drug that targets Mcl-1?** Not as of November 2026 [7].

**Is Mcl-1 the same as BCL-2?** No. They belong to the same protein family and do a similar job, but they are different proteins. A drug made for one may not block the other.

This article is for learning only. It is not medical advice.

## Sources

1. [Apoptosis, Genetics Glossary](https://www.genome.gov/genetics-glossary/Apoptosis), National Human Genome Research Institute
2. [MCL-1 inhibitors, fast-lane development of a new class of anti-cancer agents](https://pmc.ncbi.nlm.nih.gov/articles/PMC7731749), Bolomsky et al., 2020
3. [MCL1, a gene expressed in programmed myeloid cell differentiation, has sequence similarity to BCL2](https://pmc.ncbi.nlm.nih.gov/articles/PMC46331), Kozopas et al., 1993
4. [The landscape of somatic copy-number alteration across human cancers](https://pmc.ncbi.nlm.nih.gov/articles/PMC2826709), Beroukhim et al., 2010
5. [Deletion of MCL-1 causes lethal cardiac failure and mitochondrial dysfunction](https://pmc.ncbi.nlm.nih.gov/articles/PMC3701191), Wang et al., 2013
6. [Saga of MCL1 inhibitors in multiple myeloma](https://pmc.ncbi.nlm.nih.gov/articles/PMC13484931/), Nelson et al., 2025
7. [From direct inhibition to induced degradation: clinical progress of MCL-1-targeted interventions in cancer](https://www.frontiersin.org/journals/pharmacology/articles/10.3389/fphar.2026.2010618/full), Liu et al., 2026`,
  },
  {
    slug: "is-auto-follow-allowed-on-x",
    title: "Is auto follow allowed on X (Twitter)? The developer of GrowX answers",
    seoTitle: "Is Auto Follow Allowed on X (Twitter)? X’s Rules Explained",
    description:
      "X says automated following is not allowed. The developer of GrowX explains X’s rules, what can happen to your account, and where GrowX itself stands.",
    published: "2026-12-27",
    tags: ["X (Twitter)", "GrowX", "Chrome extensions"],
    body: `No. X’s help pages say that automated following and automated unfollowing are not allowed [1]. I am telling you this as someone who builds a tool that does auto follow.

I am Shahriar Ahmed, and I develop [GrowX](/projects/growx), a browser extension for X (Twitter). Auto follow is one of its features. So I am not neutral, and you should know that before you read on. This article explains what X’s rules say, where GrowX stands, and what can happen to an account.

## What do X’s rules say?

These are the main points from X’s own help pages, checked on 27 December 2026.

- **Automated following.** “Automated proactive following and automated un-following are not allowed” [1].
- **Bulk following.** You may not follow or unfollow accounts “in a bulk, aggressive, or indiscriminate manner” [2].
- **Tools that do not use X’s API.** X says not to use them, and gives scripting its website as an example. It warns that this “may result in the permanent suspension of your account” [2].
- **Follow churn.** This means following many accounts and then unfollowing them, to push up your own follower count. X prohibits it [3].
- **Copying another account’s followers.** X prohibits this too, particularly when it is automated [3].
- **Apps that claim to add followers.** X prohibits using or promoting them [3].

X also says that you are responsible for what an app does with your account [2]. If a tool breaks a rule, it is your account that X can limit or suspend.

## Is there an official way to auto follow?

Not for most tools. The API is X’s official way for other apps to work with X. In April 2026, X removed following from all of its self-serve API plans [4].

Browser extensions work in a different way. They run in the browser where you are already signed in to X, and they do not need the API. That is why some of them kept working after the change. But working is not the same as being approved. X’s rules still cover them.

## Where does GrowX fit?

GrowX is a browser extension, and it does not use X’s API. Its auto follow feature follows people for you, for example the newest followers of accounts you choose. So the rules above apply to it directly.

If you turn auto follow on, you take a risk with your own account. I cannot remove that risk, and no other developer can either. I also do not promise you followers.

What I can do is make the tool slow, and easy to stop:

- **It starts slow.** The free pace waits 50 to 120 seconds between follows and rests for 20 minutes after every 10. That comes to about 100 follows a day.
- **It reacts to X.** It slows down after a warning from X. It stops if X locks the account or asks for a check.
- **You can stop it at any time.** Press Alt + Shift + S.
- **It never asks for your X password.**

The paid plan has faster paces. Faster means more risk, not less.

None of this turns auto follow into something X allows. It only makes the tool less aggressive.

## What can happen to your account?

X’s help pages describe several steps it can take [2, 3]:

- It can refuse new follows for an hour or a day.
- It can lock or limit the account.
- It can hide your posts from search results.
- It can suspend the account, in some cases for good.

X publishes a limit of 400 follows a day for every account [3]. That is a technical limit. It is not a promise that 399 automated follows are fine.

## What can you do instead?

Follow people by hand. Pick accounts you would really read, and reply to them when you have something to add. It is slower, but it does not break the rule on automated following.

You can also use GrowX without auto follow. It helps you write and plan posts, and it shows how your posts are doing. These features also work without X’s API, so read X’s automation rules [2] before you use them.

If you cannot afford to lose your account, leave auto follow off, in GrowX and in every other tool.

## Short answers

**Can X suspend me for using auto follow?** Yes. X says so in its automation rules [2].

**Is there a safe number of follows a day?** No. X publishes a daily limit, but it does not publish a safe number for automated follows.

**Is GrowX approved by X?** No. GrowX is independent. It is not connected to X Corp.

**Is GrowX free?** It has a free plan and an optional paid plan. The current details are on [growxapp.org](https://www.growxapp.org/pricing).

## Sources

1. [About rules and best practices with account behaviors](https://help.x.com/en/rules-and-policies/x-rules-and-best-practices), X Help Center
2. [Automation rules](https://help.x.com/en/rules-and-policies/x-automation), X Help Center, updated April 2026
3. [About following on X](https://help.x.com/en/using-x/x-follow-limit), X Help Center
4. [X API changelog](https://docs.x.com/changelog), entry of 16 April 2026`,
  },
  {
    slug: "how-unfollow-apps-for-x-work",
    title: "How do unfollow apps for X (Twitter) work? Inside the one I built",
    seoTitle: "How Do Unfollow Apps for X Work? Inside the One I Built",
    description:
      "How unfollow apps find who does not follow you back on X, what they can and cannot see, and what X’s rules say, from the developer of UnfollowX Pro.",
    published: "2026-12-27",
    tags: ["X (Twitter)", "UnfollowX Pro", "Chrome extensions"],
    body: `An unfollow app reads the list of accounts you follow and checks which of them follow you back. Everyone else goes on a second list. After that, it is mostly a filter, a button and a timer.

I am Shahriar Ahmed, and I developed [UnfollowX Pro](/projects/unfollowx-pro), a free browser extension that does this. So I am not neutral. I will use my own tool as the example, and I will be clear about one thing from the start: X does not allow automated unfollowing. More on that below.

## How does the app know who does not follow you back?

X already shows you this, one person at a time. Open the profile of someone who follows you, and you see a small “Follows you” label.

An unfollow app reads the same information for your whole list. In UnfollowX Pro this is called a scan. It usually takes about a minute, and it changes nothing on your account.

## How does it know who unfollowed you?

X does not tell you when someone unfollows you. So the app has to save a copy of your followers list and compare it with a newer copy later. A name that was in the first list but is missing from the second one no longer follows you.

This has two limits, and they are the same for every app that compares lists:

- **It cannot look back.** The first check is only a starting point. The app cannot show who left before that.
- **A missing name is not always an unfollow.** The account may be suspended or deleted, or its owner may have blocked you.

## How does it unfollow many accounts?

UnfollowX Pro sends X the same request that X’s own website sends when you press Unfollow. It does this for one account at a time and waits in between.

With the default setting, it waits 8 to 20 seconds between accounts and takes a 6-minute break after every 50. It pauses after 400 actions in 24 hours. You can change these numbers.

You decide who goes. You can review the list first, and you can add people to a whitelist so that they are never unfollowed.

## Does X allow it?

No. X’s help pages say that “automated un-following” is not allowed [1]. X also says not to use automation that works outside its API, and warns that this “may result in the permanent suspension of your account” [2].

UnfollowX Pro does not use X’s API, so these rules apply to it. The slow pace makes it less aggressive, but it does not make it allowed. If you use it, you take a risk with your own account. No developer can promise that X will never limit you.

If you only want to remove a few accounts, do it by hand on X.

## Does an unfollow app need your password?

No, and you should avoid any app that asks for it. There are three common types, and they need different kinds of trust:

- **Apps that ask for your X password.** Stay away from these. X itself says to be “particularly cautious” when an app or website asks for your username and password [3].
- **Apps that use X’s own sign-in page.** You approve access on X, and you can remove it later in your X settings [3].
- **Browser extensions.** They work in the browser where you are already signed in, so they do not need your password. But an extension like this can act on X as you. That is why it matters who made it.

## What does my extension keep, and what does it send?

You should ask this about any extension. Here is the answer for UnfollowX Pro, as of December 2026:

- **On your computer:** your lists, whitelist, settings and history.
- **To X:** the requests that read your lists and do what you ask.
- **To me:** anonymous usage statistics, without your X username or lists. They are on by default, and you can turn them off in Settings.
- **To an ad network:** in Chrome and Edge, the extension shows one small ad in its popup and one in its dashboard. The network gets your browser language, a random ID that changes every 24 hours, your IP address, and whether you saw or clicked the ad. It does not get your X account or lists. You cannot turn the ads off. They help pay for the extension, which is free.

The full list is in the [privacy policy](https://www.unfollowx.com/privacy).

## What should you do before you press Unfollow?

1. Scan first, and read the list. Some accounts are worth following even if they never follow you back.
2. Put friends, clients and your favorite accounts on the whitelist.
3. Start with a small number, at the slowest speed.
4. Stop if X shows a warning, and do not try again the same day.

## Short answers

**Can an app show who unfollowed me last year?** Only if it was already saving your followers list last year.

**Will people know that I unfollowed them?** X does not send them a notification. They can still notice it on your profile or with a tracker.

**Is UnfollowX Pro free?** Yes. It has no paid plan and needs no sign-up. It shows small ads.

**Does it work on a phone?** No. It works in Chrome and Edge on a computer.

You can read more at [unfollowx.com](https://www.unfollowx.com/).

## Sources

1. [About rules and best practices with account behaviors](https://help.x.com/en/rules-and-policies/x-rules-and-best-practices), X Help Center
2. [Automation rules](https://help.x.com/en/rules-and-policies/x-automation), X Help Center, updated April 2026
3. [About third-party apps and log in sessions](https://help.x.com/en/managing-your-account/connect-or-revoke-access-to-third-party-apps), X Help Center

X’s pages were checked on 27 December 2026.`,
  },
];

/** Newest first. */
export const sortedPosts = [...posts].sort((a, b) => b.published.localeCompare(a.published));

export function formatPostDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
