/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  Product pages (/projects/<slug>): details of each Chrome extension.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Copied from the Unique Labs website (fr-ost/www.uniquelabs.org,
 *  `src/content/products.ts`): the short answer ("whatIs"), audience, Markdown
 *  description, features, FAQs, pricing, stage, privacy policy, cover and
 *  screenshots (`public/images/products/<slug>/`, copied to
 *  `public/images/products/screenshots/`). Keep in step with it, and with the
 *  summary data in data/products.ts.
 */

import type { ProductDetail } from "@/lib/types";

export const productDetails: Record<string, ProductDetail> = {
  "unfollowx-pro": {
    pricing: "FREE",
    stage: "AVAILABLE",
    whatIs:
      "UnfollowX Pro is a free Chrome extension for X (Twitter). It shows who doesn't follow you back, who unfollowed you and which accounts have gone quiet, then unfollows the accounts you choose at a safe pace. It is for anyone who wants a cleaner following list, and it is built by Unique Labs.",
    audience: "Anyone who wants a cleaner X (Twitter) following list",
    description:
      "UnfollowX Pro shows you who doesn't follow you back on X (Twitter), who unfollowed you, and which accounts have gone quiet. Then it unfollows the ones you choose, at a safe pace, while you keep browsing. It's free, with no limits, no sign-up and no subscription.\n\n### How it works\n\n1. Open x.com and sign in as usual.\n2. Click the extension icon and press **Scan my following**. It takes about a minute and changes nothing.\n3. Look through the results and add anyone you want to keep to the whitelist.\n4. Press **Unfollow non-followers**, or open the dashboard and choose exactly who goes.\n\n### Safe by design\n\nX restricts accounts that unfollow too quickly, so UnfollowX Pro works at a human pace: random gaps between unfollows, regular breaks and a daily limit. Choose Safe, Balanced or Fast, or set your own numbers, and stop instantly at any time.\n\nWorks with both the new and the classic X website, in English, Spanish, Portuguese (Brazil), Hindi, Indonesian, Turkish and Arabic.",
    features: [
      {
        title: "Non-followers",
        description:
          "Lists everyone you follow who doesn't follow you back. Unfollow them all in one click, or only the ones you pick.",
      },
      {
        title: "Who unfollowed you",
        description: "Each scan shows who left, who's new and who you haven't followed back yet.",
      },
      {
        title: "Inactive accounts",
        description:
          "Finds accounts that haven't posted in 30 days, 90 days, 6 months or a year, and accounts without a blue check.",
      },
      {
        title: "Whitelist & rules",
        description:
          "Keep the people you care about, plus whole groups such as verified, private or recently followed accounts.",
      },
      {
        title: "Choose exactly who goes",
        description:
          "Search, filter, save selections as groups, export to CSV or import a list of handles.",
      },
      {
        title: "Safe pacing",
        description:
          "Random gaps, regular breaks and a daily limit; it keeps working in the background and stops instantly when you ask.",
      },
      {
        title: "Undo mistakes",
        description: "Follow people back, or re-follow anyone you removed by mistake from History.",
      },
      {
        title: "Free & private",
        description: "No limits, no sign-up and no subscription.",
      },
    ],
    privacyPolicy: "https://www.unfollowx.com/privacy",
    cover: {
      src: "/images/products/covers/unfollowx-pro.webp",
      alt: "UnfollowX Pro: unfollow everyone who doesn't follow you back",
      width: 1400,
      height: 560,
    },
    screenshots: [
      {
        src: "/images/products/screenshots/unfollowx-pro-1.webp",
        alt: "Unfollowing non-followers with UnfollowX Pro",
        width: 1280,
        height: 800,
        caption: "Unfollow non-followers in one click, or pick exactly who goes",
      },
      {
        src: "/images/products/screenshots/unfollowx-pro-2.webp",
        alt: "UnfollowX Pro showing who unfollowed you",
        width: 1280,
        height: 800,
        caption: "See who unfollowed you since your last check",
      },
      {
        src: "/images/products/screenshots/unfollowx-pro-3.webp",
        alt: "UnfollowX Pro filtering inactive and non-verified accounts",
        width: 1280,
        height: 800,
        caption: "Find inactive accounts and accounts without a blue check",
      },
    ],
    faqs: [
      {
        question: "Is UnfollowX Pro free?",
        answer: "Yes. It is free, with no limits, no sign-up and no subscription.",
      },
      {
        question: "Will unfollowing get my X account restricted?",
        answer:
          "X restricts accounts that unfollow too quickly, so UnfollowX Pro works at a human pace: random gaps between unfollows, regular breaks and a daily limit. You can choose Safe, Balanced or Fast, or set your own numbers, and stop at any time.",
      },
      {
        question: "Can I keep some accounts I don't want to unfollow?",
        answer:
          "Yes. Add them to the whitelist after the scan, or open the dashboard and choose exactly who goes.",
      },
      {
        question: "Does scanning change anything on my account?",
        answer:
          "No. The scan takes about a minute and changes nothing. Nothing is unfollowed until you press Unfollow.",
      },
      {
        question: "Which languages does it support?",
        answer:
          "It works with the new and the classic X website, in English, Spanish, Portuguese (Brazil), Hindi, Indonesian, Turkish and Arabic.",
      },
    ],
    updatedAt: "2026-12-20",
  },
  growx: {
    pricing: "FREEMIUM",
    stage: "AVAILABLE",
    whatIs:
      "GrowX is an all-in-one X (Twitter) growth extension for Chrome. It combines smart auto follow, a post scheduler, an on-device AI writer, analytics, an unfollower tracker and cleanup in one tool. It is free, with an optional Premium plan, and it is built by Unique Labs.",
    audience: "Creators and brands growing on X (Twitter)",
    description:
      "GrowX is the all-in-one X (Twitter) growth tool for Chrome: smart auto follow, a post scheduler, an on-device AI writer, analytics, an unfollower tracker and cleanup, in one extension.\n\n### Free forever, with an optional Premium\n\nThe free plan includes auto follow at the Slow pace (about 100 a day), core filters, scheduling with up to 10 posts waiting, analytics for your latest 30 posts and 7 days of follower history. Premium adds the faster paces and more room, with a free 14-day trial and no credit card required.",
    features: [
      {
        title: "Smart auto follow",
        description:
          "Grow your audience from the sources you choose, with filters and safe daily paces.",
      },
      {
        title: "Post scheduler",
        description: "Queue posts and threads to go out at the right time.",
      },
      {
        title: "On-device AI writer",
        description: "Draft posts with the GrowX AI writer.",
      },
      {
        title: "Analytics",
        description: "Track followers and growth over time.",
      },
      {
        title: "Unfollower tracker",
        description: "See who unfollowed you.",
      },
      {
        title: "Cleanup",
        description: "Tidy up the accounts you follow.",
      },
    ],
    privacyPolicy: "https://www.growxapp.org/privacy",
    cover: {
      src: "/images/products/covers/growx.webp",
      alt: "GrowX: the ultimate X growth tool",
      width: 1400,
      height: 560,
    },
    screenshots: [
      {
        src: "/images/products/screenshots/growx-1.webp",
        alt: "GrowX dashboard overview",
        width: 1280,
        height: 614,
        caption: "Your growth at a glance",
      },
      {
        src: "/images/products/screenshots/growx-2.webp",
        alt: "GrowX smart auto follow",
        width: 1280,
        height: 560,
        caption: "Smart auto follow at a safe pace",
      },
      {
        src: "/images/products/screenshots/growx-3.webp",
        alt: "GrowX analytics",
        width: 1280,
        height: 560,
        caption: "Analytics and insights",
      },
    ],
    faqs: [
      {
        question: "Is GrowX free?",
        answer:
          "Yes, the free plan is free forever. It includes auto follow at the Slow pace (about 100 a day), core filters, scheduling with up to 10 posts waiting, analytics for your latest 30 posts and 7 days of follower history.",
      },
      {
        question: "What does GrowX Premium add?",
        answer:
          "Premium adds the faster paces and more room. New accounts can try it free for 14 days, and no credit card is required.",
      },
      {
        question: "What tools are included?",
        answer:
          "Smart auto follow, a post scheduler, an on-device AI writer, analytics, an unfollower tracker and cleanup.",
      },
    ],
    updatedAt: "2026-12-22",
  },
  "unique-pdf": {
    pricing: "FREE",
    stage: "AVAILABLE",
    whatIs:
      "Unique PDF is a free PDF editor for Chrome with 20 PDF tools in a full-tab app. It includes Unique AI, which lets you chat with any PDF and get a summary, with answers linked to the pages they come from. It is built by Unique Labs.",
    description:
      "Unique PDF brings 20 PDF tools into a full-tab application, including **Unique AI**: chat with any PDF (answers link to the pages they come from) and get an AI summary.\n\nEvery file is processed in your browser: nothing is uploaded, there is no account, no quota, no watermark and no tracking. It keeps working offline once installed.",
    features: [
      {
        title: "Unique AI",
        description:
          "Chat with any PDF, with clickable page citations, and get key points and a TL;DR summary.",
      },
      {
        title: "Organize",
        description: "Merge, split, reorder, rotate, delete and extract pages.",
      },
      {
        title: "Convert",
        description: "Compress PDFs, turn images into PDFs and PDFs into images.",
      },
      {
        title: "Edit & sign",
        description: "Add text, drawings, highlights, shapes and images; sign and watermark.",
      },
      {
        title: "Security",
        description: "Protect with AES-256, unlock, redact for real and edit metadata.",
      },
      {
        title: "Private by design",
        description:
          "Files never leave your device: no uploads, account, quota or watermark, and it works offline.",
      },
    ],
    cover: {
      src: "/images/products/covers/unique-pdf.webp",
      alt: "Unique PDF: the free PDF editor with AI chat",
      width: 1400,
      height: 560,
    },
    screenshots: [
      {
        src: "/images/products/screenshots/unique-pdf-1.webp",
        alt: "Chatting with a PDF in Unique PDF",
        width: 1280,
        height: 800,
        caption: "Chat with any PDF, with answers that cite their pages",
      },
      {
        src: "/images/products/screenshots/unique-pdf-2.webp",
        alt: "Unique PDF AI summary",
        width: 1280,
        height: 800,
        caption: "Instant AI summaries",
      },
      {
        src: "/images/products/screenshots/unique-pdf-3.webp",
        alt: "Unique PDF tools",
        width: 1280,
        height: 800,
        caption: "20 PDF tools, all free",
      },
    ],
    faqs: [
      {
        question: "Is Unique PDF free?",
        answer: "Yes. There is no account, no quota and no watermark.",
      },
      {
        question: "Are my PDFs uploaded anywhere?",
        answer: "No. Every file is processed in your browser and nothing is uploaded.",
      },
      {
        question: "Can I chat with a PDF?",
        answer:
          "Yes. Unique AI lets you chat with any PDF and get an AI summary, and its answers link to the pages they come from.",
      },
      {
        question: "Does it work offline?",
        answer: "Yes. It keeps working offline once installed.",
      },
    ],
    updatedAt: "2026-12-20",
  },
  frameshot: {
    pricing: "FREE",
    stage: "AVAILABLE",
    whatIs:
      "FrameShot is a free, local-first Chrome extension for screenshots and screen recording. It captures full pages or parts of a page, records your screen, and lets you annotate, blur and export, with a full FrameShot Studio app in its own tab. It is built by Unique Labs.",
    description:
      "FrameShot is a local-first Chrome extension for capturing, recording, editing, organising and exporting what's on your screen. It pairs a quick-capture toolbar popup with **FrameShot Studio**: a full application that opens in its own tab.\n\nEvery feature is available to everyone: no paid plans, subscriptions, watermarks, time limits, accounts, ads or locked features. Screenshots and recordings stay on your device.",
    features: [
      {
        title: "Full-page capture",
        description:
          "Scroll-and-stitch the whole page, with sticky headers placed once and lazy-loaded content loaded first.",
      },
      {
        title: "Area, element & panel",
        description:
          "Capture the visible area, a selection, any page element or the full content of a scrolling panel.",
      },
      {
        title: "Screen recorder",
        description:
          "Record a tab, a window or the whole screen with tab audio, microphone and a camera bubble.",
      },
      {
        title: "MP4, WebM & GIF",
        description: "Export recordings from 720p to 4K, or trim them into a GIF.",
      },
      {
        title: "Annotate & blur",
        description: "Edit captures in FrameShot Studio before you share them.",
      },
      {
        title: "Free & local",
        description: "No watermark, no sign-up and no limits. Everything stays on your device.",
      },
    ],
    cover: {
      src: "/images/products/covers/frameshot.webp",
      alt: "FrameShot: free screen recorder and full-page screenshot",
      width: 1400,
      height: 560,
    },
    screenshots: [
      {
        src: "/images/products/screenshots/frameshot-1.webp",
        alt: "FrameShot capture",
        width: 1280,
        height: 800,
      },
      {
        src: "/images/products/screenshots/frameshot-2.webp",
        alt: "FrameShot editor",
        width: 1280,
        height: 800,
      },
      {
        src: "/images/products/screenshots/frameshot-3.webp",
        alt: "FrameShot Studio",
        width: 1280,
        height: 800,
      },
    ],
    faqs: [
      {
        question: "Is FrameShot free?",
        answer:
          "Yes. Every feature is available to everyone, with no paid plans, subscriptions, watermarks, time limits, accounts, ads or locked features.",
      },
      {
        question: "Where are my screenshots and recordings stored?",
        answer: "On your device. FrameShot is local-first.",
      },
      {
        question: "Which video formats can I export?",
        answer: "MP4, WebM and GIF.",
      },
    ],
    updatedAt: "2026-12-20",
  },
  twofold: {
    pricing: "FREE",
    stage: "AVAILABLE",
    whatIs:
      "Twofold is a free two-factor authenticator for Chrome. It gives you TOTP, HOTP and Steam Guard codes in one click, smart autofill that only matches a service's real domains, and a built-in passkey authenticator. It is built by Unique Labs.",
    description:
      "Twofold puts your two-factor codes one click away: TOTP, HOTP and Steam Guard codes, smart autofill that only matches a service's real domains, and a built-in passkey authenticator, all in one Chrome extension.\n\nBackups are password-encrypted, and sync through Chrome Sync or Google Drive is end-to-end encrypted with your master password. Free forever, with no ads, no tracking and no runtime dependencies.",
    features: [
      {
        title: "Codes",
        description: "TOTP, HOTP and Steam Guard, with live countdowns and one-click copy.",
      },
      {
        title: "Smart autofill",
        description: "Detects 2FA fields and fills the right code.",
      },
      {
        title: "Phishing-resistant",
        description:
          "Known services only match their real domains, so look-alike sites never get your codes.",
      },
      {
        title: "Passkeys",
        description: "A built-in FIDO2/WebAuthn authenticator that works on any site.",
      },
      {
        title: "Easy import",
        description:
          "Scan a QR code or import from Google Authenticator, Aegis, 2FAS, Bitwarden and more.",
      },
      {
        title: "Encrypted backup & sync",
        description:
          "Password-encrypted backups, plus end-to-end encrypted Chrome Sync or Google Drive.",
      },
    ],
    cover: {
      src: "/images/products/covers/twofold.webp",
      alt: "Twofold: 2FA codes, autofill and passkeys",
      width: 1400,
      height: 560,
    },
    screenshots: [
      {
        src: "/images/products/screenshots/twofold-1.webp",
        alt: "Twofold codes dashboard",
        width: 1280,
        height: 800,
        caption: "All your codes, one click away",
      },
      {
        src: "/images/products/screenshots/twofold-2.webp",
        alt: "Twofold autofilling a 2FA field",
        width: 1280,
        height: 800,
        caption: "Smart autofill that ignores fake sites",
      },
      {
        src: "/images/products/screenshots/twofold-3.webp",
        alt: "Twofold passkeys",
        width: 1280,
        height: 800,
        caption: "Passkeys on any site",
      },
    ],
    faqs: [
      {
        question: "Is Twofold free?",
        answer: "Yes. It is free forever, with no ads and no tracking.",
      },
      {
        question: "Which code types does Twofold support?",
        answer: "TOTP, HOTP and Steam Guard codes, plus a built-in passkey authenticator.",
      },
      {
        question: "How does autofill protect me from fake sites?",
        answer:
          "Smart autofill only matches a service's real domains, so codes are not filled in on look-alike sites.",
      },
      {
        question: "How are backups and sync protected?",
        answer:
          "Backups are password-encrypted, and sync through Chrome Sync or Google Drive is end-to-end encrypted with your master password.",
      },
    ],
    updatedAt: "2026-12-20",
  },
  rowlio: {
    pricing: "FREE",
    stage: "AVAILABLE",
    whatIs:
      "Rowlio is a free web scraper and data extractor for Chrome. It turns tables, product listings, search results, links, images and contact details into clean rows that you can export to CSV, Excel, JSON and more, with no code required. It is built by Unique Labs.",
    audience: "Anyone who needs data from web pages in a spreadsheet, no code required",
    description:
      "Rowlio turns tables, product listings, search results, links, images, contact details and page metadata into clean rows you can review, tidy up and export to CSV, Excel, JSON, JSON Lines, TSV, Markdown or HTML.\n\nEverything happens inside your browser: no account, no server, no usage limits and no premium tier.\n\n### From page to file in three steps\n\n1. Open a page and let Rowlio show what it contains: tables, lists, links and images.\n2. Click one item and Rowlio finds the similar ones, with the fields inside them. Or use CSS selectors and XPath for full control.\n3. Review and clean the rows, then export them in the format you need.\n\nPagination, infinite scroll and batch runs over a list of URLs are always started by you and bounded, with progress and a Stop button.",
    features: [
      {
        title: "Tables, done properly",
        description:
          "Finds every table on a page and handles multi-row headers, merged cells and nested tables.",
      },
      {
        title: "Visual selector",
        description:
          "Click one item and Rowlio finds the similar ones and their fields: title, price, image, link, rating and more.",
      },
      {
        title: "CSS & XPath",
        description:
          "Advanced selectors with validation, match counts, previews and on-page highlighting.",
      },
      {
        title: "Pagination & infinite scroll",
        description:
          "Follow next links, page numbers or your own selector. Always user-started, bounded and stoppable.",
      },
      {
        title: "Batch URLs",
        description:
          "Run one extraction over a list of pages you supply; every row records the page it came from.",
      },
      {
        title: "Clean before you export",
        description:
          "Edit, sort, filter, remove duplicates, split and combine columns, with full undo and redo.",
      },
      {
        title: "Links, images & contacts",
        description:
          "Extract links, images, email addresses, phone numbers, social profiles, metadata and structured data.",
      },
      {
        title: "Export anywhere",
        description: "CSV, XLSX, JSON, JSON Lines, TSV, Markdown, HTML or the clipboard.",
      },
      {
        title: "100% local",
        description: "No account, no server and no limits. Your data never leaves your browser.",
      },
    ],
    privacyPolicy: "https://rowlio.uniquelabs.org/privacy",
    cover: {
      src: "/images/products/covers/rowlio.webp",
      alt: "Rowlio: turn any webpage into structured data",
      width: 1400,
      height: 560,
    },
    screenshots: [
      {
        src: "/images/products/screenshots/rowlio-1.webp",
        alt: "Rowlio home screen showing what a page contains",
        width: 1280,
        height: 800,
        caption: "See what a page contains the moment you open it",
      },
      {
        src: "/images/products/screenshots/rowlio-2.webp",
        alt: "Rowlio visual selector on a product listing",
        width: 1280,
        height: 800,
        caption: "Click one item: Rowlio finds the rest",
      },
      {
        src: "/images/products/screenshots/rowlio-3.webp",
        alt: "Rowlio export dialog",
        width: 1280,
        height: 800,
        caption: "Export to CSV, Excel, JSON and more",
      },
    ],
    faqs: [
      {
        question: "Is Rowlio free?",
        answer: "Yes. There are no usage limits and no premium tier.",
      },
      {
        question: "Which formats can I export to?",
        answer: "CSV, Excel, JSON, JSON Lines, TSV, Markdown and HTML.",
      },
      {
        question: "Do I need to write code?",
        answer:
          "No. Click one item and Rowlio finds the similar ones. CSS selectors and XPath are there if you want full control.",
      },
      {
        question: "Can Rowlio follow pagination?",
        answer:
          "Yes. Pagination, infinite scroll and batch runs over a list of URLs are always started by you and bounded, with progress and a Stop button.",
      },
    ],
    updatedAt: "2026-12-22",
  },
  scorex: {
    pricing: "UNSPECIFIED",
    stage: "BETA",
    whatIs:
      "ScoreX is a Chrome extension that helps you grow your influencer score on X (Twitter). It drafts short replies, in your own voice, to the accounts you choose, and you approve them or let it run within strict limits. It is in invite-only early access, and it is built by Unique Labs.",
    audience: "People growing their influencer and smart-follower scores on X (Twitter)",
    description:
      "ScoreX helps you grow your influencer score on X (Twitter) by showing up in the right conversations, every day, in your own voice. Influencer and smart-follower scores rise when respected accounts notice and follow you. ScoreX makes that work steady and manageable.\n\n### Four steps, then it runs every day\n\n1. **Pick your targets.** Paste usernames or import a CSV.\n2. **ScoreX watches for posts.** When a target posts, it drafts a short reply that adds something the author would want to answer.\n3. **You approve.** Edit, skip or approve each draft, or switch to Full auto and it posts inside your daily limits.\n4. **Track follow-backs.** See who followed back, after how many replies, and which tones work best.\n\n### Careful by default\n\nScoreX runs in your own logged-in X tab and never asks for your password. Review mode is the default, with hard daily caps, human-like pacing and breaks. It stops on X warnings such as a captcha or rate limit.\n\n### Good to know\n\nScoreX is invite only for now and needs a license key from Unique Labs. Replies are written with your own OpenAI API key. It cannot guarantee follow-backs or a higher score, and you are responsible for using it in line with X's rules. ScoreX is not affiliated with or endorsed by X Corp.",
    features: [
      {
        title: "Replies worth answering",
        description:
          "Each reply takes one clear approach: a sharp question, an honest doubt or a concrete example. Weak drafts are rewritten.",
      },
      {
        title: "In your voice",
        description:
          "Replies follow your tone prompt and learn from your edits. No generic praise, no invented facts.",
      },
      {
        title: "You approve",
        description: "Review mode by default: nothing posts until you approve it.",
      },
      {
        title: "Spend replies where they pay off",
        description:
          "Follows an account before replying, stops once it follows back, and skips accounts that almost never do.",
      },
      {
        title: "Score tracking",
        description:
          "Your TwitterScore, Sorsa, Ethos and Moni scores over time, and the scores of your targets.",
      },
      {
        title: "Smart follower finder",
        description:
          "Scan big accounts for their smart followers and add the best ones as targets.",
      },
      {
        title: "Learns what works",
        description: "Stats by tone, model and tier show which replies bring follow-backs.",
      },
      {
        title: "Your data stays with you",
        description:
          "Targets, history and keys stay in your browser, with real cost tracking for your OpenAI usage.",
      },
    ],
    privacyPolicy: "https://scorex.uniquelabs.org/privacy",
    cover: {
      src: "/images/products/covers/scorex.webp",
      alt: "ScoreX: get followed back by the accounts that move your score",
      width: 1400,
      height: 560,
    },
    screenshots: [
      {
        src: "/images/products/screenshots/scorex-1.webp",
        alt: "ScoreX scores screen with score history",
        width: 1280,
        height: 800,
        caption: "Watch your score over time (sample data)",
      },
      {
        src: "/images/products/screenshots/scorex-2.webp",
        alt: "ScoreX safety settings with daily limits",
        width: 1280,
        height: 800,
        caption: "Hard limits, pacing and a risk estimate (sample data)",
      },
      {
        src: "/images/products/screenshots/scorex-3.webp",
        alt: "ScoreX follow-back history",
        width: 1280,
        height: 800,
        caption: "See who followed back (sample data)",
      },
    ],
    faqs: [
      {
        question: "How do I get ScoreX?",
        answer: "ScoreX is invite only for now and needs a license key from Unique Labs.",
      },
      {
        question: "Does ScoreX post without my approval?",
        answer:
          "Not by default. Review mode is the default: you edit, skip or approve each draft. You can switch to Full auto, which posts inside your daily limits.",
      },
      {
        question: "Can ScoreX guarantee follow-backs?",
        answer:
          "No. It cannot guarantee follow-backs or a higher score, and you are responsible for using it in line with X's rules.",
      },
      {
        question: "Is ScoreX affiliated with X?",
        answer: "No. ScoreX is not affiliated with or endorsed by X Corp.",
      },
    ],
    updatedAt: "2026-12-20",
  },
  xaicg: {
    pricing: "FREE",
    stage: "BETA",
    whatIs:
      "XAICG (X AI Comment/Reply Generator for Twitter) is a free Chrome extension that writes replies, questions, posts and threads for X in your own voice. It is free and unlimited, needs no sign-up or API key, and writes drafts privately on your own computer. It is built by Unique Labs.",
    description:
      'XAICG is a free AI reply generator for X (Twitter). It adds an **AI Reply** button to every post, writes a comment that sounds like you, and types it into the reply box so you can read it, edit it and post it yourself. Free forever, with no daily limit, no sign-up and no API key.\n\n### Free, unlimited and private\n\nMost AI writing tools send your text to a server and pay for every request, so they limit you or charge you. XAICG\'s AI runs on your own computer instead. A draft costs nothing to make, so there are no plans, no credits, no trial and no ads. Because the writing happens on your device, the post you answer, your persona and your drafts never leave your computer.\n\n### How it works\n\n1. Add XAICG to Chrome.\n2. Press **Set up** once. The AI model is downloaded to your computer, which takes a few minutes.\n3. Open x.com. Every post now has an **AI Reply** button and a **Question** button.\n4. Click one. A draft appears in X\'s reply box. Change anything you like and press Reply.\n\nNothing is ever posted for you.\n\n### What you can do\n\n- Reply to any post with one click; each click brings back several drafts, and "Try another" steps through them\n- Ask one short, specific question about a post. Generic questions like "Thoughts?" are filtered out\n- Pick a tone (casual, witty, supportive, skeptical, analytical, blunt, technical or professional) or let Auto fit the post\n- Copy a line for a quote post\n- Write original posts in three lengths, turn one idea into a thread of three to eight posts, or rewrite a draft of your own while keeping your facts, names and links\n- Write in English, Spanish, German, French or Japanese, or match the language of each post\n\n### Sounds like you\n\nXAICG avoids the usual signs of machine writing: no generic praise, no hype words, no hashtags or links you did not ask for, no summarizing the post back to its author. Describe your voice in your own words or start from a preset, and choose a default tone, reply length and emoji preference. It remembers your last 30 drafts on your computer so new ones do not repeat themselves.\n\n### What your computer needs\n\nBecause the AI runs on your own computer, it needs a reasonably capable one: desktop Google Chrome on Windows 10 or 11, macOS 13 or later, Linux or a Chromebook Plus; about 22 GB of free disk space; and a graphics card with more than 4 GB of memory, or 16 GB of memory and 4 processor cores. The settings page tells you straight away whether your computer can run it. Phones and tablets are not supported.\n\n### Good to know\n\nXAICG reads only the post you click (never your messages, followers or password), and it cannot post, like or follow for you. To count how many people use it, it reports only that an install exists and how many drafts of each kind it wrote, never what they say. XAICG is an independent product and is not affiliated with or endorsed by X Corp.',
    features: [
      {
        title: "Free and unlimited",
        description:
          "Free forever, with every feature included. No plans, no credits, no trial, no ads and no daily limit.",
      },
      {
        title: "Private by design",
        description:
          "Drafts are written on your own computer. The post, your persona and your drafts never leave it.",
      },
      {
        title: "No sign-up, no API key",
        description: "Install it, press Set up once, and start replying.",
      },
      {
        title: "One click on any post",
        description:
          "AI Reply and Question buttons sit on every post; the draft lands in X's own reply box.",
      },
      {
        title: "A tone for the moment",
        description:
          "Auto fits each post, or pick casual, witty, supportive, skeptical, analytical, blunt, technical or professional.",
      },
      {
        title: "Posts, threads and rewrites",
        description:
          "The toolbar popup turns a rough idea into posts or a thread, and tightens drafts you wrote.",
      },
      {
        title: "Sounds like you",
        description:
          "No generic praise, hype words or invented hashtags; your voice, tone, length and emoji settings apply to everything.",
      },
      {
        title: "You stay in control",
        description: "Nothing is ever posted for you. A copy-only mode never touches the page.",
      },
    ],
    privacyPolicy: "https://xaicg.uniquelabs.org/privacy",
    support: "https://xaicg.uniquelabs.org/support",
    cover: {
      src: "/images/products/covers/xaicg.webp",
      alt: "XAICG: free AI replies for X, in your own voice",
      width: 1400,
      height: 560,
    },
    screenshots: [
      {
        src: "/images/products/screenshots/xaicg-1.webp",
        alt: "XAICG drafting a reply into the reply box on a sample timeline",
        width: 1280,
        height: 800,
        caption: "Reply on X in your own voice (sample timeline)",
      },
      {
        src: "/images/products/screenshots/xaicg-2.webp",
        alt: "XAICG tone menu with casual, witty, supportive and more",
        width: 1280,
        height: 800,
        caption: "A tone for every moment (sample timeline)",
      },
      {
        src: "/images/products/screenshots/xaicg-3.webp",
        alt: "XAICG compose window writing posts and a thread",
        width: 1280,
        height: 800,
        caption: "Posts and threads from a rough idea",
      },
      {
        src: "/images/products/screenshots/xaicg-4.webp",
        alt: "XAICG voice settings: tone, reply length, language, emoji and persona",
        width: 1280,
        height: 800,
        caption: "Make it sound like you",
      },
      {
        src: "/images/products/screenshots/xaicg-5.webp",
        alt: "XAICG settings showing it is ready, free and unlimited",
        width: 1280,
        height: 800,
        caption: "Free, unlimited, and on your computer",
      },
    ],
    faqs: [
      {
        question: "Is XAICG really free?",
        answer:
          "Yes. It is free forever, with every feature included, no daily limit, no sign-up and no API key.",
      },
      {
        question: "Does XAICG post for me?",
        answer: "No. It only writes drafts. You read each one and press Reply yourself.",
      },
      {
        question: "Why does XAICG download something?",
        answer:
          "The AI model has to be on your computer to write there. It is downloaded once, when you press Set up.",
      },
      {
        question: "Which languages does it write in?",
        answer:
          "English, Spanish, German, French and Japanese. You can pick one or have it match the language of each post.",
      },
    ],
    updatedAt: "2026-12-20",
  },
  uniquefarm: {
    pricing: "UNSPECIFIED",
    stage: "PRIVATE",
    whatIs:
      "UniqueFarm is a private Chrome side panel for X (Twitter) by Unique Labs. It reads a post, writes a reply in your voice with your own OpenAI key, and posts it with human timing, breaks and a review hold. It is proprietary software for private use.",
    description:
      "**Proprietary and private.** UniqueFarm is proprietary software for private use. No external license is sold separately right now.\n\nUniqueFarm is a Chrome side-panel for X (Twitter). It reads the real post (text, images, quoted tweets and linked articles), writes a reply in your voice with your own OpenAI key, and posts it with human timing, breaks and a review hold. You can stop everything in one click.\n\n### Four tools, one voice\n\n- **Automate.** Paste post links and press Start. It cleans and de-duplicates the list, opens each post in its own tab, likes, reads, writes and posts. One slider mixes short replies, deeper takes and genuine questions.\n- **Reply Guy.** Answers everyone under your own post: likes each comment and replies as the author, skipping your own replies and anyone you already answered.\n- **KOL Engage.** Give it profile links. It finds their recent original posts and likes, bookmarks, reposts or comments on them, never on their replies or threads.\n- **Home Feed.** Works your For-you feed with one comment per top-level post, skipping ads, your own posts and anything already done.\n\nPrefer to stay hands-on? Manual **REP · D · QS · RG** buttons on every post draft a reply, a deeper take, a question or an author reply. You read it, you press Post.\n\n### Built to behave\n\n- **Stop means stop.** Every tool halts within a second, the comment being written is cancelled before it posts, and a stopped run never resumes by itself.\n- **Review hold.** The finished comment sits in the box for a few seconds so you can read or edit it first.\n- **Never the wrong box.** Replies go through the post's own reply composer; if it does not open, the item is skipped.\n- **Human timing.** Random read time, randomized delays and breaks after every batch.\n- **Dedup memory.** It remembers every post it commented on, so nothing is answered twice.\n- **Cost guard.** Hard caps on daily and monthly OpenAI spend.\n\n### Good to know\n\nUniqueFarm is proprietary software for private use. The extension is live on the Chrome Web Store, but it only unlocks with an access key, and license sales have not started yet. No external license is sold separately right now. It works with your own OpenAI API key, and replies are billed to that OpenAI account. Your key, settings, reply history and dedup memory stay on your device; the extension never asks for your X password. It needs Chrome 116 or newer.",
    features: [
      {
        title: "Automate",
        description:
          "Paste links, press Start. Mix short replies, deeper takes and genuine questions with one slider.",
      },
      {
        title: "Reply Guy",
        description: "Answer everyone under your own post, skipping anyone you already answered.",
      },
      {
        title: "KOL Engage",
        description:
          "Like, bookmark, repost or comment on the recent original posts of the creators you choose.",
      },
      {
        title: "Home Feed",
        description:
          "Work your For-you feed, one comment per top-level post, skipping ads and your own posts.",
      },
      {
        title: "Human timing",
        description:
          "Random read time, randomized delays, breaks after every batch and a review hold before posting.",
      },
      {
        title: "Dedup memory",
        description:
          "Remembers every post it commented on and survives reinstalls. Export, import or sync it.",
      },
      {
        title: "Stats and cost guard",
        description:
          "Live progress, per-tool stats, token usage and daily or monthly spend caps on your OpenAI key.",
      },
      {
        title: "A real Stop button",
        description: "One click halts every tool within a second, and nothing more gets posted.",
      },
    ],
    privacyPolicy: "https://farm.uniquelabs.org/privacy",
    cover: {
      src: "/images/products/covers/uniquefarm.webp",
      alt: "UniqueFarm: grow on X without sounding like a bot",
      width: 1400,
      height: 560,
    },
    screenshots: [
      {
        src: "/images/products/screenshots/uniquefarm-1.webp",
        alt: "UniqueFarm's tools: Automate, Reply Guy, KOL Engage, Home Feed and more",
        width: 1280,
        height: 800,
        caption: "Four tools, one voice",
      },
      {
        src: "/images/products/screenshots/uniquefarm-2.webp",
        alt: "UniqueFarm safety controls: stop, pause, review hold, breaks and cost guard",
        width: 1280,
        height: 800,
        caption: "Built to behave: stop, pause, review hold and cost guard",
      },
      {
        src: "/images/products/screenshots/uniquefarm-3.webp",
        alt: "Table of OpenAI models supported by UniqueFarm",
        width: 1280,
        height: 800,
        caption: "Bring your own OpenAI key and pick a model",
      },
      {
        src: "/images/products/screenshots/uniquefarm-4.webp",
        alt: "UniqueFarm setup in four steps: install, unlock, add your OpenAI key, run",
        width: 1280,
        height: 800,
        caption: "Two minutes to the first comment",
      },
    ],
    faqs: [
      {
        question: "Can I buy a UniqueFarm license?",
        answer:
          "Not yet. UniqueFarm is live on the Chrome Web Store, but it only unlocks with an access key, and license sales have not started.",
      },
      {
        question: "Do I need an OpenAI account?",
        answer:
          "Yes. It works with your own OpenAI API key, and replies are billed to that OpenAI account.",
      },
    ],
    updatedAt: "2026-12-20",
  },
};
