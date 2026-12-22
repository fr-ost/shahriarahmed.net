/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  Personal projects: tools on my own GitHub, outside the Unique Labs products.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Every fact here comes from the project's README on GitHub (`repository`),
 *  and `started` and `updated` are its first and latest commits. Each project
 *  has a page at /projects/<slug>. None of the repositories has a licence, so
 *  call this "source code on GitHub", never "open source".
 *
 *  The people, balances, chats and accounts in the screenshots are made up:
 *  they were taken from copies running on demo data.
 */

import type { PersonalProject } from "@/lib/types";
import { numberWord } from "@/lib/utils";

const icon = (slug: string) => `/images/products/${slug}.webp`;
const cover = (slug: string, alt: string) => ({
  src: `/images/products/covers/${slug}.webp`,
  alt,
  width: 1400,
  height: 560,
});
const screenshot = (slug: string, n: number, alt: string, caption: string) => ({
  src: `/images/products/screenshots/${slug}-${n}.webp`,
  alt,
  width: 1280,
  height: 800,
  caption,
});

const demoData = "Every name and number in these screenshots is made up.";

export const personalProjects: PersonalProject[] = [
  {
    name: "Hisab",
    slug: "hisab",
    kind: "Personal finance app",
    seoTitle: "Hisab | Expense Tracker & Ledger App by Shahriar Ahmed",
    seoDescription:
      "Hisab, built by Shahriar Ahmed: an expense tracker for web and Android with SMS import from bKash, Nagad and Bangladeshi banks, budgets and PDF reports.",
    tagline: "Income, spending and budgets in one ledger.",
    description:
      "A personal finance ledger for income, expenses, transfers, budgets and reports, on the web and as an offline Android app. It reads bank and bKash messages, so there is less to type.",
    href: "https://github.com/fr-ost/EXPENSE-TRACKER",
    linkLabel: "Source code on GitHub",
    icon: icon("hisab"),
    platform: "Web and Android",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Kotlin"],
    languages: ["TypeScript", "Kotlin"],
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web, Android",
    started: "2026-09-28",
    updated: "2026-11-24",
    detail: {
      pricing: "UNSPECIFIED",
      stage: "AVAILABLE",
      whatIs:
        "Hisab (হিসাব, “the accounts”) is a personal finance ledger for income, expenses, transfers, budgets and recurring payments. It has a web app, and an Android app that works fully offline. It reads transaction messages from bKash, Nagad, Rocket, Upay and Bangladeshi banks and cards, so entries need little typing.",
      audience:
        "People who want to know where their money went, above all with Bangladeshi banks and mobile wallets",
      description:
        "Hisab keeps one person’s accounts in order: what came in, what went out, what moved between accounts, and what is left. The balance is never stored as a number of its own. It is worked out from the ledger, so it always matches the entries behind it.\n\n### Two apps, one backup file\n\n- **Web app.** Sign in with Google and use it on a phone or a computer. It can be installed from Chrome or Edge, or added to the iPhone home screen. Each person has a ledger nobody else can see.\n- **Android app.** It works offline, with no account and no internet permission, and keeps everything on the phone. It reads bank and wallet messages on the device.\n\nA backup from one restores into the other.\n\n### Less typing\n\nPaste a message from a bank, bKash, Nagad, Rocket or Upay, and Hisab reads the amount, the account, the type, the date and the time. It understands English and Bangla messages, and it never adds the same message twice.\n\n### Money that is counted once\n\nA transfer between two of your own accounts is not spending, unless you say it is. Support sent to family, for example, can count as an expense without being counted twice. Every expense is marked Personal or Family, and each of the two has its own monthly budget.",
      features: [
        {
          title: "Any currency",
          description:
            "Cash, bank, wallet and card accounts in any currency, added up at your own exchange rate.",
        },
        {
          title: "SMS import",
          description:
            "Reads messages from bKash, Nagad, Rocket and Upay, and alerts from more than 40 Bangladeshi banks and cards.",
        },
        {
          title: "Budgets",
          description:
            "One monthly limit for Personal and one for Family, with calm warnings at 80%, at 100% and over.",
        },
        {
          title: "Recurring entries",
          description: "Weekly, monthly or yearly payments, each posted exactly once.",
        },
        {
          title: "Reports",
          description:
            "Monthly and yearly statements as PDF (Bangla names included) or Excel, and CSV export of any filtered list.",
        },
        {
          title: "Balance updates",
          description:
            "Enter what an account really holds, and Hisab corrects for what was not recorded.",
        },
        {
          title: "Backup",
          description:
            "Download everything as one file, or keep the last ten copies in a hidden folder of your own Google Drive.",
        },
        {
          title: "PIN lock",
          description: "An optional PIN locks the app after a while without activity.",
        },
      ],
      cover: cover("hisab", "Hisab: the web dashboard and the phone layout, with made-up balances"),
      screenshots: [
        screenshot(
          "hisab",
          1,
          "Hisab overview: total balance, the month’s income and spending, and cash flow",
          "The overview: balance, the month so far and cash flow",
        ),
        screenshot(
          "hisab",
          2,
          "Hisab budgets for Personal and Family spending",
          "One budget for Personal, one for Family",
        ),
        screenshot(
          "hisab",
          3,
          "Hisab monthly report with a statement and daily spending",
          "The monthly report, ready to export",
        ),
        screenshot(
          "hisab",
          4,
          "Hisab reading bank and mobile wallet messages",
          "Importing bank and wallet messages",
        ),
        screenshot(
          "hisab",
          5,
          "Hisab list of transactions with search and filters",
          "Every entry, with search and filters",
        ),
      ],
      screenshotsNote: demoData,
      faqs: [
        {
          question: "What does Hisab mean?",
          answer: "Hisab (হিসাব) is Bangla for “the accounts”.",
        },
        {
          question: "Does Hisab work offline?",
          answer:
            "The Android app does, completely. It has no internet permission, and everything stays on the phone. The web app keeps its ledger in a database on a server.",
        },
        {
          question: "Which messages can Hisab read?",
          answer:
            "Transaction messages from bKash, Nagad, Rocket and Upay, and alerts from more than 40 Bangladeshi banks and cards, in English or Bangla.",
        },
        {
          question: "How can I use Hisab?",
          answer:
            "The source code of both apps is on GitHub. The web app runs on your own server with PostgreSQL and a Google sign-in client, and the README explains each step.",
        },
      ],
      updatedAt: "2026-12-22",
    },
  },
  {
    name: "SolHunter",
    slug: "solhunter",
    kind: "Research tool",
    seoTitle: "SolHunter | Solana Token Research Engine by Shahriar Ahmed",
    seoDescription:
      "SolHunter, built by Shahriar Ahmed, is a research engine for new Solana tokens: ten filter stages, whale signals and a short ranked list. It never trades.",
    tagline: "Research on newly launched Solana tokens.",
    description:
      "A research engine for newly launched Solana tokens. It filters out scams and manipulation in ten stages, gives a reason for every rejection and ranks a short list. It never trades.",
    href: "https://github.com/fr-ost/SOLHUNTER",
    linkLabel: "Source code on GitHub",
    icon: icon("solhunter"),
    platform: "Self-hosted web app",
    stack: ["Python", "FastAPI", "PostgreSQL", "React", "XGBoost"],
    languages: ["Python", "TypeScript"],
    applicationCategory: "FinanceApplication",
    operatingSystem: "Docker",
    started: "2026-10-31",
    updated: "2026-11-24",
    detail: {
      pricing: "UNSPECIFIED",
      stage: "AVAILABLE",
      whatIs:
        "SolHunter is a research engine for newly launched Solana tokens, starting with Pump.fun. It follows launches in real time, checks them in ten filter stages and ranks a short list, with a reason for every rejection and a source for every number. It supports decisions and does not trade: it never holds keys or signs transactions.",
      audience: "People who research new Solana tokens and want to see the reasons behind a score",
      description:
        "SolHunter looks at new Solana tokens carefully instead of quickly. It finds launches as they happen, collects data on holders, creators, buyers and liquidity, throws out what looks unsafe and ranks what is left. A day with no candidates at all is a normal result.\n\n### How a token is checked\n\n1. **Discovery.** New Pump.fun tokens arrive over a live feed from PumpPortal. DexScreener adds migrated pools, token profiles and the price of SOL.\n2. **Snapshots.** Each token is measured at 1, 3, 5, 10 and 15 minutes.\n3. **Fast safety filters.** A cheap first pass drops obvious problems before any paid data is requested.\n4. **Closer checks.** Within a budget, Helius adds the holders, the creator’s history and who funded the wallets.\n5. **The full pipeline.** Ten stages run in order, and a weighted score with penalties and a confidence level decides the ranking.\n6. **A second opinion.** A GPT model reviews only the strongest candidates, within a spending limit.\n\nHard failures are final. A liquidity pull, a developer dump or confirmed manipulation overrides momentum, whale activity and the AI review.\n\n### What happens after launch\n\nThe launch phase, the first 30 minutes, is tracked in real time. From 30 minutes to 24 hours, SolHunter looks for tokens that survive and keep growing, and from day one to day seven it applies tighter limits. After a week the token is archived.\n\n### What it is not\n\nIt is not a trading bot. Paper trading and a journal are in the dashboard as research notes, and nothing is ever executed. The machine learning models are marked experimental until they have enough labelled samples. Most new memecoins lose value, and nothing in SolHunter or on this page is financial advice.",
      features: [
        {
          title: "Ten filter stages",
          description:
            "Data quality, developer, holders, linked wallets, liquidity, buyer quality, trading pressure, momentum, manipulation and machine learning.",
        },
        {
          title: "A reason for every rejection",
          description: "Each dropped token shows why, and each number shows where it came from.",
        },
        {
          title: "Whale engine",
          description:
            "Eight signals, among them accumulation, distribution, insider selling and coordinated buying.",
        },
        {
          title: "Machine learning",
          description:
            "XGBoost models for rug risk, breakout and expected return, checked with walk-forward validation.",
        },
        {
          title: "Dashboard",
          description:
            "A React app with live updates. Every figure is tagged as verified, an estimate or a prediction.",
        },
        {
          title: "Telegram alerts",
          description: "Optional, with cooldowns and an hourly cap.",
        },
        {
          title: "Wallet tracker",
          description: "Follow wallets and see their Pump.fun and PumpSwap trades.",
        },
        {
          title: "Paper trading and journal",
          description: "Reference positions and notes for research. Nothing is executed.",
        },
      ],
      cover: cover("solhunter", "SolHunter: the eight steps from discovery to a second opinion"),
      faqs: [
        {
          question: "Does SolHunter trade or hold my keys?",
          answer:
            "No. It is decision support only. It never holds keys, signs transactions or trades.",
        },
        {
          question: "Which tokens does SolHunter cover?",
          answer:
            "Newly launched Solana tokens, Pump.fun first. It follows a token from launch until it is seven days old, then archives it.",
        },
        {
          question: "What does SolHunter need to run?",
          answer:
            "It is self-hosted: one Docker container, with PostgreSQL and Redis. A Helius key adds on-chain data, an OpenAI key adds the AI review and a Telegram bot token adds alerts. Those three are optional.",
        },
        {
          question: "Is SolHunter finished?",
          answer:
            "Every planned part is built, with automated tests. Its status page, dated 30 October 2026, says the live connections (launch data, the AI review and Telegram alerts) still had to be confirmed on a first real deployment.",
        },
        {
          question: "Is SolHunter financial advice?",
          answer:
            "No. It is a research tool. Most new memecoins lose value, and its scores and predictions are not promises.",
        },
      ],
      updatedAt: "2026-12-22",
    },
  },
  {
    name: "TG Cleaner",
    slug: "tg-cleaner",
    kind: "Telegram tool",
    seoTitle: "TG Cleaner | Telegram Chat Cleaner by Shahriar Ahmed",
    seoDescription:
      "TG Cleaner, built by Shahriar Ahmed: find inactive Telegram groups, channels and bots, then leave, archive or mute them. It runs on your own computer.",
    tagline: "Clear out Telegram groups, channels and bots.",
    description:
      "Cleans up your own Telegram chat list: find groups, channels and bots that have gone quiet, then leave, archive or mute the ones you pick. It runs on your own computer.",
    href: "https://github.com/fr-ost/TGCLEANER",
    linkLabel: "Source code on GitHub",
    icon: icon("tg-cleaner"),
    platform: "Chrome extension and local service",
    stack: ["JavaScript", "Manifest V3", "Python", "Telethon"],
    languages: ["JavaScript", "Python"],
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Windows, macOS, Linux",
    started: "2026-10-18",
    updated: "2026-11-24",
    detail: {
      pricing: "UNSPECIFIED",
      stage: "AVAILABLE",
      whatIs:
        "TG Cleaner is a tool for cleaning up your own Telegram chat list. It finds groups, channels and bots that have gone quiet, or that you have stopped reading, and lets you leave, archive or mute the ones you choose. By default it runs entirely on your computer, and private one-to-one chats are never listed or touched.",
      audience: "Telegram users with hundreds of groups, channels and bots they no longer read",
      description:
        "Years of Telegram leave behind hundreds of groups, channels and bots. TG Cleaner puts them in one table, finds the dead ones and removes the ones you pick, one at a time, showing what happened to each.\n\n### What counts as inactive\n\nYou choose. A chat can be inactive because nobody has posted in it, or because you have not read or posted in it. The limit can be 7, 30, 90 or 180 days, or any number from 1 to 3,650.\n\n### How it works\n\n1. Start the small Python service on your computer and open the dashboard, a Chrome extension.\n2. Sign in to your own Telegram account. You need your own Telegram API ID and hash, which are free.\n3. Filter the list, and select what you no longer want.\n4. Choose to leave, archive or mute. One confirmation shows the exact names.\n5. TG Cleaner handles one chat at a time and shows Telegram’s real answer for each. What failed can be tried again.\n\n### What it will not touch\n\nPrivate one-to-one chats and Saved Messages are never listed. A safety guard skips pinned chats, chats in your folders and chats where you are an admin or the owner. Any chat on the Protect list is refused every action.",
      features: [
        {
          title: "Two meanings of inactive",
          description: "No new messages in the chat, or nothing read or posted by you.",
        },
        {
          title: "Leave, archive or mute",
          description: "Leave groups and channels, remove bot chats, or just archive or mute them.",
        },
        {
          title: "Safety guard",
          description: "On by default: it skips pinned chats, chats in folders and chats you run.",
        },
        {
          title: "Looks important",
          description:
            "Before a batch runs, it flags chats you posted in during the last 30 days, read this week or have an unread mention in.",
        },
        {
          title: "Private by default",
          description:
            "No hosted account and no analytics. The phone number, code and password are never written to disk or logged.",
        },
        {
          title: "Demo mode",
          description: "Try every screen with 344 made-up chats, without contacting Telegram.",
        },
      ],
      cover: cover(
        "tg-cleaner",
        "TG Cleaner: a table of Telegram groups and channels, in demo mode",
      ),
      screenshots: [
        screenshot(
          "tg-cleaner",
          1,
          "TG Cleaner with 99 inactive chats selected and 25 skipped by the safety guard",
          "Inactive chats selected; the safety guard skipped 25",
        ),
        screenshot(
          "tg-cleaner",
          2,
          "TG Cleaner’s list of groups, channels and bots with filters",
          "Every group, channel and bot in one table",
        ),
      ],
      screenshotsNote: "Taken in demo mode: every chat and number in them is made up.",
      faqs: [
        {
          question: "Can TG Cleaner delete my private chats?",
          answer:
            "No. One-to-one chats with people and Saved Messages are never listed, so no action can reach them.",
        },
        {
          question: "Where does TG Cleaner keep my data?",
          answer:
            "On your own computer. The service there holds the Telegram session, there is no hosted account and no analytics, and your phone number, code and password are never written to disk or logged. Running it on a server such as Railway is possible, but then the session lives on that server.",
        },
        {
          question: "Is TG Cleaner on the Chrome Web Store?",
          answer:
            "No. The extension and the Python service are both on GitHub, and the extension is loaded unpacked in Chrome’s developer mode.",
        },
      ],
      updatedAt: "2026-12-22",
    },
  },
  {
    name: "SF Scrapper",
    slug: "sf-scrapper",
    kind: "Chrome extension",
    seoTitle: "SF Scrapper | X Smart Followers Tool by Shahriar Ahmed",
    seoDescription:
      "SF Scrapper, built by Shahriar Ahmed: a Chrome extension that lists the smart followers of any X account by TwitterScore and exports them to Excel or CSV.",
    tagline: "The smart followers of any X account, in a table.",
    description:
      "A Chrome extension that pulls the smart followers of any X (Twitter) account from the TwitterScore API, keeps only the scores you want and exports them to Excel, CSV or JSON.",
    href: "https://github.com/fr-ost/SF-SCRAPPER",
    linkLabel: "Source code on GitHub",
    icon: icon("sf-scrapper"),
    platform: "Chrome extension",
    stack: ["JavaScript", "Manifest V3", "IndexedDB"],
    languages: ["JavaScript"],
    applicationCategory: "BrowserApplication",
    operatingSystem: "Chrome",
    started: "2026-11-01",
    updated: "2026-11-24",
    detail: {
      pricing: "UNSPECIFIED",
      stage: "AVAILABLE",
      whatIs:
        "SF Scrapper is a Chrome extension that lists the smart followers of any X (Twitter) account. It reads them from the TwitterScore API, skips the ones below the score you set, and keeps one row per account in a database on your own computer, ready to search and export.",
      audience: "People who research which notable accounts follow a project or a person on X",
      description:
        "TwitterScore gives accounts on X a score, and its API can list the followers of a profile sorted by that score. SF Scrapper turns those lists into one clean table that you own.\n\n### How it works\n\n1. Paste your TwitterScore API key once, in Settings.\n2. Paste one or many usernames, as names, handles or links.\n3. Set a minimum score and start the scan. It runs in the background, so the popup and the dashboard can be closed.\n4. Search, clean and export the results from the Database tab.\n\n### Careful with the quota\n\nThe list arrives sorted by score, so the scan of an account stops as soon as a page falls below your minimum. Accounts that already have a completed scan are skipped and cost no requests. A rate limiter and a monthly counter keep the scan inside your plan, and it resumes by itself if Chrome restarts the extension.\n\n### One row per account\n\nThe same person found from another account, or in a later scan, updates the existing row instead of adding a second one.",
      features: [
        {
          title: "Score filter",
          description:
            "Only followers at or above your minimum score are saved. Pages below it are never fetched.",
        },
        {
          title: "Many accounts at once",
          description: "Paste a list of usernames, and several accounts are scanned in parallel.",
        },
        {
          title: "Local database",
          description:
            "Followers and scan history stay in the browser’s own storage on your computer.",
        },
        {
          title: "Export and import",
          description: "Move data as Excel (XLSX), CSV or JSON.",
        },
        {
          title: "Clean-up",
          description: "Remove saved accounts below a score, with a preview of how many will go.",
        },
        {
          title: "Few permissions",
          description:
            "The only website it can contact is twitterscore.io. There is no account and no server for the extension itself.",
        },
      ],
      cover: cover(
        "sf-scrapper",
        "SF Scrapper: the database of smart followers, with made-up accounts",
      ),
      screenshots: [
        screenshot(
          "sf-scrapper",
          1,
          "SF Scrapper’s database of smart followers, sorted by score",
          "The database: one row per account, sorted by score",
        ),
        screenshot(
          "sf-scrapper",
          2,
          "SF Scrapper’s scan form with usernames, minimum score and filters",
          "Starting a scan",
        ),
      ],
      screenshotsNote: "Every account in these screenshots is made up.",
      faqs: [
        {
          question: "Does SF Scrapper need an API key?",
          answer:
            "Yes, your own TwitterScore API key. It is stored in the extension on your computer.",
        },
        {
          question: "Where are the results kept?",
          answer:
            "In a database inside the extension, on your own computer. You can export it as XLSX, CSV or JSON, and import it again.",
        },
        {
          question: "Is SF Scrapper on the Chrome Web Store?",
          answer:
            "No. The source code is on GitHub, and the extension is loaded unpacked in Chrome’s developer mode. There is no build step.",
        },
      ],
      updatedAt: "2026-12-22",
    },
  },
  {
    name: "PDF Converter Bot",
    slug: "pdf-converter-bot",
    kind: "Telegram bot",
    seoTitle: "PDF Converter Bot | PPTX & DOCX to PDF by Shahriar Ahmed",
    seoDescription:
      "A Telegram bot by Shahriar Ahmed that turns PPTX, PPT, DOCX and DOC files into PDF with LibreOffice. The source code is on GitHub, to run yourself.",
    tagline: "PowerPoint and Word files to PDF, in Telegram.",
    description:
      "A Telegram bot that turns PowerPoint and Word files into PDF: send it a .pptx, .ppt, .docx or .doc file and it sends back the PDF. The source code is there to run yourself.",
    href: "https://github.com/fr-ost/PDFCONVERTER",
    linkLabel: "Source code on GitHub",
    icon: icon("pdf-converter-bot"),
    platform: "Telegram, self-hosted",
    stack: ["Python", "LibreOffice", "Docker"],
    languages: ["Python"],
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Telegram, Docker",
    started: "2026-07-21",
    updated: "2026-11-24",
    detail: {
      pricing: "UNSPECIFIED",
      stage: "AVAILABLE",
      whatIs:
        "PDF Converter Bot is a Telegram bot that turns PowerPoint and Word files into PDF. You send it a .pptx, .ppt, .docx or .doc file as a document, and it sends back a PDF with the same name. LibreOffice does the conversion on the server that runs the bot.",
      audience: "Anyone who wants their own document-to-PDF bot in Telegram",
      description:
        "A PDF looks the same on every device; slides and documents often do not. This bot does one job: it takes an Office file in a Telegram chat and gives back the PDF.\n\n### How it works\n\n1. Send the file as a document, up to 20 MB, which is Telegram’s limit for bots.\n2. The bot shows its progress: downloading, converting, uploading.\n3. The PDF arrives in the same chat, with the original file name.\n\n### Built to keep going\n\nEvery conversion gets its own LibreOffice profile and its own temporary folder, so a busy or locked profile cannot hang the bot. A conversion that takes longer than 180 seconds is stopped, and the chat gets a short message. The folder with the file and the PDF is deleted at the end of each run.\n\n### Running it\n\nThe Docker image installs LibreOffice and the Liberation, Noto and DejaVu fonts, so common documents look right. The only thing it needs from you is a bot token from Telegram’s @BotFather. A step-by-step guide for Railway is in the repository.",
      features: [
        {
          title: "Four formats",
          description: "PowerPoint (.pptx, .ppt) and Word (.docx, .doc) in, PDF out.",
        },
        {
          title: "Clear progress",
          description: "Each step is shown in the chat, and errors come back as a short message.",
        },
        {
          title: "Clean after each run",
          description: "The uploaded file and the PDF are deleted from the server every time.",
        },
        {
          title: "One container",
          description: "A Dockerfile with LibreOffice and the fonts included.",
        },
      ],
      cover: cover(
        "pdf-converter-bot",
        "PDF Converter Bot: PPTX, PPT, DOCX and DOC files into one PDF",
      ),
      faqs: [
        {
          question: "Which files can the bot convert?",
          answer:
            "PowerPoint files (.pptx and .ppt) and Word files (.docx and .doc), up to 20 MB each. Send them as a document, not as a photo.",
        },
        {
          question: "Can I use the bot without installing anything?",
          answer:
            "There is no public copy linked here. The source code is on GitHub, and it runs in Docker with your own bot token from @BotFather.",
        },
        {
          question: "What happens to my file?",
          answer:
            "It is converted in a temporary folder on the server that runs the bot, and that folder is deleted when the run ends.",
        },
      ],
      updatedAt: "2026-12-22",
    },
  },
];

/** How many there are, in words ("five"), so copy never goes stale. */
export const personalProjectsInWords = numberWord(personalProjects.length);

/** "Jul to Nov 2026": from the first commit of the oldest to the latest commit. */
export const personalProjectsPeriod = (() => {
  const month = (date: string) =>
    new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { month: "long", timeZone: "UTC" });
  const first = personalProjects.map((project) => project.started).sort()[0];
  const last = personalProjects
    .map((project) => project.updated)
    .sort()
    .at(-1)!;
  return `${month(first)} to ${month(last)} ${last.slice(0, 4)}`;
})();
