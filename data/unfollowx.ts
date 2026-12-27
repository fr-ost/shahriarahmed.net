/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  UnfollowX Pro (formerly X Mass Unfollow) — the Chrome extension.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Its own website is www.unfollowx.com; the old product page on this site
 *  (/projects/x-mass-unfollow) redirects there (see next.config.ts). The
 *  privacy policy stays at /projects/x-mass-unfollow/privacy, the address the
 *  Chrome Web Store listing may link to: keep it in step with the extension.
 */

import type { BrowserExtension, LegalSection, ProductPermission } from "@/lib/types";

const support = { label: "@igfrostt on Telegram", href: "https://t.me/igfrostt" };

const permissions: ProductPermission[] = [
  {
    name: "x.com, twitter.com",
    reason: "Read your following and followers lists, and follow, unfollow, mute, unmute or remove accounts (and add them to your private list), in your own signed-in session.",
  },
  {
    name: "abs.twimg.com",
    reason: "Read X’s own app files, which describe how X’s website talks to X.",
  },
  {
    name: "storage, unlimitedStorage",
    reason: "Keep your settings, scans and history on your device.",
  },
  {
    name: "alarms",
    reason: "Schedule the next action, breaks, daily-limit pauses and the weekly check-in.",
  },
  {
    name: "scripting",
    reason: "Start working in an x.com tab that was already open, without a reload.",
  },
  {
    name: "notifications (optional)",
    reason:
      "Asked for only if you turn on desktop notifications. They are shown on your computer and nothing is sent anywhere.",
  },
];

export const unfollowX: BrowserExtension = {
  name: "UnfollowX Pro",
  formerName: "X Mass Unfollow",
  description:
    "See who doesn't follow you back on X, who unfollowed you and which accounts have gone quiet. Then unfollow the ones you choose, at a safe pace. Free, with no limits and no sign-up.",
  website: "https://www.unfollowx.com/",
  storeUrl:
    "https://chromewebstore.google.com/detail/x-twitter-mass-unfollow-t/igpjmagghnibmjkkdcgpjgpkfkpiglnl",
  icon: {
    src: "/images/products/unfollowx-pro.webp",
    alt: "UnfollowX Pro",
    width: 128,
    height: 128,
  },
};

/* ── Privacy policy of the extension ────────────────────────────────────── */
/*  Keep it in step with the full policy, www.unfollowx.com/privacy, and    */
/*  with privacy.html inside the extension.                                 */

const fullPolicy = {
  label: "Full policy on unfollowx.com",
  href: "https://www.unfollowx.com/privacy",
};

export const unfollowXPrivacyUpdated = { label: "27 December 2026", dateTime: "2026-12-27" };

export const unfollowXPrivacy: LegalSection[] = [
  {
    heading: "What the extension does",
    paragraphs: [
      "UnfollowX Pro (formerly X Mass Unfollow) helps you review the accounts you follow and your followers on X. When you choose, it can follow, unfollow, mute or unmute accounts, or remove followers. It works inside your own browser, using the X session you are already signed in to. It never asks for your X password and never signs in for you.",
      "To read your lists and carry out the actions you start, it sends requests to X itself (x.com and twitter.com) and may read X’s own app files from abs.twimg.com. If you turn on “Keep reading the accounts you unfollow”, it also adds accounts to a private list on your X account. Your X lists and action history are not sent to the developer or to the ad network.",
      "Anything that changes something on X happens only when you start it, at the pace you set. The optional weekly check-in only reads: it never unfollows, mutes or removes anyone.",
      "The extension also sends anonymous usage statistics, which you can turn off, and shows one small ad in its popup and one in its dashboard. Both are explained below. This page covers the extension only. The product website has a longer version of this policy, which also covers that website.",
    ],
    links: [fullPolicy],
  },
  {
    heading: "Stored on your device",
    paragraphs: [
      "The extension keeps the following in its own storage in your browser. If you use more than one X account, each account’s scan, whitelist, history, groups and counters are kept separately. Delete all of it at any time from Dashboard → Settings → Delete all extension data, or by removing the extension.",
    ],
    list: [
      "Settings: speed, daily limit, Keep rules, language, notification and statistics choices, keyboard shortcuts, and the weekly check-in’s day and time.",
      "Whitelist: accounts you never want unfollowed.",
      "Last scan: accounts you follow and whether they follow you back.",
      "Followers: the list from your last complete check, and the changes found between checks, with dates.",
      "First-seen dates and scan totals: when each account first appeared in a scan, and your following and follower counts over time.",
      "Saved groups, and when the accounts you follow last posted.",
      "History: accounts the extension unfollowed, followed, muted, unmuted or removed from your followers, and when. It also keeps a counter of recent actions for your daily limit.",
      "Keep-reading list: the ID and name of the private X list, if you turned that feature on.",
      "Weekly check-in: when it last ran and its summary, if you turned it on.",
      "A random install ID, your answer to the review prompt, and which “What’s new” page you have seen.",
      "The ad ID: a random ID, replaced after 24 hours.",
      "Statistics waiting to be sent: up to 200 recent events, for 72 hours at most, if statistics are on.",
    ],
  },
  {
    heading: "Imported and backup files",
    paragraphs: [
      "Lists you import are read inside your browser. Only the handles found in them are kept; the files are never uploaded.",
      "A backup is one file, made inside your browser and saved on your computer. The extension never uploads it and the developer never sees it. It contains handles from your lists, so keep it somewhere safe.",
    ],
  },
  {
    heading: "Anonymous usage statistics",
    paragraphs: [
      "The extension can send anonymous statistics, so the developer can see how many people use it, which features they use and whether those features work. There are two switches in Dashboard → Settings → Privacy.",
      "Anonymous usage stats is on by default. It sends a random install ID, the extension version, how it was installed, the browser type (Chrome, Edge or Firefox), and install, update and uninstall events. It also sends at most one active event a day, with a single count of follow and unfollow actions in the last 24 hours. A coarse country is worked out on the server from the request. The IP address itself is not stored or passed on.",
      "Share anonymous feature usage is a separate switch. It reports which screens and features are used and whether they work, as counts, ranges or choices from a fixed list. It is on for new installs, and the welcome screen says so. If you installed the extension before version 7.3.5, it stays off until you choose.",
      "Statistics go to the developer’s own server (a Cloudflare Worker), which forwards the allowed events to Google Analytics 4. Google receives the random install ID, the events, the version and the coarse country, not your IP address. Google Analytics keeps the data for 14 months at most. The server’s own copy of events waiting to be forwarded is deleted after 4 days.",
      "When Anonymous usage stats is off, no statistics are sent at all, and anything waiting is deleted. On Firefox, Firefox also asks for your permission first. If you say no, no statistics are sent, whatever the switches say.",
      "Statistics are never sold and never used for advertising. Neither switch ever sends:",
    ],
    list: [
      "your X username, handle, display name, account ID or profile picture;",
      "your following or followers lists, whitelist, history, group names or Keep-rule keywords;",
      "any post or message content, cookies or session tokens, or anything you type.",
    ],
  },
  {
    heading: "Advertising",
    paragraphs: [
      "From version 7.4.5, the popup and the dashboard each show one small ad in Chrome and Edge. The ads help pay for the extension. They appear only on the extension’s own pages and are never added to x.com or any other website. The Firefox version shows no ads.",
      "The ads come from AdsOnBread, an ad network for browser extensions run by AI Prompt Genius LLC in the United States. To show an ad and count it, AdsOnBread receives which extension it is, the ad’s format, the version of its code, and your language (the one you chose in Settings, or your browser’s). It also receives a random ID that is replaced after 24 hours, and whether an ad was seen or clicked.",
      "Like any website, AdsOnBread also receives your IP address. It says it uses it to tell your country and to prevent abuse, stores it only in a scrambled form, and removes that from its records after 24 hours (backups can hold it for up to 30 days longer).",
      "Ads are chosen by the kind of extension, the language and the country, not by who you are. AdsOnBread never receives your X account, username, lists, whitelist, history, any setting other than the language, or anything you type. There is no setting that turns the ads off. Removing the extension removes them, together with the random ID.",
    ],
    links: [{ label: "AdsOnBread privacy policy", href: "https://adsonbread.com/privacy" }],
  },
  {
    heading: "Permissions",
    paragraphs: ["Each permission the extension asks for, and why:"],
    list: permissions.map((permission) => `${permission.name}: ${permission.reason}`),
  },
  {
    heading: "Children",
    paragraphs: [
      "The extension is not directed at children under 13, and the developer does not knowingly collect personal information from children.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      "For questions about this policy or the extension, email shahriar.bmb@gmail.com or message @igfrostt on Telegram. UnfollowX Pro is independent and is not affiliated with X Corp.",
    ],
    links: [support],
  },
];
