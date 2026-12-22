/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  Newspaper Brief Daily for BCS (@BCSNWZ_bot): the text of its page.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Shown on /projects/bcs-newspaper-brief and in /llms-full.txt. Every fact
 *  comes from the bot's own README. When the bot changes, change it here and
 *  update `pages.bcsBot.updatedAt` in data/portfolio.ts.
 */

import type { FaqItem } from "@/lib/types";
import { pages, person, projects } from "./portfolio";

const entry = projects
  .find((project) => project.id === "telegram-bots")
  ?.items?.find((item) => item.slug === "bcs-newspaper-brief");

export const bcsBot = {
  name: pages.bcsBot.label,
  /** What the bot calls itself in its own messages. */
  nameBn: "বিসিএস দৈনিক ব্রিফিং",
  username: entry?.linkLabel ?? "@BCSNWZ_bot",
  url: entry?.href ?? "https://t.me/BCSNWZ_bot",
  icon: entry?.icon,
};

/** What a subscriber gets, and when. */
export const bcsBotContents: { title: string; text: string }[] = [
  {
    title: "Notes in Bangla.",
    text: "Up to eight stories a day, and fewer on a quiet day: the bot never pads a brief.",
  },
  {
    title: "Made for both exams.",
    text: "For each story: what happened, up to three facts to remember for the preliminary exam, points for written answers, a possible written question, related general knowledge, and links to the original reports.",
  },
  {
    title: "Three MCQs.",
    text: "They come as Telegram quizzes, so you see at once whether you were right, with an explanation.",
  },
  {
    title: "A PDF to keep.",
    text: "The same brief on A4 pages, ending with a one-page revision sheet.",
  },
  {
    title: "Friday revision.",
    text: "The ten most important storylines of the week with their facts to remember, and ten extra MCQs.",
  },
  {
    title: "Monthly PDF.",
    text: "On the 1st, the facts and general knowledge of the month before, grouped by subject.",
  },
];

/** The feeds it reads, in the order of its sources file. */
export const bcsBotSources = [
  "Prothom Alo",
  "BBC News Bangla",
  "The Daily Star",
  "UN News",
  "BBC News (science, environment and technology)",
  "NASA",
  "ScienceDaily",
];

const sourcesInWords = `${bcsBotSources.slice(0, -1).join(", ")} and ${bcsBotSources.at(-1)}`;

/** How a brief is made, for people who want to know what to trust. */
export const bcsBotMethod: string[] = [
  `The bot follows the public news feeds of ${sourcesInWords}. It builds each brief at 7:15 in the morning, so the morning’s news is in it, and sends it at 8.`,
  "A story has to fit one of 42 topics drawn from the BPSC syllabus. Opinion pieces, crime, party politics, sports and entertainment are left out, and the same event is not sent twice unless something new has happened.",
  "The notes are written by an AI model and then checked. A key fact stays in only if its exact words are in the report, and a sentence with a number that is not in the report is taken out. Points for written answers are marked as AI analysis. Every note links to its reports, so you can check it yourself.",
];

export const bcsBotSteps: { title: string; text: string }[] = [
  {
    title: "Open the bot",
    text: `Open ${bcsBot.username} in Telegram, on your phone or computer.`,
  },
  {
    title: "Tap Start",
    text: "That subscribes you. The welcome message can take a few hours, because the bot reads its messages every few hours.",
  },
  {
    title: "Read and practise",
    text: "Every day at 8 AM a new brief arrives: notes in Bangla, three MCQs and the PDF.",
  },
];

export const bcsBotPrivacy =
  "To send you the brief, the bot keeps your Telegram chat id, your first name, when you joined or left, and whether each brief reached you. It keeps nothing else about you. Send /stop to leave; if you block the bot or delete the chat, it removes you by itself. The AI models that write the notes get public news text only, never anything about subscribers.";

/** Shown on the page and marked up as FAQPage. Only facts stated above. */
export const bcsBotFaqs: FaqItem[] = [
  {
    question: `What is ${bcsBot.name}?`,
    answer: `A Telegram bot (${bcsBot.username}) for people preparing for the Bangladesh Civil Service (BCS) exam. Every day at 8 AM Bangladesh time it sends current affairs notes in Bangla, three MCQs and a PDF copy.`,
  },
  {
    question: "How do I start getting the daily brief?",
    answer: `Open ${bcsBot.username} in Telegram and tap Start. The welcome message can take a few hours; the brief comes every morning at 8 AM.`,
  },
  {
    question: "What language is the brief in?",
    answer:
      "The notes, the MCQs and the PDF are in Bangla. Some of the reports they link to are in English.",
  },
  {
    question: "Which news sources does it use?",
    answer: `${sourcesInWords}. Each note links to the reports it is based on.`,
  },
  {
    question: "Does it follow the BCS syllabus?",
    answer:
      "Yes. A story has to fit one of 42 topics drawn from the BPSC syllabus for the preliminary exam and three written papers, such as the constitution, the budget, bilateral relations or climate diplomacy.",
  },
  {
    question: "Are the notes written by AI?",
    answer:
      "Yes, from the day’s news reports, with checks on every key fact and number. Points for written answers are marked as AI analysis, and each note links to its sources so you can check it.",
  },
  {
    question: "Can I use it in a Telegram group?",
    answer: "Yes. Add the bot to the group and send /start there.",
  },
  {
    question: "How do I stop the brief?",
    answer: "Send /stop to the bot, or block it. You can come back at any time with /start.",
  },
  {
    question: "Who made the bot?",
    answer: `${person.name} (${person.fullName}) built the bot and runs it.`,
  },
];

/** The same, in Bangla, for people who search in Bangla. */
export const bcsBotBangla: {
  title: string;
  /** The bot's own description, as written by its author. */
  lead: string;
  text: string;
  faqs: FaqItem[];
} = {
  title: "বিসিএস কারেন্ট অ্যাফেয়ার্স, প্রতিদিন টেলিগ্রামে",
  lead: "বিসিএস প্রস্তুতির দৈনিক কারেন্ট অ্যাফেয়ার্স: বাংলা নোট + ৩টি MCQ, প্রতিদিন সকাল ৮টায়।",
  text: "প্রতিদিন সকাল ৮টায় (বাংলাদেশ সময়) টেলিগ্রামে বিসিএস কারেন্ট অ্যাফেয়ার্স: সর্বোচ্চ ৮টি খবরের বাংলা নোট, ৩টি কুইজ ও একটি পিডিএফ। প্রতি শুক্রবার সাপ্তাহিক রিভিশন, আর মাসের ১ তারিখে আগের মাসের পিডিএফ।",
  faqs: [
    {
      question: `${bcsBot.name} কী?`,
      answer:
        "এটি বিসিএস পরীক্ষার্থীদের জন্য একটি টেলিগ্রাম বট। প্রতিদিন সকাল ৮টায় (বাংলাদেশ সময়) কারেন্ট অ্যাফেয়ার্সের বাংলা নোট ও ৩টি MCQ পাঠায়।",
      lang: "bn",
    },
    {
      question: "কীভাবে শুরু করব?",
      answer: `টেলিগ্রামে ${bcsBot.username} খুলে Start চাপুন। স্বাগত বার্তা আসতে কয়েক ঘণ্টা লাগতে পারে; ব্রিফিং আসে প্রতিদিন সকালে। বন্ধ করতে /stop লিখুন।`,
      lang: "bn",
    },
    {
      question: "প্রতিটি খবরে কী কী থাকে?",
      answer:
        "কী ঘটেছে, প্রিলির জন্য মনে রাখার মতো তথ্য, লিখিত উত্তরের পয়েন্ট, সম্ভাব্য লিখিত প্রশ্ন এবং মূল খবরের লিংক।",
      lang: "bn",
    },
  ],
};
