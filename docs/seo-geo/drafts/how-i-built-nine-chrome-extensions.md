<!--
DRAFT. Not published. Nothing on the live site reads this file.

To publish: fill in every [OWNER INPUT: …], read it once more for facts,
then add it to `posts` in data/posts.ts with these fields. /blog, the RSS
feed, the sitemap and llms.txt pick it up by themselves.

slug: how-i-built-nine-chrome-extensions
title: How I built nine Chrome extensions for X growth and everyday work
description: How I developed the nine Unique Labs Chrome extensions, from UnfollowX Pro and GrowX on X to Unique PDF, and what they keep on your device.
published: [OWNER INPUT: YYYY-MM-DD, the day you publish]
tags: Chrome extensions, X (Twitter), Unique Labs

Note on the title: the plan asked for "How I built nine Chrome extensions
for X growth". Only five of the nine are for X, so the title adds
"and everyday work" to stay true.
-->

# How I built nine Chrome extensions for X growth and everyday work

I developed all nine of the Chrome extensions that [Unique Labs](/unique-labs) publishes. Five of them help people grow and manage an X (Twitter) account. Four help with everyday work in the browser. This post explains what they do, why they are extensions, and what they have in common.

## What are the nine extensions?

The five for X:

- [UnfollowX Pro](/projects/unfollowx-pro): free and unlimited mass unfollow on X. It was first called X Mass Unfollow.
- [GrowX](/projects/growx): smart auto follow, a post scheduler, an on-device AI writer, analytics, an unfollower tracker and cleanup, in one extension.
- [ScoreX](/projects/scorex), in beta and invite only: replies to the accounts you choose on X, in your own voice. You approve every reply, or let it run within strict limits.
- [XAICG](/projects/xaicg), in beta: replies, questions, posts and threads for X, written in your own voice.
- [UniqueFarm](/projects/uniquefarm), for private use: a side panel for X that reads a post, writes a reply in your voice and posts it with human timing, breaks and a review hold.

The four for everyday work:

- [Unique PDF](/projects/unique-pdf): 20 PDF tools, plus an AI chat for any PDF.
- [FrameShot](/projects/frameshot): a screen recorder and full-page screenshots.
- [Twofold](/projects/twofold): two-factor codes, autofill and passkeys.
- [Rowlio](/projects/rowlio): turns a web page into structured data.

## Why build Chrome extensions at all?

An extension works where the job already happens. If you manage an X account, you are already on x.com. If you need to merge two PDFs, the files are already in your browser. An extension adds the tool to that page, with no separate app to open.

There is a second reason. An extension can do its work on your own computer. That matters for privacy, which I come back to below.

[OWNER INPUT: the real reason you started. For example, the first problem you wanted to solve for yourself or the Unique Labs team, and roughly when.]

## Which extension came first?

[OWNER INPUT: confirm which extension you built first, and when it went live on the Chrome Web Store.]

[OWNER INPUT: if it was UnfollowX Pro (then called X Mass Unfollow), say what the first version did and what you changed after people used it.]

What I can say from the current version is how UnfollowX Pro behaves. It finds accounts that do not follow you back and unfollows the ones you choose. It works at a safe pace, within a daily limit you set. You can pick Safe, Balanced or Fast, or set your own numbers, and you can stop it at any moment.

## How do the extensions keep your data private?

I wanted each tool to keep as much as possible on your device. A few examples, from each product's own page and privacy policy:

- **UnfollowX Pro** keeps your lists, whitelist, scans and history in its own storage on your device. They are not sent to me or to the ad network. It does send anonymous usage statistics, which you can turn off in its settings. You can delete all of it from the dashboard, or by removing the extension.
- **Unique PDF** works in your browser, and nothing is uploaded.
- **FrameShot** is local-first, so your captures stay on your device.
- **XAICG** writes drafts privately on your own computer. It needs no sign-up and no API key.

UnfollowX Pro shows ads, and its privacy policy is open about it. The ads appear only inside the extension's own popup and dashboard, never on x.com or any other website. The ad network never receives your X account, following list, whitelist or history.

[OWNER INPUT: one or two sentences on why you chose ads for UnfollowX Pro, and whether the other extensions are free in the same way.]

## How do you build tools for X without putting accounts at risk?

The X tools share a few rules:

1. **Go slowly.** Unfollowing and following happen at a safe pace, with daily limits.
2. **Keep a person in charge.** You choose who to unfollow. In ScoreX, you can approve every reply. UniqueFarm holds each reply for review and posts with human timing and breaks.
3. **Make it easy to stop.** The tools stop when you ask.
4. **Be honest about limits.** ScoreX says plainly that it cannot guarantee follow-backs or a higher score, and that you are responsible for using it in line with X's rules.

[OWNER INPUT: how you keep up with X's rules on automation, and how you test changes before you ship them.]

## What do I use to build and ship them?

[OWNER INPUT: the languages and tools you use for the extensions (for example JavaScript or TypeScript), how you test them, and how you publish updates to the Chrome Web Store.]

[OWNER INPUT: anything you learned about Chrome Web Store review, permissions or updates that would help another developer.]

## What would I tell someone building their first extension?

Three things the nine extensions have in common, which I would keep for any new one:

- **Solve one clear problem first.** Each extension has a one-line job: unfollow, write a reply, edit a PDF, save a page as data.
- **Keep data on the device when you can.** People trust a tool more when their files and accounts never leave their computer.
- **Give the user control.** Limits, a stop button and an approval step cost little to build, and they prevent the worst mistakes.

[OWNER INPUT: one lesson of your own, in your words.]

## Where can you try them?

Each extension has its own page on this site, with a link to its website and its Chrome Web Store listing. Start from the [projects page](/projects), or see the full list on [uniquelabs.org](https://www.uniquelabs.org/products).

If you want to talk about building an extension, or about Unique Labs, [get in touch](/contact).
