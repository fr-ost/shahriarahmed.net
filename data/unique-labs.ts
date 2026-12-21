/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  Unique Labs: services, journey, partners and company facts.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Imported from the company website (www.uniquelabs.org; repository
 *  fr-ost/www.uniquelabs.org): `src/content/service-pages.ts` and
 *  `capabilities.ts` (services), `milestones.ts` (journey), `partnerships.ts`
 *  (partner count and Tier 1 partners), `team.ts` (leadership) and
 *  `company.ts` and the /press page (facts). Text is as published there;
 *  the summary and FAQ at the end only restate those facts. Keep this file
 *  in step with the company website.
 */

import type { FaqItem, Milestone, Partner, TeamMember, UniqueLabsService } from "@/lib/types";
import { extensionsInWords } from "./products";

/** The company website. Its Organization node is `${companySite}/#organization`. */
export const companySite = "https://www.uniquelabs.org";

/** A page of the company website. */
export const companyPage = (path: string) => `${companySite}${path}`;

/* ── Facts (company.ts, /press) ─────────────────────────────────────────── */

export const companyFacts = {
  founded: "2019",
  headquarters: {
    street: "#942, Shakila Tower, Ashkona (Uchartek Water Pump Road), Dakshinkhan",
    city: "Dhaka",
    postalCode: "1230",
    country: "Bangladesh",
    countryCode: "BD",
  },
  email: "contact@uniquelabs.org",
  linkedin: "https://www.linkedin.com/company/u-l",
  /** The press kit's standard description ("You are welcome to quote this paragraph"). */
  boilerplate:
    "Unique Labs is a Web3 growth and software company based in Dhaka, Bangladesh, founded in 2019 by a group of friends who started out hunting airdrops. We offer KOC and KOL campaigns, consultancy, digital marketing and blockchain development, helping brands and Web3 projects build, launch and grow. We also build our own Chrome extensions, including UnfollowX Pro, GrowX, Unique PDF, FrameShot, Twofold, Rowlio, ScoreX and XAICG.",
  vision:
    "A trusted partner for brands and Web3 projects, and a recognizable technology brand built at the intersection of technology, AI and experimentation.",
  pages: {
    services: companyPage("/services"),
    products: companyPage("/products"),
    partnerships: companyPage("/partnerships"),
    journey: companyPage("/journey"),
    team: companyPage("/team"),
    press: companyPage("/press"),
    contact: companyPage("/contact"),
  },
} as const;

/** Partner counts (partnerships.ts). Copy on this site reads them from here. */
export const partnerStats = {
  total: 243,
  tier1: 38,
  /** When the company last brought the list up to date. */
  updated: { dateTime: "2026-11-22", label: "November 2026" },
  note: "Names belong to their owners. Unique Labs lists campaigns it took part in as ambassadors, KOC or KOL partners, or campaign partners.",
} as const;

/* ── Leadership (team.ts) ───────────────────────────────────────────────── */

export const leadership: TeamMember[] = [
  {
    name: "Abrar Hamim",
    position: "Founder & CEO",
    profile: companyPage("/team/abrar-hamim"),
  },
  {
    name: "Shahriar Ahmed",
    position: "Co-Founder & COO",
    profile: companyPage("/team/shahriar-ahmed"),
  },
  {
    name: "Nazrul Islam Jibon",
    position: "Head of Growth & Strategy",
    profile: companyPage("/team/nazrul-islam-jibon"),
  },
  {
    name: "Mahfuz Allum",
    position: "Head of Partnerships & PR",
    profile: companyPage("/team/mahfuz-allum"),
  },
  {
    name: "Abrar Hossain Ayan",
    position: "Head of Marketing & BD",
    profile: companyPage("/team/abrar-hossain-ayan"),
  },
];

/** The company's founder, alongside the co-founder this site is about. */
export const founder = leadership[0];

/* ── Services (service-pages.ts; the first four are the core services) ──── */

export const services: UniqueLabsService[] = [
  {
    title: "KOC marketing",
    description:
      "Real users and creators recommending your exchange, wallet or token to audiences that trust them.",
    icon: "sparkles",
    href: companyPage("/services/koc-marketing"),
    core: true,
  },
  {
    title: "Web3 consultancy",
    description: "Positioning, go-to-market and growth plans, and help putting them into action.",
    icon: "compass",
    href: companyPage("/services/web3-consulting"),
    core: true,
  },
  {
    title: "Digital marketing",
    description:
      "Social media, content, community and campaigns on the channels where your audience spends its time.",
    icon: "globe",
    href: companyPage("/services/digital-marketing"),
    core: true,
  },
  {
    title: "Blockchain development",
    description:
      "Smart contracts, decentralised applications and the websites and tools around them.",
    icon: "blocks",
    href: companyPage("/services/blockchain-development"),
    core: true,
  },
  {
    title: "KOL marketing",
    description:
      "Crypto KOL and influencer campaigns on X and Telegram, matched to your audience and timed to your milestones.",
    icon: "megaphone",
    href: companyPage("/services/kol-marketing"),
  },
  {
    title: "Token launch marketing",
    description:
      "KOC and KOL campaigns, community and launchpad experience brought together around your launch date.",
    icon: "rocket",
    href: companyPage("/services/token-launch-marketing"),
  },
  {
    title: "Community management",
    description:
      "Telegram and X communities, ambassador programmes and AMAs, run by a team that grew up in Web3 communities.",
    icon: "users",
    href: companyPage("/services/community-management"),
  },
  {
    title: "Chrome extension development",
    description: `The team behind ${extensionsInWords} of its own Chrome extensions, building yours from idea to Chrome Web Store.`,
    icon: "puzzle",
    href: companyPage("/services/chrome-extension-development"),
  },
];

/* ── Journey (milestones.ts) ────────────────────────────────────────────── */
/*  Sources, as on the company website: the 2019 beginning is the founders' */
/*  own account; 2020 onwards is drawn from the team's X (Twitter) archives. */

export const journey: Milestone[] = [
  {
    date: "2019",
    title: "A group of friends, hunting airdrops",
    description:
      "Unique Labs began as a friend group, not a company. We hunted crypto airdrops and took on pay-to-work jobs together, learning how Web3 projects find their first users by being those users.",
  },
  {
    date: "2020",
    title: "Finding our way around the exchanges",
    description:
      "Our earliest crypto posts date from this year: Bitcoin, and the first campaigns around exchanges such as KuCoin, Binance and BitMart. Small tasks, small rewards, and a lot to learn.",
  },
  {
    date: "2021",
    title: "From airdrops to launchpads",
    description:
      "Airdrop season in full swing: wallet addresses, referral codes and “good project” replies. It was also the year we discovered IDO launchpads and first joined the Seedify community, which shaped much of what came next.",
  },
  {
    date: "2022",
    title: "From participants to contributors",
    description:
      "We stopped only joining communities and started helping to run them. By the end of the year one of us was speaking for the Seedify ambassador team, and wallets such as MetaMask and Trust Wallet and exchanges such as LBank had entered the picture.",
  },
  {
    date: "2023",
    title: "The Web3 gaming year",
    description:
      "Blockchain gaming took over our feeds: Seedify and Seedworld, then game launches such as BloodLoop and Storm Warfare. We went from replying to posts to writing our own threads about where Web3 games were heading.",
  },
  {
    date: "2024",
    title: "Exploring turns into a business",
    description:
      "The turning point. Around 90 of today's partners first appear in our posts this year: exchanges such as Bitget and OKX, launchpads such as Vision Launch, TrustFi and DAO Maker, and ecosystems such as Base and Galxe. We hosted our first AMAs and began working as KOL and KOC partners.",
  },
  {
    date: "2025",
    title: "Scaling up",
    description:
      "Our busiest year yet: roughly 80 more partners, and more than twice as many posts as the year before. Long-running work with LBank, Gate, Bybit, BitMEX and Bitget Wallet replaced one-off campaigns.",
  },
  {
    date: "2026",
    title: "Unique Labs today",
    description: `The same friends, now a company: KOC and consultancy services, digital marketing and blockchain development for ${partnerStats.total} partners, and ${extensionsInWords} Chrome extensions built in-house, from UnfollowX Pro and GrowX to XAICG and UniqueFarm.`,
  },
];

/* ── Partners (partnerships.ts) ─────────────────────────────────────────── */

/** Tier 1: the most active relationships, plus IDO launchpads, in the company's order. */
export const tier1Partners: Partner[] = [
  { name: "LBank", role: "Strategic Partnership" },
  { name: "Gate", role: "KOC Partner" },
  { name: "Bitget", role: "Ambassador" },
  { name: "Cheelee", role: "KOL Partner" },
  { name: "WEEX", role: "Campaign Partner" },
  { name: "Seedify", role: "Core Contributor" },
  { name: "Bybit", role: "KOC Partner" },
  { name: "BitMEX", role: "Trading Campaign Partner" },
  { name: "Galxe", role: "Quest Campaign Partner" },
  { name: "KuCoin", role: "KOL Partner" },
  { name: "Base", role: "Ecosystem Campaigns" },
  { name: "Seedworld", role: "Community Partner" },
  { name: "0G Labs", role: "Ecosystem Advocate" },
  { name: "Solana", role: "Ecosystem Campaigns" },
  { name: "MEXC", role: "Promotional Partner" },
  { name: "Bitget Wallet", role: "KOC Partner" },
  { name: "TrustFi", role: "Launchpad Partner" },
  { name: "OKX", role: "KOL Partner" },
  { name: "Persistence", role: "Ecosystem Advocate" },
  { name: "SeaFi", role: "Launchpad Partner" },
  { name: "AscendEX", role: "Campaign Partner" },
  { name: "Inference Labs", role: "Promotional Partner" },
  { name: "Binance", role: "KOC Campaigns" },
  { name: "BitMart", role: "Promotional Partner" },
  { name: "Nodepay", role: "Community Campaign" },
  { name: "Gravity", role: "Ecosystem Advocate" },
  { name: "CoinMarketCap", role: "Early-Access Community" },
  { name: "Tenset", role: "Launchpad Partner" },
  { name: "OpenPad", role: "IDO Partner" },
  { name: "BSCS", role: "IDO Partner" },
  { name: "Vision Launch", role: "Launchpad Partner" },
  { name: "CoinList", role: "Token Sale Campaigns" },
  { name: "RedKite", role: "Launchpad Partner" },
  { name: "DeXe", role: "IDO Partner" },
  { name: "Nova Labs", role: "Launchpad Partner" },
  { name: "DAO Maker", role: "IDO Partner" },
  { name: "Alpha Launcher", role: "Launchpad Partner" },
  { name: "Fjord Foundry", role: "IDO Partner" },
];

/* ── Summary on /unique-labs ────────────────────────────────────────────── */

/** Answer first: a summary that reads well on its own, e.g. when quoted. */
export const uniqueLabsInBrief = `Unique Labs is a Web3 growth and software company based in Dhaka, Bangladesh, founded in 2019. It offers KOC and KOL campaigns, token launch marketing, consultancy, digital marketing, community management and blockchain development for brands and Web3 projects; it has worked with ${partnerStats.total} partners (${partnerStats.tier1} of them Tier 1, as of ${partnerStats.updated.label}); and it makes ${extensionsInWords} Chrome extensions of its own, all developed by Shahriar Ahmed. Abrar Hamim is its Founder & CEO, and Shahriar Ahmed is its Co-Founder & COO.`;

/* ── FAQ on /unique-labs ────────────────────────────────────────────────── */
/*  Answers restate the facts above, so assistants and search engines can    */
/*  quote one answer on its own.                                             */

export const uniqueLabsFaq: FaqItem[] = [
  {
    question: "What is Unique Labs?",
    answer: `Unique Labs is a Web3 growth and software company based in Dhaka, Bangladesh. It offers KOC and KOL campaigns, consultancy, digital marketing and blockchain development, helping brands and Web3 projects build, launch and grow. It also makes ${extensionsInWords} Chrome extensions of its own, such as UnfollowX Pro, GrowX and Unique PDF, all developed by its co-founder Shahriar Ahmed.`,
  },
  {
    question: "Who founded Unique Labs, and when?",
    answer:
      "Unique Labs was founded in 2019 by a group of friends who started out hunting crypto airdrops. Abrar Hamim is its Founder & CEO, and Shahriar Ahmed (Shahriar Ahmed Tushar) is its Co-Founder & COO.",
  },
  {
    question: "Where is Unique Labs based?",
    answer:
      "In Dhaka, Bangladesh: #942, Shakila Tower, Ashkona (Uchartek Water Pump Road), Dakshinkhan, Dhaka 1230.",
  },
  {
    question: "What services does Unique Labs offer?",
    answer:
      "KOC marketing, KOL marketing, token launch marketing, Web3 consultancy, digital marketing, community management, blockchain development and Chrome extension development. Each service has its own page on www.uniquelabs.org.",
  },
  {
    question: "Which Chrome extensions has Unique Labs built?",
    answer: `It has built ${extensionsInWords}, all in-house: UnfollowX Pro, GrowX, ScoreX, XAICG and UniqueFarm for X (Twitter), and Unique PDF, FrameShot, Twofold and Rowlio for everyday work in the browser. Each one has a page on this site.`,
  },
  {
    question: "Who developed the Unique Labs Chrome extensions?",
    answer: `Shahriar Ahmed, Co-Founder & COO of Unique Labs, developed all ${extensionsInWords} of them: UnfollowX Pro, GrowX, ScoreX, XAICG, UniqueFarm, Unique PDF, FrameShot, Twofold and Rowlio. Unique Labs publishes them on the Chrome Web Store.`,
  },
  {
    question: "Who has Unique Labs worked with?",
    answer: `${partnerStats.total} partners as of ${partnerStats.updated.label}, ${partnerStats.tier1} of them Tier 1, including LBank, Gate, Bitget, Bybit, KuCoin, OKX, Seedify and Galxe. The company took part in their campaigns as an ambassador, a KOC or KOL partner, or a campaign partner. The full list is at www.uniquelabs.org/partnerships.`,
  },
  {
    question: "What does Shahriar Ahmed do at Unique Labs?",
    answer: `Shahriar Ahmed co-founded Unique Labs and is its Co-Founder & COO. Shahriar works on its services for brands and Web3 projects and developed all ${extensionsInWords} of its Chrome extensions, from UnfollowX Pro and GrowX to Unique PDF and Rowlio.`,
  },
  {
    question: "How can I contact Unique Labs?",
    answer:
      "By email at contact@uniquelabs.org, or through the contact page at www.uniquelabs.org/contact.",
  },
];
