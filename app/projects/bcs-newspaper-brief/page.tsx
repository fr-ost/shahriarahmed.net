import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { AtAGlance, Part, WithAside } from "@/components/ui/at-a-glance";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { FaqList } from "@/components/ui/faq";
import { LastUpdated } from "@/components/ui/last-updated";
import { LinkList } from "@/components/ui/link-list";
import { NextPage } from "@/components/ui/next-page";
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
      <PageHeader page={page} parents={[pages.projects]} icon={bot.icon}>
        <p className="mt-8">
          <ButtonLink href={bot.url}>Open {bot.username} in Telegram</ButtonLink>
        </p>
      </PageHeader>

      <div className="band">
        <WithAside
          label="The bot at a glance"
          aside={
            <>
              <AtAGlance
                items={[
                  { label: "Developer", value: person.name },
                  { label: "Platform", value: "Telegram" },
                  { label: "Username", value: bot.username },
                  { label: "Language", value: "Bangla" },
                  { label: "Schedule", value: "Every day, 8 AM (Dhaka)" },
                  { label: "Each brief", value: "Notes, 3 MCQs, a PDF" },
                  { label: "Extras", value: "Friday revision, monthly PDF" },
                  { label: "For", value: "BCS exam candidates" },
                ]}
              />
              <LinkList
                label="More about the bot’s developer"
                title="On this site"
                links={[
                  { label: `About ${person.name}`, href: pages.about.href },
                  { label: `${person.name}’s experience`, href: pages.experience.href },
                  { label: "All projects", href: pages.projects.href },
                  { label: "All works", href: pages.works.href },
                ]}
              />
            </>
          }
        >
          <Part id="what-title" title={`What is ${page.label}?`}>
            <p className="statement">
              {page.label} is a Telegram bot for people preparing for the Bangladesh Civil Service
              (BCS) exam. Every day at 8 AM Bangladesh time it sends a brief of current affairs:
              study notes in Bangla, three multiple-choice questions (MCQs) and a PDF copy to keep.
            </p>
            <p className="mt-5 text-muted">
              It runs inside Telegram, so there is nothing to install beyond the app. It is built
              and run by <TextLink href={pages.about.href}>{person.name}</TextLink>.
            </p>
          </Part>

          <Part id="get-title" title="What you get">
            <ul className="rows">
              {bcsBotContents.map((item) => (
                <li key={item.title} className="py-4 text-muted">
                  <strong>{item.title}</strong> {item.text}
                </li>
              ))}
            </ul>
          </Part>

          <Part id="bangla-title" title={bangla.title} lang="bn">
            <p className="statement">{bangla.lead}</p>
            <p className="mb-8 mt-5 text-muted">{bangla.text}</p>
            <FaqList items={bangla.faqs} />
          </Part>

          <Part id="how-title" title="How to start">
            <ol className="grid gap-x-8 gap-y-8 pt-1 sm:grid-cols-3">
              {bcsBotSteps.map((step, index) => (
                <li key={step.title}>
                  <span className="flex size-11 items-center justify-center rounded-full bg-sun font-bold text-ink">
                    {index + 1}
                  </span>
                  <h3 className="title mt-4">{step.title}</h3>
                  <p className="mt-1.5 text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-7 text-muted">
              The bot’s link is{" "}
              <TextLink href={bot.url}>{bot.url.replace("https://", "")}</TextLink>.
            </p>
          </Part>

          <Part id="made-title" title="How the brief is made">
            <div className="prose">
              {bcsBotMethod.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Part>

          <Part id="who-title" title="Who it is for">
            <p className="max-w-[44rem] text-muted">
              People preparing for the BCS exam who want to keep up with current affairs every day.
              You need Telegram, and you should be able to read Bangla.
            </p>
          </Part>

          <Part id="privacy-title" title="Privacy">
            <div className="prose">
              <p>{bcsBotPrivacy}</p>
              <p>
                The bot runs inside Telegram, so Telegram’s own privacy policy applies as well. This
                website has its own <TextLink href={pages.privacy.href}>privacy policy</TextLink>,
                which covers the website only.
              </p>
            </div>
          </Part>

          <Part id="faq-title" title="Questions about the bot">
            <FaqList items={bcsBotFaqs} />
          </Part>
          <LastUpdated href={page.href} />
        </WithAside>
      </div>
      <NextPage page={pages.projects} />
    </>
  );
}
