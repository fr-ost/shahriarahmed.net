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
import {
  bcsBot as bot,
  bcsBotBangla as bangla,
  bcsBotContents,
  bcsBotFaqs,
  bcsBotMethod,
  bcsBotPrivacy,
  bcsBotSteps,
} from "@/data/bcs-bot";
import { pages, person } from "@/data/portfolio";
import { absolute, buildPageJsonLd, faqNode, ids } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";

/** Newspaper Brief Daily for BCS, a Telegram bot. Its text is in data/bcs-bot.ts. */

const page = pages.bcsBot;

export const metadata: Metadata = pageMetadata(page);

const linkClass =
  "font-medium text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent";

export default function BcsBotPage() {
  const softwareId = `${absolute(page.href)}#software`;
  const software = {
    "@type": "SoftwareApplication",
    "@id": softwareId,
    name: page.label,
    alternateName: [bot.nameBn, bot.username],
    description: page.description,
    url: bot.url,
    sameAs: bot.url,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Telegram",
    inLanguage: ["bn", "en"],
    audience: { "@type": "Audience", audienceType: "BCS exam candidates" },
    featureList: bcsBotContents.map((item) => `${item.title} ${item.text}`),
    ...(bot.icon ? { image: absolute(bot.icon) } : {}),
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
          nodes: [software, faqNode([...bcsBotFaqs, ...bangla.faqs], page.href)],
        })}
      />
      <PageHeader page={page} parents={[pages.projects]}>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          {bot.icon ? (
            <Image
              src={bot.icon}
              alt=""
              width={48}
              height={48}
              className="mr-1 size-12 rounded-xl"
            />
          ) : null}
          <ButtonLink href={bot.url}>Open {bot.username} in Telegram</ButtonLink>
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
                  Service (BCS) exam. Every day at 8 AM Bangladesh time it sends a brief of current
                  affairs: study notes in Bangla, three multiple-choice questions (MCQs) and a PDF
                  copy to keep.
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
                {bcsBotContents.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-[0.7rem] size-1.5 shrink-0 rounded-full bg-accent-bright"
                    />
                    <span>
                      <strong className="font-semibold text-fg">{item.title}</strong> {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="bangla-title" lang="bn">
              <h2 id="bangla-title" className="text-3xl font-semibold leading-snug text-fg">
                {bangla.title}
              </h2>
              <p className="mt-6 rounded-3xl border border-line bg-elevated p-6 text-xl leading-relaxed text-fg shadow-card sm:p-8">
                {bangla.lead}
              </p>
              <p className="mt-6 text-lg leading-relaxed text-muted">{bangla.text}</p>
              <FaqList items={bangla.faqs} layout="stacked" className="mt-6" />
            </section>

            <section aria-labelledby="how-title">
              <h2 id="how-title" className="text-3xl font-semibold tracking-tight text-fg">
                How to start
              </h2>
              <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {bcsBotSteps.map((step, index) => (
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
                <a href={bot.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {bot.url.replace("https://", "")}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                .
              </p>
            </section>

            <section aria-labelledby="made-title">
              <h2 id="made-title" className="text-3xl font-semibold tracking-tight text-fg">
                How the brief is made
              </h2>
              <div className="mt-5 space-y-4 text-[1.0625rem] leading-relaxed text-muted">
                {bcsBotMethod.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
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
              <div className="mt-5 space-y-4 text-[1.0625rem] leading-relaxed text-muted">
                <p>{bcsBotPrivacy}</p>
                <p>
                  The bot runs inside Telegram, so Telegram’s own privacy policy applies as well.
                  This website has its own{" "}
                  <Link href={pages.privacy.href} className={linkClass}>
                    privacy policy
                  </Link>
                  , which covers the website only.
                </p>
              </div>
            </section>

            <section aria-labelledby="faq-title">
              <h2 id="faq-title" className="text-3xl font-semibold tracking-tight text-fg">
                Questions about the bot
              </h2>
              <FaqList items={bcsBotFaqs} layout="stacked" className="mt-6" />
            </section>
          </article>

          <aside aria-label="The bot at a glance" className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              <dl className="divide-y divide-line rounded-3xl border border-line bg-elevated shadow-card">
                {[
                  { label: "Developer", value: person.name },
                  { label: "Platform", value: "Telegram" },
                  { label: "Username", value: bot.username },
                  { label: "Language", value: "Bangla" },
                  { label: "Schedule", value: "Every day, 8 AM (Dhaka)" },
                  { label: "Each brief", value: "Notes, 3 MCQs, a PDF" },
                  { label: "Extras", value: "Friday revision, monthly PDF" },
                  { label: "For", value: "BCS exam candidates" },
                ].map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-baseline justify-between gap-4 px-5 py-3.5"
                  >
                    <dt className="eyebrow shrink-0 text-faint">{fact.label}</dt>
                    <dd className="text-right text-sm font-medium text-fg">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <RelatedLinks
                label="More about the bot’s developer"
                links={[
                  { label: `About ${person.name}`, href: pages.about.href },
                  { label: `${person.name}’s experience`, href: pages.experience.href },
                  { label: "All projects", href: pages.projects.href },
                  { label: "All works", href: pages.works.href },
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
