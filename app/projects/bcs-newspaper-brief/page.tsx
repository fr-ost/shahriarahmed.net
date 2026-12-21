import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { KeepExploring } from "@/components/sections/explore";
import { LastUpdated } from "@/components/ui/last-updated";
import { RelatedLinks } from "@/components/ui/related-links";
import { FaqList } from "@/components/ui/faq";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { pages, person, projects } from "@/data/portfolio";
import { absolute, buildPageJsonLd, faqNode, ids } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import type { FaqItem } from "@/lib/types";

/** Newspaper Brief Daily for BCS, a Telegram bot. */

const page = pages.bcsBot;
const bot = projects
  .find((project) => project.id === "telegram-bots")
  ?.items?.find((item) => item.slug === "bcs-newspaper-brief");

/** The bot's own description, in Bangla, as written by its author. */
const banglaDescription =
  "বিসিএস প্রস্তুতির দৈনিক কারেন্ট অ্যাফেয়ার্স: বাংলা নোট + ৩টি MCQ, প্রতিদিন সকাল ৮টায়।";

export const metadata: Metadata = pageMetadata(page);

const username = bot?.linkLabel ?? "@BCSNWZ_bot";
const botUrl = bot?.href ?? "https://t.me/BCSNWZ_bot";

/** What each brief holds. */
const contents = [
  "Notes on the day’s current affairs, written in Bangla.",
  "Three multiple-choice questions (MCQs) to practise with.",
  "A new brief every day at 8 AM, sent to your Telegram chat.",
];

const steps = [
  { title: "Open the bot", text: `Open ${username} in Telegram, on your phone or computer.` },
  { title: "Tap Start", text: "Start the bot to subscribe to the daily brief." },
  {
    title: "Read and practise",
    text: "Every day at 8 AM a new brief arrives: current affairs notes in Bangla, then three MCQs.",
  },
];

/** Shown on the page and marked up as FAQPage. Only facts stated above. */
const faqs: FaqItem[] = [
  {
    question: `What is ${page.label}?`,
    answer: `A Telegram bot (${username}) for people preparing for the Bangladesh Civil Service (BCS) exam. Every day at 8 AM it sends current affairs notes in Bangla and three MCQs.`,
  },
  {
    question: "How do I start getting the daily brief?",
    answer: `Open ${username} in Telegram and tap Start. The next brief arrives at 8 AM.`,
  },
  {
    question: "What language is the brief in?",
    answer: "The current affairs notes are written in Bangla.",
  },
  {
    question: "Who made the bot?",
    answer: `${person.name} (${person.fullName}) built the bot and runs it.`,
  },
];

const linkClass =
  "font-medium text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent";

export default function BcsBotPage() {
  const href = botUrl;
  const softwareId = `${absolute(page.href)}#software`;
  const software = {
    "@type": "SoftwareApplication",
    "@id": softwareId,
    name: page.label,
    alternateName: username,
    description: page.description,
    url: href,
    sameAs: href,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Telegram",
    inLanguage: ["bn", "en"],
    audience: { "@type": "Audience", audienceType: "BCS exam candidates" },
    ...(bot?.icon ? { image: absolute(bot.icon) } : {}),
    author: { "@id": ids.person },
    creator: { "@id": ids.person },
  };

  return (
    <>
      <JsonLd
        data={buildPageJsonLd({
          page,
          parents: [pages.projects],
          type: "ItemPage",
          about: { "@id": softwareId },
          mainEntity: { "@id": softwareId },
          nodes: [software, faqNode(faqs, page.href)],
        })}
      />
      <PageHeader page={page} parents={[pages.projects]}>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          {bot?.icon ? (
            <Image
              src={bot.icon}
              alt=""
              width={48}
              height={48}
              className="mr-1 size-12 rounded-xl"
            />
          ) : null}
          <ButtonLink href={href}>Open {username} in Telegram</ButtonLink>
        </div>
      </PageHeader>

      <div className="container-page pb-24 sm:pb-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <article className="min-w-0 space-y-14 lg:col-span-8">
            <section aria-labelledby="what-title">
              <h2 id="what-title" className="text-3xl font-semibold tracking-tight text-fg">
                What is {page.label}?
              </h2>
              <div className="mt-5 space-y-4 text-[1.0625rem] leading-relaxed text-muted">
                <p>
                  {page.label} is a Telegram bot for people preparing for the Bangladesh Civil
                  Service (BCS) exam. Each morning it sends a brief of the day’s current affairs,
                  written as notes in Bangla, followed by three multiple-choice questions (MCQs) to
                  practise with.
                </p>
                <p>
                  It runs inside Telegram, so there is nothing to install beyond the app. It is
                  built and run by{" "}
                  <Link href={pages.about.href} className={linkClass}>
                    {person.name}
                  </Link>
                  .
                </p>
              </div>
            </section>

            <section aria-labelledby="get-title">
              <h2 id="get-title" className="text-3xl font-semibold tracking-tight text-fg">
                What you get
              </h2>
              <ul className="mt-5 space-y-3 text-[1.0625rem] leading-relaxed text-muted">
                {contents.map((line) => (
                  <li key={line} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-[0.7rem] size-1.5 shrink-0 rounded-full bg-accent-bright"
                    />
                    {line}
                  </li>
                ))}
              </ul>
              <div lang="bn" className="mt-8">
                <h3 className="text-lg font-semibold tracking-tight text-fg">বাংলায়</h3>
                <p className="mt-3 rounded-3xl border border-line bg-elevated p-6 text-xl leading-relaxed text-fg shadow-card sm:p-8">
                  {banglaDescription}
                </p>
              </div>
            </section>

            <section aria-labelledby="how-title">
              <h2 id="how-title" className="text-3xl font-semibold tracking-tight text-fg">
                How to start
              </h2>
              <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {steps.map((step, index) => (
                  <li
                    key={step.title}
                    className="rounded-2xl border border-line bg-elevated p-5 shadow-card"
                  >
                    <p className="eyebrow text-accent">Step {index + 1}</p>
                    <h3 className="mt-2 font-semibold tracking-tight text-fg">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.text}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-5 text-[1.0625rem] text-muted">
                The bot’s link is{" "}
                <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {href.replace("https://", "")}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                .
              </p>
            </section>

            <section aria-labelledby="who-title">
              <h2 id="who-title" className="text-3xl font-semibold tracking-tight text-fg">
                Who it is for
              </h2>
              <p className="mt-5 text-[1.0625rem] leading-relaxed text-muted">
                People preparing for the BCS exam who want to keep up with current affairs every
                day. You need Telegram, and you should be able to read Bangla.
              </p>
            </section>

            <section aria-labelledby="privacy-title">
              <h2 id="privacy-title" className="text-3xl font-semibold tracking-tight text-fg">
                Privacy
              </h2>
              <p className="mt-5 text-[1.0625rem] leading-relaxed text-muted">
                The bot runs inside Telegram, so Telegram’s own privacy policy applies to your use
                of it. This website has its own{" "}
                <Link href={pages.privacy.href} className={linkClass}>
                  privacy policy
                </Link>
                , which covers the website only.
              </p>
            </section>

            <section aria-labelledby="faq-title">
              <h2 id="faq-title" className="text-3xl font-semibold tracking-tight text-fg">
                Questions about the bot
              </h2>
              <FaqList items={faqs} layout="stacked" className="mt-6" />
            </section>
          </article>

          <aside aria-label="The bot at a glance" className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              <dl className="divide-y divide-line rounded-3xl border border-line bg-elevated shadow-card">
                {[
                  { label: "Platform", value: "Telegram" },
                  { label: "Username", value: username },
                  { label: "Language", value: "Bangla" },
                  { label: "Schedule", value: "Every day, 8 AM" },
                  { label: "Each brief", value: "Notes + 3 MCQs" },
                  { label: "For", value: "BCS exam candidates" },
                ].map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-baseline justify-between gap-4 px-5 py-3.5"
                  >
                    <dt className="eyebrow text-faint">{fact.label}</dt>
                    <dd className="text-right text-sm font-medium text-fg">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <RelatedLinks
                label="More about the bot’s developer"
                links={[
                  { label: "All projects", href: pages.projects.href },
                  { label: `${person.name}’s experience`, href: pages.experience.href },
                  { label: "About Unique Labs", href: pages.uniqueLabs.href },
                ]}
              />
            </div>
          </aside>
        </div>
        <LastUpdated href={page.href} className="mt-16" />
      </div>
      <KeepExploring current={pages.projects.href} />
    </>
  );
}
