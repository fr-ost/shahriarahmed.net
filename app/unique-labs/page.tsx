import type { Metadata } from "next";
import {
  CompanyStats,
  Journey,
  LeadershipList,
  PartnersOverview,
} from "@/components/sections/company";
import { KeepExploring } from "@/components/sections/explore";
import { FounderCard, UniqueLabs } from "@/components/sections/unique-labs";
import { JsonLd } from "@/components/seo/json-ld";
import { BlockHeading } from "@/components/ui/block-heading";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ButtonLink } from "@/components/ui/button";
import { FaqList } from "@/components/ui/faq";
import { ProseBlock } from "@/components/ui/prose-block";
import { pages, uniqueLabsStory } from "@/data/portfolio";
import { companyFacts, uniqueLabsFaq, uniqueLabsInBrief } from "@/data/unique-labs";
import { buildPageJsonLd, faqNode, ids, organizationNode } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbTrail } from "@/lib/pages";

const page = pages.uniqueLabs;

export const metadata: Metadata = pageMetadata(page);

export default function UniqueLabsPage() {
  return (
    <>
      <JsonLd
        data={buildPageJsonLd({
          page,
          type: "AboutPage",
          about: { "@id": ids.organization },
          mainEntity: { "@id": ids.organization },
          nodes: [organizationNode({ full: true }), faqNode(uniqueLabsFaq, page.href)],
        })}
      />
      <div id="top" className="pt-28 sm:pt-32">
        <div className="container-page">
          <Breadcrumbs trail={breadcrumbTrail(page)} />
        </div>
        <UniqueLabs as="h1" />

        <div className="container-page pt-12">
          {/* Answer first: a summary that reads well on its own, e.g. when quoted. */}
          <section
            aria-labelledby="in-brief-title"
            className="rounded-3xl border border-line bg-elevated p-6 shadow-card sm:p-8"
          >
            <h2 id="in-brief-title" className="eyebrow text-accent">
              In brief
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-fg">{uniqueLabsInBrief}</p>
          </section>
          <CompanyStats className="mt-6" />
        </div>

        <div className="container-page pt-24 sm:pt-32">
          <ProseBlock id="story-title" copy={uniqueLabsStory} />
        </div>

        <section aria-labelledby="journey-title" className="container-page pt-24 sm:pt-32">
          <BlockHeading
            id="journey-title"
            eyebrow="Journey"
            title="From airdrop hunters to a company"
            description="How Unique Labs grew, year by year, as told on the company website."
            aside={
              <ButtonLink href={companyFacts.pages.journey} variant="secondary">
                Journey on uniquelabs.org
              </ButtonLink>
            }
          />
          <Journey />
        </section>

        <section aria-labelledby="partners-title" className="container-page pt-24 sm:pt-32">
          <BlockHeading id="partners-title" eyebrow="Partners" title="Who we have worked with" />
          <PartnersOverview />
        </section>

        <section aria-labelledby="leadership-title" className="container-page pt-24 sm:pt-32">
          <BlockHeading id="leadership-title" eyebrow="Leadership" title="The team" />
          <LeadershipList />
        </section>

        <section aria-labelledby="founder-title" className="container-page pt-24 sm:pt-32">
          <BlockHeading id="founder-title" eyebrow="Founder" title="Co-founded by Shahriar Ahmed" />
          <FounderCard />
        </section>

        <section
          aria-labelledby="faq-title"
          className="container-page pb-24 pt-24 sm:pb-28 sm:pt-32"
        >
          <BlockHeading id="faq-title" eyebrow="FAQ" title="Questions about Unique Labs" />
          <FaqList items={uniqueLabsFaq} />
        </section>
      </div>
      <KeepExploring current={page.href} />
    </>
  );
}
